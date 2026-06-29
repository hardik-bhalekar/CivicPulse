const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, HeadingLevel, BorderStyle, WidthType,
  ShadingType, PageBreak, LevelFormat, VerticalAlign
} = require('docx');
const fs = require('fs');

// ─── Palette (same as A01) ────────────────────────────────────────────────────
const C = {
  navy:      "0A1628",
  copper:    "B87333",
  copperLt:  "D4956A",
  slate:     "1E3A5F",
  danger:    "C0392B",
  success:   "1A7A4A",
  white:     "FFFFFF",
  text:      "1A1A2E",
  muted:     "4A5568",
  border:    "C8D3DC",
  altRow:    "F0F4F8",
  codeBg:    "0D1B2E",
  codeFg:    "C8D8E8",
  amendBg:   "FFF8F0",
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
const br  = () => new Paragraph({ children: [new PageBreak()] });
const sp  = (n = 1) => new Paragraph({ children: [new TextRun("")], spacing: { before: 60 * n } });
const rule = (color = C.copper) => new Paragraph({
  children: [new TextRun("")],
  border: { bottom: { style: BorderStyle.SINGLE, size: 6, color, space: 1 } },
  spacing: { before: 120, after: 120 }
});
const thinRule = () => new Paragraph({
  children: [new TextRun("")],
  border: { bottom: { style: BorderStyle.SINGLE, size: 2, color: C.border, space: 1 } },
  spacing: { before: 80, after: 80 }
});

const h1 = (t) => new Paragraph({
  heading: HeadingLevel.HEADING_1,
  children: [new TextRun({ text: t, font: "Arial", size: 44, bold: true, color: C.navy })],
  spacing: { before: 480, after: 200 }
});
const h2 = (t) => new Paragraph({
  heading: HeadingLevel.HEADING_2,
  children: [new TextRun({ text: t, font: "Arial", size: 30, bold: true, color: C.slate })],
  spacing: { before: 340, after: 140 }
});
const h3 = (t) => new Paragraph({
  heading: HeadingLevel.HEADING_3,
  children: [new TextRun({ text: t, font: "Arial", size: 24, bold: true, color: C.copper })],
  spacing: { before: 240, after: 100 }
});
const body = (t, opts = {}) => new Paragraph({
  children: [new TextRun({ text: t, font: "Arial", size: 20, color: C.text, ...opts })],
  spacing: { before: 60, after: 80 }
});
const bodyItalic = (t) => body(t, { italics: true, color: C.muted });
const bullet = (t, level = 0) => new Paragraph({
  numbering: { reference: "bullets", level },
  children: [new TextRun({ text: t, font: "Arial", size: 20, color: C.text })],
  spacing: { before: 50, after: 50 }
});

// Manifesto-style principle line (indented, larger)
const principle = (t, emphasis = false) => new Paragraph({
  children: [new TextRun({ text: t, font: "Arial", size: emphasis ? 26 : 22, color: emphasis ? C.copper : C.navy, bold: emphasis })],
  spacing: { before: 80, after: 80 },
  indent: { left: 480 }
});

// Flow block (dark bg monospaced)
const flowBlock = (lines) => {
  const rows = lines.map(line => new TableRow({
    children: [new TableCell({
      borders: {
        top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE },
        left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE }
      },
      shading: { fill: C.codeBg, type: ShadingType.CLEAR },
      margins: { top: 0, bottom: 0, left: 240, right: 240 },
      children: [new Paragraph({
        children: [new TextRun({
          text: line,
          font: "Courier New",
          size: 20,
          color: line === "↓" ? C.copper : C.codeFg,
          bold: line === "↓"
        })],
        spacing: { before: line === "↓" ? 20 : 40, after: line === "↓" ? 20 : 40 }
      })]
    })]
  }));
  return new Table({
    width: { size: 5040, type: WidthType.DXA },
    columnWidths: [5040],
    rows: [
      new TableRow({ children: [new TableCell({
        borders: { top: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, bottom: { style: BorderStyle.NONE }, left: { style: BorderStyle.SINGLE, size: 6, color: C.copper }, right: { style: BorderStyle.NONE } },
        shading: { fill: C.codeBg, type: ShadingType.CLEAR },
        margins: { top: 100, bottom: 0, left: 240, right: 240 },
        children: [new Paragraph({ children: [new TextRun("")] })]
      })] }),
      ...rows,
      new TableRow({ children: [new TableCell({
        borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, left: { style: BorderStyle.SINGLE, size: 6, color: C.copper }, right: { style: BorderStyle.NONE } },
        shading: { fill: C.codeBg, type: ShadingType.CLEAR },
        margins: { top: 0, bottom: 100, left: 240, right: 240 },
        children: [new Paragraph({ children: [new TextRun("")] })]
      })] }),
    ]
  });
};

// Two-column good/bad table
const vsTable = (badFlow, goodFlow) => {
  const maxRows = Math.max(badFlow.length, goodFlow.length);
  const rows = [];
  rows.push(new TableRow({
    tableHeader: true,
    children: [
      new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 2, color: C.border }, bottom: { style: BorderStyle.SINGLE, size: 2, color: C.border }, left: { style: BorderStyle.SINGLE, size: 2, color: C.border }, right: { style: BorderStyle.SINGLE, size: 2, color: C.border } }, shading: { fill: C.danger, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 4680, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "✗  AVOID", font: "Arial", size: 18, bold: true, color: C.white })] })] }),
      new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 2, color: C.border }, bottom: { style: BorderStyle.SINGLE, size: 2, color: C.border }, left: { style: BorderStyle.SINGLE, size: 2, color: C.border }, right: { style: BorderStyle.SINGLE, size: 2, color: C.border } }, shading: { fill: C.success, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 4680, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "✓  PREFER", font: "Arial", size: 18, bold: true, color: C.white })] })] }),
    ]
  }));
  for (let i = 0; i < maxRows; i++) {
    const bad = badFlow[i] || "";
    const good = goodFlow[i] || "";
    rows.push(new TableRow({
      children: [
        new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 1, color: C.border }, bottom: { style: BorderStyle.SINGLE, size: 1, color: C.border }, left: { style: BorderStyle.SINGLE, size: 1, color: C.border }, right: { style: BorderStyle.SINGLE, size: 1, color: C.border } }, shading: { fill: "FFF0F0", type: ShadingType.CLEAR }, margins: { top: 60, bottom: 60, left: 160, right: 160 }, width: { size: 4680, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: bad, font: "Courier New", size: 18, color: bad === "↓" ? C.danger : "8B2020" })] })] }),
        new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 1, color: C.border }, bottom: { style: BorderStyle.SINGLE, size: 1, color: C.border }, left: { style: BorderStyle.SINGLE, size: 1, color: C.border }, right: { style: BorderStyle.SINGLE, size: 1, color: C.border } }, shading: { fill: "F0FFF5", type: ShadingType.CLEAR }, margins: { top: 60, bottom: 60, left: 160, right: 160 }, width: { size: 4680, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: good, font: "Courier New", size: 18, color: good === "↓" ? C.success : "0A3D20" })] })] }),
      ]
    }));
  }
  return new Table({ width: { size: 9360, type: WidthType.DXA }, columnWidths: [4680, 4680], rows });
};

// Simple two-col table builder
const twoCol = (header1, header2, rows, w1 = 3120, w2 = 6240) => new Table({
  width: { size: 9360, type: WidthType.DXA },
  columnWidths: [w1, w2],
  rows: [
    new TableRow({ tableHeader: true, children: [
      new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, bottom: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, left: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, right: { style: BorderStyle.SINGLE, size: 2, color: C.slate } }, shading: { fill: C.navy, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: w1, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: header1, font: "Arial", size: 18, bold: true, color: C.copper })] })] }),
      new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, bottom: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, left: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, right: { style: BorderStyle.SINGLE, size: 2, color: C.slate } }, shading: { fill: C.navy, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: w2, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: header2, font: "Arial", size: 18, bold: true, color: C.copper })] })] }),
    ]}),
    ...rows.map(([a, b], i) => new TableRow({ children: [
      new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 1, color: C.border }, bottom: { style: BorderStyle.SINGLE, size: 1, color: C.border }, left: { style: BorderStyle.SINGLE, size: 1, color: C.border }, right: { style: BorderStyle.SINGLE, size: 1, color: C.border } }, shading: { fill: i % 2 === 0 ? C.white : C.altRow, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: w1, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: a, font: "Arial", size: 18, bold: true, color: C.slate })] })] }),
      new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 1, color: C.border }, bottom: { style: BorderStyle.SINGLE, size: 1, color: C.border }, left: { style: BorderStyle.SINGLE, size: 1, color: C.border }, right: { style: BorderStyle.SINGLE, size: 1, color: C.border } }, shading: { fill: i % 2 === 0 ? C.white : C.altRow, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: w2, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: b, font: "Arial", size: 18, color: C.text })] })] }),
    ]}))
  ]
});

// Check item
const checkItem = (num, q, instruction) => [
  new Paragraph({
    children: [
      new TextRun({ text: `Check ${num}  `, font: "Arial", size: 22, bold: true, color: C.copper }),
      new TextRun({ text: q, font: "Arial", size: 22, bold: true, color: C.navy }),
    ],
    spacing: { before: 240, after: 80 }
  }),
  new Paragraph({
    children: [new TextRun({ text: instruction, font: "Arial", size: 20, italics: true, color: C.muted })],
    indent: { left: 480 },
    spacing: { before: 40, after: 120 }
  }),
  thinRule(),
];

// ─── DOCUMENT CONTENT ─────────────────────────────────────────────────────────
async function build() {
  const content = [

    // ── COVER ──────────────────────────────────────────────────────────────────
    sp(2),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text: "CIVICPULSE", font: "Arial", size: 72, bold: true, color: C.navy })],
      spacing: { before: 300, after: 60 }
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text: "Master Design Directive", font: "Arial", size: 32, color: C.muted })],
      spacing: { before: 0, after: 60 }
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text: "AMENDMENT 02", font: "Arial", size: 48, bold: true, color: C.copper })],
      spacing: { before: 60, after: 60 }
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text: "Operational Interaction Principles", font: "Arial", size: 28, color: C.slate })],
      spacing: { before: 0, after: 60 }
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text: "Progressive Disclosure  ·  Spatial Memory  ·  Camera Behavior  ·  Microinteraction  ·  Information Hierarchy", font: "Arial", size: 18, color: C.muted })],
      spacing: { before: 0, after: 300 }
    }),
    rule(),
    sp(),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text: "MDD-A01 defined the interaction model.\nThis amendment defines how every individual interaction within that model must behave.", font: "Arial", size: 20, color: C.muted })],
      spacing: { before: 100, after: 300 }
    }),
    new Table({
      width: { size: 9360, type: WidthType.DXA },
      columnWidths: [3120, 6240],
      rows: [
        new TableRow({ tableHeader: true, children: [
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, bottom: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, left: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, right: { style: BorderStyle.SINGLE, size: 2, color: C.slate } }, shading: { fill: C.navy, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "Property", font: "Arial", size: 18, bold: true, color: C.copper })] })] }),
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, bottom: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, left: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, right: { style: BorderStyle.SINGLE, size: 2, color: C.slate } }, shading: { fill: C.navy, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 6240, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "Value", font: "Arial", size: 18, bold: true, color: C.copper })] })] }),
        ]}),
        ...([
          ["Document Type", "Master Design Directive — Amendment 02"],
          ["Amendment ID", "MDD-A02"],
          ["Extends", "MDD-A01: The City as Operating System"],
          ["Amends", "Master Design Directive v1.x"],
          ["Companion Document", "Frontend Product Specification (FPS) v1.1"],
          ["Status", "Ratified — Effective Immediately"],
        ]).map(([a, b], i) => new TableRow({ children: [
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 1, color: C.border }, bottom: { style: BorderStyle.SINGLE, size: 1, color: C.border }, left: { style: BorderStyle.SINGLE, size: 1, color: C.border }, right: { style: BorderStyle.SINGLE, size: 1, color: C.border } }, shading: { fill: i % 2 === 0 ? C.white : C.altRow, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 3120, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: a, font: "Arial", size: 18, bold: true, color: C.slate })] })] }),
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 1, color: C.border }, bottom: { style: BorderStyle.SINGLE, size: 1, color: C.border }, left: { style: BorderStyle.SINGLE, size: 1, color: C.border }, right: { style: BorderStyle.SINGLE, size: 1, color: C.border } }, shading: { fill: i % 2 === 0 ? C.white : C.altRow, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 6240, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: b, font: "Arial", size: 18, color: C.text })] })] }),
        ]}))
      ]
    }),
    br(),

    // ── SECTION 1: OPERATIONAL INTERACTION PRINCIPLES ─────────────────────────
    h1("OPERATIONAL INTERACTION PRINCIPLES"),
    rule(),
    body("The interface should never ask the user to 'go somewhere.' Instead, the interface brings information to the user."),
    sp(),

    new Table({
      width: { size: 9360, type: WidthType.DXA },
      columnWidths: [9360],
      rows: [new TableRow({ children: [new TableCell({
        borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE }, left: { style: BorderStyle.SINGLE, size: 16, color: C.copper }, right: { style: BorderStyle.NONE } },
        shading: { fill: "F8F4EE", type: ShadingType.CLEAR },
        margins: { top: 200, bottom: 200, left: 400, right: 400 },
        children: [
          principle("Observe"),
          principle("↓", false),
          principle("Inspect"),
          principle("↓", false),
          principle("Understand"),
          principle("↓", false),
          principle("Act"),
          principle("↓", false),
          principle("Verify"),
          principle("↓", false),
          new Paragraph({ children: [new TextRun({ text: "Return to the city", font: "Arial", size: 26, bold: true, color: C.copper })], spacing: { before: 80, after: 80 }, indent: { left: 480 } }),
        ]
      })]})],
    }),
    sp(),
    body("Every workflow completes by returning the user to the city. The map is always home. The map is never exited. The map is never hidden."),
    sp(2),
    twoCol("Rule", "Description", [
      ["The city brings information", "Panels, drawers, and inspectors come to the user. The user does not navigate to them."],
      ["Observe before acting", "Every workflow begins with an observation on the map — a pin, a cluster, a ward, a zone."],
      ["Actions are reversible", "Every action taken from an inspector or drawer can be undone or amended without leaving the city."],
      ["Every workflow ends at home", "After completion, the user is returned to the map — not redirected to a confirmation page."],
      ["The city is never background", "The map is always the primary subject. UI elements are foreground visitors, not permanent residents."],
    ]),
    sp(2),
    br(),

    // ── SECTION 2: PROGRESSIVE DISCLOSURE ─────────────────────────────────────
    h1("PROGRESSIVE DISCLOSURE"),
    rule(),
    body("Information should only appear when required. Never overwhelm the user with everything at once. Complexity unfolds naturally through interaction."),
    sp(),
    twoCol("Click Depth", "Information Revealed", [
      ["First click (pin or zone)", "Summary — location, type, severity, status. Enough to decide whether to act."],
      ["Second click (expand)", "Detail — description, photos, timeline, AI analysis, verification count."],
      ["Third click (action)", "Operational controls — assign, verify, escalate, close, comment."],
    ], 3120, 6240),
    sp(2),
    h2("Issue Progressive Disclosure Chain"),
    flowBlock(["Issue Pin", "↓", "Issue Drawer", "↓", "Timeline", "↓", "Verification", "↓", "Discussion", "↓", "Resolution"]),
    sp(2),
    body("This principle applies to every entity in CivicPulse — issues, officers, wards, departments, and prediction zones — not just issue pins."),
    sp(),
    twoCol("Pattern", "Application", [
      ["Ward summary", "Click ward → boundary highlighted + summary panel. Click again → full ward inspector."],
      ["Officer profile", "Officer pin → name and status. Click → full queue and shift summary."],
      ["Prediction zone", "Heatmap tile → risk score tooltip. Click → full prediction breakdown."],
      ["Department status", "Department pill → current load. Click → full resource allocation panel."],
    ]),
    sp(2),
    body("Do not display all information simultaneously. Do not front-load. Do not assume the user needs the deepest level of detail on the first interaction."),
    sp(2),
    br(),

    // ── SECTION 3: SPATIAL MEMORY ──────────────────────────────────────────────
    h1("SPATIAL MEMORY"),
    rule(),
    body("Users should always know where they came from. The camera position, zoom level, and selected context must be preserved across panel interactions."),
    sp(),

    new Table({
      width: { size: 9360, type: WidthType.DXA },
      columnWidths: [4680, 4680],
      rows: [
        new TableRow({ tableHeader: true, children: [
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, bottom: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, left: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, right: { style: BorderStyle.SINGLE, size: 2, color: C.slate } }, shading: { fill: C.danger, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 4680, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "✗  PROHIBITED — Memory Violation", font: "Arial", size: 18, bold: true, color: C.white })] })] }),
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, bottom: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, left: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, right: { style: BorderStyle.SINGLE, size: 2, color: C.slate } }, shading: { fill: C.success, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 4680, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "✓  REQUIRED — Memory Preserved", font: "Arial", size: 18, bold: true, color: C.white })] })] }),
        ]}),
        ...([
          ["Map resets to city-center when drawer closes", "Map stays exactly where user left it when drawer closes"],
          ["Zoom resets after data refresh", "Zoom level preserved across all data refreshes"],
          ["Camera jumps after panel dismissal", "Camera does not move on panel open or close"],
          ["Ward selection lost on navigation", "Selected ward remains highlighted on return"],
          ["Prediction layer disabled on workspace switch", "Active layers preserved within session"],
          ["Scroll position lost in issue queue", "Queue scroll position preserved when returning from detail"],
        ]).map(([bad, good], i) => new TableRow({ children: [
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 1, color: C.border }, bottom: { style: BorderStyle.SINGLE, size: 1, color: C.border }, left: { style: BorderStyle.SINGLE, size: 1, color: C.border }, right: { style: BorderStyle.SINGLE, size: 1, color: C.border } }, shading: { fill: "FFF0F0", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 4680, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: bad, font: "Arial", size: 18, color: "8B2020" })] })] }),
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 1, color: C.border }, bottom: { style: BorderStyle.SINGLE, size: 1, color: C.border }, left: { style: BorderStyle.SINGLE, size: 1, color: C.border }, right: { style: BorderStyle.SINGLE, size: 1, color: C.border } }, shading: { fill: "F0FFF5", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 4680, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: good, font: "Arial", size: 18, bold: true, color: "0A3D20" })] })] }),
        ]}))
      ]
    }),
    sp(2),
    h2("Session Persistence Requirements"),
    twoCol("State", "Storage Strategy", [
      ["Map center + zoom", "Session storage — restored on tab return and after any panel dismissal"],
      ["Active layers", "Session storage — never reset between panel interactions"],
      ["Selected ward or zone", "In-memory state — highlighted boundary visible throughout session"],
      ["Open issue ID", "URL parameter — shareable; map flies to issue on load"],
      ["Queue scroll position", "In-memory — restored when user navigates back from detail"],
      ["Filter state", "URL parameter — shareable and bookmarkable"],
    ]),
    sp(2),
    br(),

    // ── SECTION 4: CAMERA BEHAVIOR ─────────────────────────────────────────────
    h1("CAMERA BEHAVIOR"),
    rule(),
    body("Camera movement must always have purpose. Every map camera action must be initiated by the user or triggered by a clear user action — never by the system autonomously."),
    sp(),

    new Table({
      width: { size: 9360, type: WidthType.DXA },
      columnWidths: [4680, 4680],
      rows: [
        new TableRow({ tableHeader: true, children: [
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, bottom: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, left: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, right: { style: BorderStyle.SINGLE, size: 2, color: C.slate } }, shading: { fill: C.success, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 4680, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "✓  ALLOWED Camera Movements", font: "Arial", size: 18, bold: true, color: C.white })] })] }),
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, bottom: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, left: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, right: { style: BorderStyle.SINGLE, size: 2, color: C.slate } }, shading: { fill: C.danger, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 4680, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "✗  PROHIBITED Camera Movements", font: "Arial", size: 18, bold: true, color: C.white })] })] }),
        ]}),
        ...([
          ["Fly to issue — when user taps issue in queue", "Random camera movement on data load"],
          ["Zoom to cluster — when user selects a filter", "Automatic zooming without user intent"],
          ["Focus selected ward — when user clicks boundary", "Camera jump after data refresh"],
          ["Navigate to officer — when officer is assigned", "Resetting zoom when panel closes"],
          ["Return to current location — 'My Location' button", "Auto-centering after notification received"],
          ["Fit to visible issues — when filter is applied", "Moving camera during inline form interaction"],
        ]).map(([good, bad], i) => new TableRow({ children: [
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 1, color: C.border }, bottom: { style: BorderStyle.SINGLE, size: 1, color: C.border }, left: { style: BorderStyle.SINGLE, size: 1, color: C.border }, right: { style: BorderStyle.SINGLE, size: 1, color: C.border } }, shading: { fill: "F0FFF5", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 4680, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: good, font: "Arial", size: 18, color: "0A3D20" })] })] }),
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 1, color: C.border }, bottom: { style: BorderStyle.SINGLE, size: 1, color: C.border }, left: { style: BorderStyle.SINGLE, size: 1, color: C.border }, right: { style: BorderStyle.SINGLE, size: 1, color: C.border } }, shading: { fill: "FFF0F0", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 4680, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: bad, font: "Arial", size: 18, color: "8B2020" })] })] }),
        ]}))
      ]
    }),
    sp(2),
    h2("The User Owns the Camera"),
    body("The user owns the camera at all times. System-triggered camera movement is only allowed when the user initiates an action that has an unambiguous geographic destination — and only with a smooth animation, never a jump."),
    sp(),
    twoCol("Camera Event", "Animation Spec", [
      ["Fly to issue", "Ease-in-out, 600ms, zoom to level 16 minimum"],
      ["Zoom to cluster", "Ease-out, 400ms, fit bounds with 80px padding"],
      ["Focus selected ward", "Ease-in-out, 500ms, fit ward bounds"],
      ["Return to location", "Ease-in-out, 400ms, zoom to level 15"],
      ["Fit to filtered results", "Ease-out, 500ms, fit all visible pins with 60px padding"],
    ]),
    sp(2),
    br(),

    // ── SECTION 5: INTERACTION LATENCY STANDARDS ─────────────────────────────
    h1("INTERACTION LATENCY STANDARDS"),
    rule(),
    body("Operational interfaces must feel instantaneous. Latency thresholds are hard requirements — not performance goals. When a threshold is exceeded, the interface must provide immediate feedback that work is in progress."),
    sp(),
    twoCol("Interaction", "Maximum Latency", [
      ["Hover feedback", "< 50 ms — visual state change on pointer enter/leave"],
      ["Filter update", "< 100 ms — map pins and queue reflect new filter state"],
      ["Layer toggle", "< 150 ms — layer visibility change with fade transition"],
      ["Drawer open", "200–300 ms — slide-in animation; map pan begins at 100 ms"],
      ["Camera fly", "400–700 ms — ease-in-out; user may interrupt at any point"],
      ["Search suggestions", "< 150 ms — typeahead results appear after debounce"],
      ["Queue updates", "< 100 ms — real-time status changes reflected in queue"],
      ["Prediction layer fade", "300–500 ms — heatmap opacity transition on enable/disable"],
    ]),
    sp(),
    body("Latency that exceeds these thresholds without visible progress indication constitutes a design failure. Never leave the user wondering whether their action registered."),
    sp(2),
    br(),

    // ── SECTION 6: MICROINTERACTION PHILOSOPHY ────────────────────────────────
    h1("MICROINTERACTION PHILOSOPHY"),
    rule(),
    body("Animation exists to explain state changes. Animation must never exist to decorate."),
    sp(),

    new Table({
      width: { size: 9360, type: WidthType.DXA },
      columnWidths: [9360],
      rows: [new TableRow({ children: [new TableCell({
        borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE }, left: { style: BorderStyle.SINGLE, size: 16, color: C.copper }, right: { style: BorderStyle.NONE } },
        shading: { fill: "F8F4EE", type: ShadingType.CLEAR },
        margins: { top: 160, bottom: 160, left: 400, right: 400 },
        children: [
          new Paragraph({ children: [new TextRun({ text: "Every animation should answer one question:", font: "Arial", size: 20, color: C.muted })], spacing: { before: 60, after: 60 } }),
          new Paragraph({ children: [new TextRun({ text: "\"What changed?\"", font: "Arial", size: 32, bold: true, color: C.copper })], spacing: { before: 60, after: 60 } }),
          new Paragraph({ children: [new TextRun({ text: "If the animation cannot answer that question, remove it.", font: "Arial", size: 20, color: C.muted })], spacing: { before: 60, after: 60 } }),
        ]
      })]})],
    }),
    sp(2),

    h2("Approved State-Change Animations"),
    new Table({
      width: { size: 9360, type: WidthType.DXA },
      columnWidths: [2400, 3480, 3480],
      rows: [
        new TableRow({ tableHeader: true, children: [
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, bottom: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, left: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, right: { style: BorderStyle.SINGLE, size: 2, color: C.slate } }, shading: { fill: C.navy, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 2400, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "State Change", font: "Arial", size: 18, bold: true, color: C.copper })] })] }),
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, bottom: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, left: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, right: { style: BorderStyle.SINGLE, size: 2, color: C.slate } }, shading: { fill: C.navy, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 3480, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "Animation", font: "Arial", size: 18, bold: true, color: C.copper })] })] }),
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, bottom: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, left: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, right: { style: BorderStyle.SINGLE, size: 2, color: C.slate } }, shading: { fill: C.navy, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 3480, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "Duration", font: "Arial", size: 18, bold: true, color: C.copper })] })] }),
        ]}),
        ...([
          ["Issue accepted", "Card translates into Active Queue; status chip transitions", "220ms ease-out"],
          ["Issue resolved", "Map pin color cross-fades to resolved palette", "300ms ease-in-out"],
          ["Verification received", "Verification badge count increments with scale pulse", "180ms ease-out"],
          ["Prediction layer enabled", "Heatmap fades in from zero opacity", "400ms ease-in-out"],
          ["Drawer opens", "Slides in from edge, map pans to accommodate", "280ms cubic-bezier"],
          ["Drawer closes", "Slides out to edge, map returns to natural center", "240ms ease-in"],
          ["New issue pin appears", "Scale from 0.5 to 1.0 with opacity", "200ms spring"],
          ["SLA threshold crossed", "Status chip cross-fades to danger color", "150ms ease-in"],
          ["Data refresh completes", "Subtle shimmer sweep on updated elements only", "150ms linear"],
        ]).map(([a, b, c], i) => new TableRow({ children: [
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 1, color: C.border }, bottom: { style: BorderStyle.SINGLE, size: 1, color: C.border }, left: { style: BorderStyle.SINGLE, size: 1, color: C.border }, right: { style: BorderStyle.SINGLE, size: 1, color: C.border } }, shading: { fill: i % 2 === 0 ? C.white : C.altRow, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 2400, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: a, font: "Arial", size: 18, bold: true, color: C.slate })] })] }),
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 1, color: C.border }, bottom: { style: BorderStyle.SINGLE, size: 1, color: C.border }, left: { style: BorderStyle.SINGLE, size: 1, color: C.border }, right: { style: BorderStyle.SINGLE, size: 1, color: C.border } }, shading: { fill: i % 2 === 0 ? C.white : C.altRow, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 3480, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: b, font: "Arial", size: 18, color: C.text })] })] }),
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 1, color: C.border }, bottom: { style: BorderStyle.SINGLE, size: 1, color: C.border }, left: { style: BorderStyle.SINGLE, size: 1, color: C.border }, right: { style: BorderStyle.SINGLE, size: 1, color: C.border } }, shading: { fill: i % 2 === 0 ? C.white : C.altRow, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 3480, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: c, font: "Arial", size: 18, color: C.muted })] })] }),
        ]}))
      ]
    }),
    sp(2),
    br(),

    // ── SECTION 7: INFORMATION HIERARCHY ──────────────────────────────────────
    h1("INFORMATION HIERARCHY"),
    rule(),
    body("Every screen should communicate importance through typography before color. Hierarchy must emerge from layout — not decoration."),
    sp(),

    new Table({
      width: { size: 9360, type: WidthType.DXA },
      columnWidths: [9360],
      rows: [new TableRow({ children: [new TableCell({
        borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE }, left: { style: BorderStyle.SINGLE, size: 16, color: C.copper }, right: { style: BorderStyle.NONE } },
        shading: { fill: C.codeBg, type: ShadingType.CLEAR },
        margins: { top: 160, bottom: 160, left: 400, right: 400 },
        children: [
          ...["Location", "↓", "Problem", "↓", "Urgency", "↓", "Action", "↓", "Metadata"].map(line =>
            new Paragraph({ children: [new TextRun({ text: line, font: line === "↓" ? "Courier New" : "Arial", size: line === "↓" ? 20 : 24, bold: line !== "↓", color: line === "↓" ? C.copper : C.codeFg })], spacing: { before: line === "↓" ? 20 : 60, after: line === "↓" ? 20 : 60 } })
          )
        ]
      })]})],
    }),
    sp(2),

    h2("Hierarchy Without Decoration"),
    body("Avoid relying on cards, shadows, or color blocks to create hierarchy. Hierarchy must emerge through typographic scale, spacing, alignment, density, and grouping."),
    sp(),

    new Table({
      width: { size: 9360, type: WidthType.DXA },
      columnWidths: [4680, 4680],
      rows: [
        new TableRow({ tableHeader: true, children: [
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, bottom: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, left: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, right: { style: BorderStyle.SINGLE, size: 2, color: C.slate } }, shading: { fill: C.danger, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 4680, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "✗  Decorative Hierarchy", font: "Arial", size: 18, bold: true, color: C.white })] })] }),
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, bottom: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, left: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, right: { style: BorderStyle.SINGLE, size: 2, color: C.slate } }, shading: { fill: C.success, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 4680, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "✓  Structural Hierarchy", font: "Arial", size: 18, bold: true, color: C.white })] })] }),
        ]}),
        ...([
          ["Colored card backgrounds to indicate priority", "Typographic size + weight difference between priority levels"],
          ["Shadow depth to indicate importance", "Spatial proximity — important info placed higher and left"],
          ["Icon badges to count unread items", "Inline count with semantic weight variation"],
          ["Multiple colored labels on one item", "Single severity chip — one truth per item"],
          ["Gradient backgrounds to signal urgency", "SLA countdown timer with danger color threshold"],
        ]).map(([bad, good], i) => new TableRow({ children: [
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 1, color: C.border }, bottom: { style: BorderStyle.SINGLE, size: 1, color: C.border }, left: { style: BorderStyle.SINGLE, size: 1, color: C.border }, right: { style: BorderStyle.SINGLE, size: 1, color: C.border } }, shading: { fill: "FFF0F0", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 4680, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: bad, font: "Arial", size: 18, color: "8B2020" })] })] }),
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 1, color: C.border }, bottom: { style: BorderStyle.SINGLE, size: 1, color: C.border }, left: { style: BorderStyle.SINGLE, size: 1, color: C.border }, right: { style: BorderStyle.SINGLE, size: 1, color: C.border } }, shading: { fill: "F0FFF5", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 4680, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: good, font: "Arial", size: 18, bold: true, color: "0A3D20" })] })] }),
        ]}))
      ]
    }),
    sp(2),
    br(),

    // ── SECTION 8: PANEL LIFECYCLE ────────────────────────────────────────────
    h1("PANEL LIFECYCLE"),
    rule(),
    body("Every contextual panel follows the same lifecycle. Panels are temporary. The city is permanent. Panels must never become destinations."),
    sp(),

    flowBlock(["Summon", "↓", "Inspect", "↓", "Act", "↓", "Dismiss", "↓", "Return to city"]),
    sp(2),

    twoCol("Lifecycle Stage", "Implementation Requirement", [
      ["Summon", "Panel opens in response to a user-initiated geographic or data interaction. Never auto-opens without user intent."],
      ["Inspect", "Panel displays progressive disclosure. Summary first. Detail on demand. Action controls last."],
      ["Act", "All action controls within the panel. No navigation away from the city required to complete the action."],
      ["Dismiss", "Escape key always dismisses. X button always visible. Map tap outside panel triggers dismissal on mobile."],
      ["Return to city", "On dismissal, camera and zoom are unchanged. Map resumes full focus. No confirmation screens."],
    ]),
    sp(2),

    h2("Prohibited Panel Behaviors"),
    bullet("Panel opens another panel in the same position — use tabbed content inside the panel instead"),
    bullet("Panel requires navigation to complete action — redesign to include action controls inline"),
    bullet("Panel persists after page navigation — panels do not persist across route changes"),
    bullet("Panel blocks full viewport on desktop — minimum 40% map visible at all times"),
    bullet("Panel has no visible dismiss mechanism — always provide Escape + X button"),
    bullet("Panel contains another map — panels never embed sub-maps"),
    sp(2),
    br(),

    // ── SECTION 9: KEYBOARD NAVIGATION STANDARD ───────────────────────────────
    h1("KEYBOARD NAVIGATION STANDARD"),
    rule(),
    body("Every operational workflow must be completable without a pointer device. Keyboard shortcuts are not power-user features — they are first-class interaction paths required for field operations and accessibility compliance."),
    sp(),
    twoCol("Shortcut", "Action", [
      ["F", "Focus search — opens global search with map context preserved"],
      ["L", "Toggle layer palette — opens/closes layer control panel"],
      ["G", "Go to ward — opens ward selector with typeahead"],
      ["Esc", "Close current context — dismisses topmost panel, drawer, or modal"],
      ["Enter", "Inspect selected issue — opens issue drawer for focused queue item"],
      ["Arrow keys", "Navigate queues — move focus up/down within active queue"],
      ["Shift + Click", "Multi-select — add/remove items from bulk selection set"],
      ["Ctrl / Cmd + K", "Command palette — search all actions, layers, and navigation targets"],
    ]),
    sp(),
    body("Shortcuts must be discoverable via a persistent hint in the command palette (Ctrl/Cmd+K). No shortcut may conflict with browser or assistive technology defaults without providing an alternative path."),
    sp(2),
    br(),

    // ── SECTION 10: SELECTION STATE MODEL ──────────────────────────────────────
    h1("SELECTION STATE MODEL"),
    rule(),
    body("Every interactive element on the map and in queues must communicate its selection state unambiguously. States are mutually exclusive unless explicitly layered (e.g., Selected + Loading)."),
    sp(),
    new Table({
      width: { size: 9360, type: WidthType.DXA },
      columnWidths: [1800, 3780, 3780],
      rows: [
        new TableRow({ tableHeader: true, children: [
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, bottom: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, left: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, right: { style: BorderStyle.SINGLE, size: 2, color: C.slate } }, shading: { fill: C.navy, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 1800, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "State", font: "Arial", size: 18, bold: true, color: C.copper })] })] }),
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, bottom: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, left: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, right: { style: BorderStyle.SINGLE, size: 2, color: C.slate } }, shading: { fill: C.navy, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 3780, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "Visual Behavior", font: "Arial", size: 18, bold: true, color: C.copper })] })] }),
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, bottom: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, left: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, right: { style: BorderStyle.SINGLE, size: 2, color: C.slate } }, shading: { fill: C.navy, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 3780, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "Interaction Rules", font: "Arial", size: 18, bold: true, color: C.copper })] })] }),
        ]}),
        ...([
          ["Hover", "Subtle scale (1.05×) + copper ring outline on map pins; background tint on queue rows", "Pointer-only; does not persist. Clears on pointer leave. Does not trigger data fetch."],
          ["Focus", "2px copper focus ring (keyboard) or dashed outline (programmatic); row background highlight in queues", "Set by Tab/Arrow navigation. Exactly one focus target at a time. Enter activates focused item."],
          ["Selected", "Solid copper border (2px) on pins; checkmark badge on queue rows; map pin elevates with shadow", "Toggle via click or Space. Persists until deselected or context dismissed. Enables bulk action bar."],
          ["Active", "Filled copper background on queue row; pin icon swaps to active variant", "Indicates item currently open in drawer/inspector. Only one active item per panel context."],
          ["Assigned", "Officer avatar chip on pin; assignment badge on queue row with officer initials", "Read-only state set by assignment action. Clicking shows assignment detail, not re-assignment."],
          ["Loading", "Skeleton shimmer on affected element; pin replaced with pulsing dot", "Blocks interaction on affected element only. Map and other elements remain interactive."],
          ["Synced", "No visible indicator — absence of sync badge means current", "Default state for live data. No animation required."],
          ["Offline", "Muted opacity (60%) + dashed border; offline badge icon on pin and queue row", "Data is cached and may be stale. Timestamp of last sync displayed on hover/focus."],
          ["Disabled", "40% opacity; no pointer cursor; strikethrough on action labels", "Element visible but non-interactive. Tooltip explains why (e.g., insufficient permissions)."],
        ]).map(([a, b, c], i) => new TableRow({ children: [
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 1, color: C.border }, bottom: { style: BorderStyle.SINGLE, size: 1, color: C.border }, left: { style: BorderStyle.SINGLE, size: 1, color: C.border }, right: { style: BorderStyle.SINGLE, size: 1, color: C.border } }, shading: { fill: i % 2 === 0 ? C.white : C.altRow, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 1800, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: a, font: "Arial", size: 18, bold: true, color: C.slate })] })] }),
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 1, color: C.border }, bottom: { style: BorderStyle.SINGLE, size: 1, color: C.border }, left: { style: BorderStyle.SINGLE, size: 1, color: C.border }, right: { style: BorderStyle.SINGLE, size: 1, color: C.border } }, shading: { fill: i % 2 === 0 ? C.white : C.altRow, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 3780, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: b, font: "Arial", size: 18, color: C.text })] })] }),
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 1, color: C.border }, bottom: { style: BorderStyle.SINGLE, size: 1, color: C.border }, left: { style: BorderStyle.SINGLE, size: 1, color: C.border }, right: { style: BorderStyle.SINGLE, size: 1, color: C.border } }, shading: { fill: i % 2 === 0 ? C.white : C.altRow, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 3780, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: c, font: "Arial", size: 18, color: C.text })] })] }),
        ]}))
      ]
    }),
    sp(2),
    br(),

    // ── SECTION 11: BULK OPERATIONS ───────────────────────────────────────────
    h1("BULK OPERATIONS"),
    rule(),
    body("Operational staff must be able to act on multiple issues without leaving the city. Bulk operations extend the selection state model — they never require navigation to a separate management screen."),
    sp(),
    twoCol("Operation", "Implementation Requirement", [
      ["Shift-click multi-select", "Hold Shift and click queue items or map pins to add/remove from selection set. Selection count displayed in floating action bar."],
      ["Box selection", "Drag on map (with modifier key or dedicated mode) to draw selection rectangle. All pins within bounds added to selection set."],
      ["Cluster selection", "Click cluster badge to select all issues in cluster. Cluster expands visually; individual pins remain selectable."],
      ["Bulk assignment", "Assign selected issues to officer from floating action bar. Single confirmation inline — no modal. Map shows assignment animation per pin."],
      ["Bulk verification", "Apply verification status to all selected issues. Requires minimum confidence threshold or manual override per issue."],
      ["Bulk status updates", "Change status (e.g., escalate, close) on all selected issues. Status chip cross-fade animation per item. Undo available for 30 seconds."],
      ["Batch export", "Export selected issues as CSV or PDF from action bar. Export runs in background; notification on completion. Map remains interactive during export."],
    ]),
    sp(),
    body("Bulk action bar appears at bottom of viewport when selection count ≥ 1. Bar shows count, available actions, and clear-selection control. Bar never obscures more than 10% of map height."),
    sp(2),
    br(),

    // ── SECTION 12: VISUAL DENSITY STANDARD ───────────────────────────────────
    h1("VISUAL DENSITY STANDARD"),
    rule(),
    body("Every visible pixel must contribute to operational understanding. This is the single most important rule for preventing AI-generated UI patterns from entering CivicPulse."),
    sp(),

    new Table({
      width: { size: 9360, type: WidthType.DXA },
      columnWidths: [9360],
      rows: [new TableRow({ children: [new TableCell({
        borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE }, left: { style: BorderStyle.SINGLE, size: 16, color: C.danger }, right: { style: BorderStyle.NONE } },
        shading: { fill: "FFF0F0", type: ShadingType.CLEAR },
        margins: { top: 160, bottom: 160, left: 400, right: 400 },
        children: [
          new Paragraph({ children: [new TextRun({ text: "PROHIBITED — The following elements constitute a design failure:", font: "Arial", size: 18, bold: true, color: C.danger })], spacing: { before: 60, after: 120 } }),
          ...[
            "Large decorative whitespace sections",
            "Decorative illustrations or spot art",
            "Decorative gradients with no operational meaning",
            "Empty state cards that fill the full viewport",
            "KPI cards that display a single number in isolation",
            "Placeholder content visible in any production build",
            "Unused table columns or empty data cells",
            "Auto-playing animations with no state change meaning",
          ].map(t => new Paragraph({
            numbering: { reference: "bullets", level: 0 },
            children: [new TextRun({ text: t, font: "Arial", size: 20, color: "8B2020" })],
            spacing: { before: 50, after: 50 }
          }))
        ]
      })]})],
    }),
    sp(2),

    body("Every panel, card, or component must satisfy at least one of the following tests before it may appear in any production build:"),
    sp(),
    new Table({
      width: { size: 9360, type: WidthType.DXA },
      columnWidths: [1440, 7920],
      rows: [
        new TableRow({ tableHeader: true, children: [
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, bottom: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, left: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, right: { style: BorderStyle.SINGLE, size: 2, color: C.slate } }, shading: { fill: C.navy, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 1440, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "Test", font: "Arial", size: 18, bold: true, color: C.copper })] })] }),
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, bottom: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, left: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, right: { style: BorderStyle.SINGLE, size: 2, color: C.slate } }, shading: { fill: C.navy, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 7920, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "Requirement", font: "Arial", size: 18, bold: true, color: C.copper })] })] }),
        ]}),
        ...([
          ["Context", "Does this element provide operational context the user needs to make a decision?"],
          ["Action", "Does this element enable an action the user needs to take?"],
          ["State", "Does this element communicate a status or state change the user needs to understand?"],
        ]).map(([a, b], i) => new TableRow({ children: [
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 1, color: C.border }, bottom: { style: BorderStyle.SINGLE, size: 1, color: C.border }, left: { style: BorderStyle.SINGLE, size: 1, color: C.border }, right: { style: BorderStyle.SINGLE, size: 1, color: C.border } }, shading: { fill: i % 2 === 0 ? C.white : C.altRow, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 1440, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: a, font: "Arial", size: 18, bold: true, color: C.slate })] })] }),
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 1, color: C.border }, bottom: { style: BorderStyle.SINGLE, size: 1, color: C.border }, left: { style: BorderStyle.SINGLE, size: 1, color: C.border }, right: { style: BorderStyle.SINGLE, size: 1, color: C.border } }, shading: { fill: i % 2 === 0 ? C.white : C.altRow, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 7920, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: b, font: "Arial", size: 18, color: C.text })] })] }),
        ]}))
      ]
    }),
    sp(2),
    br(),

    // ── SECTION 13: EMPTY STATE PHILOSOPHY ────────────────────────────────────
    h1("EMPTY STATE PHILOSOPHY"),
    rule(),
    body("An empty state is operational information — not a design opportunity. When no data exists, the interface must tell the user why the view is empty and what it means for city operations."),
    sp(),

    new Table({
      width: { size: 9360, type: WidthType.DXA },
      columnWidths: [4680, 4680],
      rows: [
        new TableRow({ tableHeader: true, children: [
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, bottom: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, left: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, right: { style: BorderStyle.SINGLE, size: 2, color: C.slate } }, shading: { fill: C.danger, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 4680, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "✗  PROHIBITED", font: "Arial", size: 18, bold: true, color: C.white })] })] }),
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, bottom: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, left: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, right: { style: BorderStyle.SINGLE, size: 2, color: C.slate } }, shading: { fill: C.success, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 4680, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "✓  REQUIRED", font: "Arial", size: 18, bold: true, color: C.white })] })] }),
        ]}),
        ...([
          ["\"No data available\"", "\"Ward clear. No unresolved infrastructure reports.\""],
          ["\"Nothing to show here\"", "\"No active SLA risks in this zone.\""],
          ["\"Empty\" with illustration", "\"No pending community verification.\""],
          ["Generic empty card filling viewport", "Inline status line within existing panel — map always visible"],
          ["\"Try adjusting your filters\"", "\"All issues in Ward 7 resolved since last shift.\""],
        ]).map(([bad, good], i) => new TableRow({ children: [
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 1, color: C.border }, bottom: { style: BorderStyle.SINGLE, size: 1, color: C.border }, left: { style: BorderStyle.SINGLE, size: 1, color: C.border }, right: { style: BorderStyle.SINGLE, size: 1, color: C.border } }, shading: { fill: "FFF0F0", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 4680, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: bad, font: "Arial", size: 18, color: "8B2020" })] })] }),
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 1, color: C.border }, bottom: { style: BorderStyle.SINGLE, size: 1, color: C.border }, left: { style: BorderStyle.SINGLE, size: 1, color: C.border }, right: { style: BorderStyle.SINGLE, size: 1, color: C.border } }, shading: { fill: "F0FFF5", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 4680, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: good, font: "Arial", size: 18, bold: true, color: "0A3D20" })] })] }),
        ]}))
      ]
    }),
    sp(),
    body("Generic empty cards are explicitly prohibited. Every empty state must reference the operational context — ward, filter, time range, or layer — that produced the empty result."),
    sp(2),
    br(),

    // ── SECTION 14: CITY CAMERA MODES ─────────────────────────────────────────
    h1("CITY CAMERA MODES"),
    rule(),
    body("The city never changes. Only the active intelligence layers change. Workspaces configure the city — they do not replace it."),
    sp(),

    new Table({
      width: { size: 9360, type: WidthType.DXA },
      columnWidths: [2400, 3480, 3480],
      rows: [
        new TableRow({ tableHeader: true, children: [
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, bottom: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, left: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, right: { style: BorderStyle.SINGLE, size: 2, color: C.slate } }, shading: { fill: C.navy, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 2400, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "Camera Mode", font: "Arial", size: 18, bold: true, color: C.copper })] })] }),
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, bottom: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, left: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, right: { style: BorderStyle.SINGLE, size: 2, color: C.slate } }, shading: { fill: C.navy, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 3480, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "Active Layers", font: "Arial", size: 18, bold: true, color: C.copper })] })] }),
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, bottom: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, left: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, right: { style: BorderStyle.SINGLE, size: 2, color: C.slate } }, shading: { fill: C.navy, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 3480, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "Workspace", font: "Arial", size: 18, bold: true, color: C.copper })] })] }),
        ]}),
        ...([
          ["Citizen Mode", "Issues Layer, Verification Layer, Ward Boundaries", "Citizen Workspace"],
          ["Operations Mode", "Issues Layer, Officer Locations, SLA Status, Assignment Heat", "Operations Workspace"],
          ["Infrastructure Mode", "Infrastructure Layer, Maintenance History, Department Zones", "Operations Workspace (admin filter)"],
          ["Prediction Mode", "Predictions Layer, Historical Patterns, Risk Zones, Flood Layer", "Predictive Operations Center"],
          ["Emergency Mode", "All active issues, Flood Layer, Officer Locations, Department Coverage", "City Intelligence Workspace"],
          ["Planning Mode", "Ward Boundaries, Resource Allocation, Department Coverage, Historical Performance", "City Intelligence Workspace"],
        ]).map(([a, b, c], i) => new TableRow({ children: [
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 1, color: C.border }, bottom: { style: BorderStyle.SINGLE, size: 1, color: C.border }, left: { style: BorderStyle.SINGLE, size: 1, color: C.border }, right: { style: BorderStyle.SINGLE, size: 1, color: C.border } }, shading: { fill: i % 2 === 0 ? C.white : C.altRow, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 2400, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: a, font: "Arial", size: 18, bold: true, color: C.slate })] })] }),
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 1, color: C.border }, bottom: { style: BorderStyle.SINGLE, size: 1, color: C.border }, left: { style: BorderStyle.SINGLE, size: 1, color: C.border }, right: { style: BorderStyle.SINGLE, size: 1, color: C.border } }, shading: { fill: i % 2 === 0 ? C.white : C.altRow, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 3480, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: b, font: "Arial", size: 18, color: C.text })] })] }),
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 1, color: C.border }, bottom: { style: BorderStyle.SINGLE, size: 1, color: C.border }, left: { style: BorderStyle.SINGLE, size: 1, color: C.border }, right: { style: BorderStyle.SINGLE, size: 1, color: C.border } }, shading: { fill: i % 2 === 0 ? C.white : C.altRow, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 3480, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: c, font: "Arial", size: 18, color: C.muted })] })] }),
        ]}))
      ]
    }),
    sp(2),
    br(),

    // ── SECTION 15: OPERATIONAL ERROR HANDLING ────────────────────────────────
    h1("OPERATIONAL ERROR HANDLING"),
    rule(),
    body("Errors in CivicPulse are operational events — not user failures. Every error state must preserve map visibility, spatial memory, and the user's ability to continue working with cached data."),
    sp(),
    twoCol("Scenario", "Required Behavior", [
      ["Offline mode", "Map renders from cached tiles and issue data. Offline badge in status bar. All read operations succeed; write operations queue locally."],
      ["Cached data", "Stale data displayed with last-synced timestamp. No blank screens. User may continue inspecting and acting on cached issues."],
      ["Retry behavior", "Failed requests retry automatically (3 attempts, exponential backoff). Manual retry button on persistent failures. No modal interruption."],
      ["Conflict resolution", "When server state differs from local edit, inline diff shown in affected panel. User chooses: keep local, accept server, or merge field-by-field."],
      ["User messaging", "Errors state what failed, what is affected, and what the user can do. Example: \"Assignment failed — Officer Okonkwo is offline. Retry or reassign.\""],
    ]),
    sp(),

    new Table({
      width: { size: 9360, type: WidthType.DXA },
      columnWidths: [9360],
      rows: [new TableRow({ children: [new TableCell({
        borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE }, left: { style: BorderStyle.SINGLE, size: 16, color: C.danger }, right: { style: BorderStyle.NONE } },
        shading: { fill: "FFF0F0", type: ShadingType.CLEAR },
        margins: { top: 160, bottom: 160, left: 400, right: 400 },
        children: [
          new Paragraph({ children: [new TextRun({ text: "PROHIBITED — Generic error dialogs constitute a design failure:", font: "Arial", size: 18, bold: true, color: C.danger })], spacing: { before: 60, after: 120 } }),
          ...[
            "\"Something went wrong.\"",
            "\"An error occurred. Please try again.\"",
            "\"Oops! Something broke.\"",
            "Error modals that block the map",
            "Error pages that replace the city view",
            "Stack traces or HTTP status codes shown to end users",
          ].map(t => new Paragraph({
            numbering: { reference: "bullets", level: 0 },
            children: [new TextRun({ text: t, font: "Arial", size: 20, color: "8B2020" })],
            spacing: { before: 50, after: 50 }
          }))
        ]
      })]})],
    }),
    sp(2),
    br(),

    // ── SECTION 16: AI CONFIDENCE VISUALIZATION ───────────────────────────────
    h1("AI CONFIDENCE VISUALIZATION"),
    rule(),
    body("AI-generated classifications and predictions must communicate confidence level through visual treatment — not buried metadata. Confidence drives workflow routing, not just display."),
    sp(),
    twoCol("Confidence Level", "Visual & Workflow Treatment", [
      ["≥ 90%", "Automatic priority styling applied — severity chip, queue sort weight, and map pin color reflect AI classification without additional prompt. No confidence badge shown (high confidence is the default visual)."],
      ["70–89%", "Standard confidence indicator — copper percentage badge on issue drawer and queue row. Classification applied but flagged for optional human review."],
      ["< 70%", "Community verification prompt — issue routed to verification queue. Map pin displays verification-needed icon. Drawer opens with verification CTA as primary action."],
    ]),
    sp(),
    h2("Workflow Integration"),
    bullet("Vision Agent classifications display confidence inline in issue drawer — never in a separate AI panel"),
    bullet("Priority Agent scores above 90% auto-escalate queue position; below 70% require verification before escalation"),
    bullet("Prediction layer heatmap opacity scales with aggregate confidence — low-confidence zones render at 40% opacity"),
    bullet("Verification Agent outcomes update confidence badge in real time — badge cross-fades on threshold crossing"),
    bullet("Officers may override any AI classification; override logged in issue timeline with reason field"),
    sp(2),
    br(),

    // ── SECTION 17: OFFLINE & SYNC STANDARDS ──────────────────────────────────
    h1("OFFLINE & SYNC STANDARDS"),
    rule(),
    body("Field operations require uninterrupted access to city data. Offline capability is not a fallback — it is a core operational requirement for officers and administrators working in areas with unreliable connectivity."),
    sp(),
    twoCol("Component", "Standard", [
      ["Cached maps", "Last-viewed map tiles stored locally (50 MB budget). Offline map renders immediately on connectivity loss. Tile freshness indicator in status bar."],
      ["Offline reports", "Citizens may submit issue reports offline. Report stored locally with photo attachments. Auto-upload on connectivity restore."],
      ["Pending uploads", "Pending items displayed in sync queue panel (accessible via status bar). Each item shows: type, timestamp, retry count, and manual retry control."],
      ["Sync queue", "FIFO processing on reconnect. Failed uploads retry 3 times then surface in sync queue for manual action. Queue persists across sessions."],
      ["Merge conflicts", "Server-wins for read-only fields; user-wins for in-progress edits. Conflict diff shown inline — never as blocking modal. Map remains interactive during resolution."],
      ["Sync indicators", "Status bar: green dot (synced), amber pulse (syncing), grey dot (offline), red dot (sync error). Tooltip shows last sync time and pending count."],
    ]),
    sp(2),
    br(),

    // ── SECTION 18: ACCESSIBILITY STANDARDS ───────────────────────────────────
    h1("ACCESSIBILITY STANDARDS"),
    rule(),
    body("Accessibility is non-negotiable. CivicPulse serves municipal operators, field officers, and citizens — including users with visual, motor, and cognitive disabilities. Compliance is a release gate, not a backlog item."),
    sp(),
    twoCol("Requirement", "Implementation Standard", [
      ["WCAG AA contrast", "All text meets 4.5:1 contrast ratio minimum. Interactive elements meet 3:1 against adjacent colors. Verified in CI with automated contrast checks."],
      ["Keyboard-only navigation", "Every workflow completable without pointer device. Tab order follows visual layout. Focus trap within modals and drawers only."],
      ["Visible focus indicators", "2px copper outline on all focusable elements. Focus ring never suppressed by CSS reset. Focus-visible polyfill for pointer vs. keyboard distinction."],
      ["Reduced motion mode", "Respects prefers-reduced-motion. Animations replaced with instant state changes. Camera fly becomes instant jump. Drawer slide becomes fade."],
      ["Screen reader labels", "All map pins, queue items, and layer controls have aria-label with operational context. Live regions announce queue updates and sync status."],
      ["Touch target sizing", "Minimum 44×44px touch targets on all interactive elements. Spacing between adjacent targets ≥ 8px. Verified on mobile viewport."],
      ["High contrast compatibility", "All state indicators (severity, SLA, sync, confidence) distinguishable without color alone — shape, pattern, or label required."],
    ]),
    sp(2),
    br(),

    // ── SECTION 19: ENGINEERING REVIEW GATE ───────────────────────────────────
    h1("ENGINEERING REVIEW GATE"),
    rule(),
    body("Every UI change — component, layout, animation, or interaction — must pass this review gate before merge. A single failed check requires redesign, not exception."),
    sp(),
    ...checkItem(1, "Does the map remain visible?", "The map must occupy at least 40% of the viewport on desktop and remain the primary visual element on all breakpoints. If the change hides or replaces the map, redesign."),
    ...checkItem(2, "Is spatial memory preserved?", "Camera position, zoom, active layers, and selection state must survive the interaction. If any state resets without explicit user intent, redesign."),
    ...checkItem(3, "Does the animation explain a state change?", "Every animation must answer \"What changed?\" If the animation is decorative or its purpose is unclear, remove it."),
    ...checkItem(4, "Can the task be completed without navigation?", "The user must not leave the city to complete the workflow. If the action requires a route change or new page, redesign to inline the action."),
    ...checkItem(5, "Does every pixel contribute operational value?", "Every visible element must provide context, enable action, or communicate state. If an element fails all three tests, remove it."),
    ...checkItem(6, "Would the screen still make sense without the map?", "If yes, redesign. Every screen in CivicPulse must be unintelligible without geographic context. The map is not decoration — it is the product."),
    sp(),
    body("This gate applies to all contributors — human engineers, AI code generation, and design tools. No PR merges without explicit confirmation of all six checks."),
    sp(2),
    br(),

    // ── SECTION 20: AMENDMENT SUMMARY TABLE ───────────────────────────────────
    h1("AMENDMENT SUMMARY"),
    rule(),
    body("MDD-A01 defined the interaction model. MDD-A02 defines how every individual interaction within that model must behave."),
    sp(2),

    new Table({
      width: { size: 9360, type: WidthType.DXA },
      columnWidths: [4680, 4680],
      rows: [
        new TableRow({ tableHeader: true, children: [
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, bottom: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, left: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, right: { style: BorderStyle.SINGLE, size: 2, color: C.slate } }, shading: { fill: C.navy, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 4680, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "MDD-A01 Defined", font: "Arial", size: 18, bold: true, color: C.copper })] })] }),
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, bottom: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, left: { style: BorderStyle.SINGLE, size: 2, color: C.slate }, right: { style: BorderStyle.SINGLE, size: 2, color: C.slate } }, shading: { fill: C.navy, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 4680, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: "MDD-A02 Adds", font: "Arial", size: 18, bold: true, color: C.copper })] })] }),
        ]}),
        ...([
          ["The city is the operating system", "Operational interaction order (Observe → Act → Return)"],
          ["Map-first workflow origins", "Progressive disclosure — 3-click depth model"],
          ["Contextual panels and drawers", "Spatial memory — camera and context preservation rules"],
          ["Workspace model (not pages)", "Camera behavior — allowed and prohibited movements"],
          ["Floating UI doctrine", "Interaction latency standards — hard thresholds for every interaction"],
          ["City-based drill-down hierarchy", "Microinteraction philosophy — every animation answers 'What changed?'"],
          ["Review checks 5–8", "Information hierarchy — typography before color"],
          ["Map layers are features", "Panel lifecycle — Summon → Inspect → Act → Dismiss → Return"],
          ["", "Keyboard navigation standard — full shortcut map for keyboard-only operation"],
          ["", "Selection state model — 9 states with visual behavior and interaction rules"],
          ["", "Bulk operations — shift-click, box select, cluster select, batch actions"],
          ["", "Visual density standard — every pixel earns its place"],
          ["", "Empty state philosophy — operational messaging; generic empty cards prohibited"],
          ["", "City camera modes — layer configurations per workspace"],
          ["", "Operational error handling — offline, retry, conflict resolution; no generic dialogs"],
          ["", "AI confidence visualization — confidence-driven styling and workflow routing"],
          ["", "Offline & sync standards — cached maps, sync queue, merge conflicts"],
          ["", "Accessibility standards — WCAG AA, keyboard, focus, reduced motion, touch targets"],
          ["", "Engineering review gate — 6-check mandatory gate for every UI change"],
        ]).map(([a, b], i) => new TableRow({ children: [
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 1, color: C.border }, bottom: { style: BorderStyle.SINGLE, size: 1, color: C.border }, left: { style: BorderStyle.SINGLE, size: 1, color: C.border }, right: { style: BorderStyle.SINGLE, size: 1, color: C.border } }, shading: { fill: i % 2 === 0 ? C.white : C.altRow, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 4680, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: a, font: "Arial", size: 18, color: C.muted })] })] }),
          new TableCell({ borders: { top: { style: BorderStyle.SINGLE, size: 1, color: C.border }, bottom: { style: BorderStyle.SINGLE, size: 1, color: C.border }, left: { style: BorderStyle.SINGLE, size: 1, color: C.border }, right: { style: BorderStyle.SINGLE, size: 1, color: C.border } }, shading: { fill: i % 2 === 0 ? C.white : C.altRow, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, width: { size: 4680, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: b, font: "Arial", size: 18, bold: true, color: C.navy })] })] }),
        ]}))
      ]
    }),
    sp(2),
    rule(),
    sp(2),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text: "END OF MDD AMENDMENT 02  —  Operational Interaction Principles", font: "Arial", size: 18, bold: true, color: C.navy })],
      spacing: { before: 200, after: 80 }
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text: "CivicPulse  |  MDD-A02  |  2025", font: "Arial", size: 16, color: C.muted })],
      spacing: { before: 60, after: 80 }
    }),
    br(),

    // ── THE CIVICPULSE MANIFESTO ───────────────────────────────────────────────
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text: "THE CIVICPULSE MANIFESTO", font: "Arial", size: 52, bold: true, color: C.navy })],
      spacing: { before: 200, after: 60 }
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text: "Final Page of the Master Design Directive", font: "Arial", size: 20, color: C.muted })],
      spacing: { before: 0, after: 400 }
    }),
    rule(),
    sp(2),

    new Table({
      width: { size: 9360, type: WidthType.DXA },
      columnWidths: [9360],
      rows: [new TableRow({ children: [new TableCell({
        borders: { top: { style: BorderStyle.SINGLE, size: 4, color: C.copper }, bottom: { style: BorderStyle.SINGLE, size: 4, color: C.copper }, left: { style: BorderStyle.SINGLE, size: 16, color: C.copper }, right: { style: BorderStyle.SINGLE, size: 4, color: C.copper } },
        shading: { fill: "0A1628", type: ShadingType.CLEAR },
        margins: { top: 480, bottom: 480, left: 720, right: 720 },
        children: [
          new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "The city is the product.", font: "Arial", size: 32, bold: true, color: C.white })], spacing: { before: 120, after: 80 } }),
          new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "The map is the operating system.", font: "Arial", size: 32, bold: true, color: C.copper })], spacing: { before: 80, after: 200 } }),
          new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Pages become workspaces.", font: "Arial", size: 22, color: "A8C0D8" })], spacing: { before: 80, after: 60 } }),
          new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Modules become layers.", font: "Arial", size: 22, color: "A8C0D8" })], spacing: { before: 60, after: 60 } }),
          new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Navigation becomes geography.", font: "Arial", size: 22, color: "A8C0D8" })], spacing: { before: 60, after: 60 } }),
          new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Dashboards become operations.", font: "Arial", size: 22, color: "A8C0D8" })], spacing: { before: 60, after: 60 } }),
          new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Analytics become decisions.", font: "Arial", size: 22, color: "A8C0D8" })], spacing: { before: 60, after: 200 } }),
          new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Users never leave the city.", font: "Arial", size: 26, bold: true, color: C.white })], spacing: { before: 80, after: 60 } }),
          new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Information appears only when needed.", font: "Arial", size: 26, bold: true, color: C.white })], spacing: { before: 60, after: 200 } }),
          new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Every interaction should strengthen the user's understanding of the city.", font: "Arial", size: 20, color: "A8C0D8" })], spacing: { before: 80, after: 60 } }),
          new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Every workflow begins with geography.", font: "Arial", size: 20, color: "A8C0D8" })], spacing: { before: 60, after: 60 } }),
          new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Every workflow ends with action.", font: "Arial", size: 20, color: "A8C0D8" })], spacing: { before: 60, after: 200 } }),
          new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "If a screen could exist without the city,", font: "Arial", size: 24, italics: true, color: C.copperLt })], spacing: { before: 80, after: 40 } }),
          new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "it does not belong in CivicPulse.", font: "Arial", size: 32, bold: true, color: C.copper })], spacing: { before: 40, after: 200 } }),
          new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Performance is invisible.", font: "Arial", size: 26, bold: true, color: C.white })], spacing: { before: 80, after: 60 } }),
          new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Accessibility is non-negotiable.", font: "Arial", size: 26, bold: true, color: C.white })], spacing: { before: 60, after: 60 } }),
          new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Every interaction must preserve operational awareness.", font: "Arial", size: 26, bold: true, color: C.copper })], spacing: { before: 60, after: 160 } }),
        ]
      })]})],
    }),
    sp(2),
    rule(),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text: "CivicPulse  |  Master Design Directive  |  2025", font: "Arial", size: 16, color: C.muted })],
      spacing: { before: 120, after: 80 }
    }),
  ];

  // ── DOCUMENT ──────────────────────────────────────────────────────────────
  const doc = new Document({
    numbering: {
      config: [
        { reference: "bullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
        { reference: "numbers", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      ]
    },
    styles: {
      default: { document: { run: { font: "Arial", size: 20, color: C.text } } },
      paragraphStyles: [
        { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true, run: { size: 48, bold: true, font: "Arial", color: C.navy }, paragraph: { spacing: { before: 480, after: 200 }, outlineLevel: 0 } },
        { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true, run: { size: 30, bold: true, font: "Arial", color: C.slate }, paragraph: { spacing: { before: 320, after: 140 }, outlineLevel: 1 } },
        { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true, run: { size: 24, bold: true, font: "Arial", color: C.copper }, paragraph: { spacing: { before: 240, after: 100 }, outlineLevel: 2 } },
        { id: "Normal", name: "Normal", run: { font: "Arial", size: 20, color: C.text }, paragraph: { spacing: { before: 60, after: 80 } } },
      ]
    },
    sections: [{
      properties: {
        page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } }
      },
      headers: {
        default: new Header({
          children: [new Paragraph({
            children: [
              new TextRun({ text: "CIVICPULSE  MDD  ", font: "Arial", size: 18, bold: true, color: C.copper }),
              new TextRun({ text: "|  Amendment 02: Operational Interaction Principles", font: "Arial", size: 18, color: C.muted }),
            ],
            border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: C.copper, space: 1 } },
            spacing: { before: 0, after: 120 }
          })]
        })
      },
      footers: {
        default: new Footer({
          children: [new Paragraph({
            children: [new TextRun({ text: "Confidential — CivicPulse MDD-A02  |  Extends MDD-A01: The City as Operating System", font: "Arial", size: 16, color: C.muted })],
            border: { top: { style: BorderStyle.SINGLE, size: 4, color: C.copper, space: 1 } },
            spacing: { before: 120, after: 0 }
          })]
        })
      },
      children: content
    }]
  });

  const buf = await Packer.toBuffer(doc);
  fs.writeFileSync("/mnt/user-data/outputs/CivicPulse_MDD_Amendment02.docx", buf);
  console.log("MDD Amendment 02 + Manifesto built.");
}

build().catch(console.error);