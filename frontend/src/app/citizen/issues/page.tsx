"use client";

import dynamic from "next/dynamic";
import FloatingSidebar from "@/components/shared/FloatingSidebar";
import FloatingControls from "@/components/shared/FloatingControls";
import IssueDrawer from "@/components/shared/IssueDrawer";
import { MapPin, Plus, CheckCircle2, Home, ShieldCheck, Flag, MessageSquare } from "lucide-react";
import { useRouter } from "next/navigation";

const LiveMapWrapper = dynamic(() => import("@/components/maps/LiveMapWrapper"), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-[#0B111B] text-[#9CA3AF] flex items-center justify-center font-mono text-xs uppercase tracking-widest">Opening neighborhood map...</div>,
});

const issue = {
  id: "B7X9C1",
  location: "Ward 14, Shivajinagar",
  problem: "Water/Sanitation Breach",
  urgency: "Pending verification",
  status: "8 confirmed",
  aiSummary: "Active water leakage detected under pressure. Pooling indicates road-base erosion risk and possible sinkhole formation.",
};

const mapIssues = [
  { id: issue.id, latitude: 18.5304, longitude: 73.8477, category: "Water Leakage", risk_level: "high", priority_score: 89, sla_risk: "Approaching" },
  { id: "B7X9C1-D1", latitude: 18.5309, longitude: 73.8482, category: "Duplicate Report", risk_level: "medium", priority_score: 42, sla_risk: "Merged" },
  { id: "B7X9C1-D2", latitude: 18.5299, longitude: 73.8472, category: "Duplicate Report", risk_level: "medium", priority_score: 38, sla_risk: "Merged" },
];

export default function CitizenIssuesPage() {
  const router = useRouter();

  return (
    <div className="relative h-screen w-full bg-[#0B111B] text-[#E5E7EB] overflow-hidden font-mono">
      <div className="absolute inset-0">
        <LiveMapWrapper />
      </div>

      <FloatingSidebar
        items={[
          { icon: Home, label: "Home", href: "/" },
          { icon: MapPin, label: "Neighborhood", href: "/citizen/dashboard" },
          { icon: Plus, label: "Report Issue", href: "/citizen/report" },
          { icon: CheckCircle2, label: "Verify Issues", href: "/citizen/issues" },
        ]}
      />

      <FloatingControls
        title="Citizen Workspace"
        subtitle="Verification Mode"
      />

      <IssueDrawer isOpen={true} onClose={() => router.push("/citizen/dashboard")} issue={issue}>
        {/* Custom content for Verification flow injected into IssueDrawer */}
        <div className="space-y-6">
          <div>
             <p className="text-[10px] uppercase tracking-widest text-[#9CA3AF] mb-3">Evidence Photos</p>
             <div className="grid grid-cols-2 gap-2">
                <div className="h-28 border border-[#374151] bg-[#1F2937] flex items-center justify-center text-[10px] uppercase text-[#6B7280]">Primary</div>
                <div className="h-28 border border-[#374151] bg-[#1F2937] flex items-center justify-center text-[10px] uppercase text-[#6B7280]">Merged</div>
             </div>
          </div>
          <div>
            <div className="flex items-center justify-between">
              <p className="text-[10px] uppercase tracking-widest text-[#9CA3AF]">Verification</p>
              <span className="text-lg font-bold text-[#10B981]">89%</span>
            </div>
            <div className="mt-3 h-1.5 w-full bg-[#1F2937]">
              <div className="h-full bg-[#10B981]" style={{ width: "89%" }} />
            </div>
            <p className="mt-2 text-[10px] text-[#9CA3AF]">8 trusted citizens confirmed. 1 flagged.</p>
          </div>
        </div>

        {/* Override footer actions for Verification */}
        <div className="grid grid-cols-2 gap-2 border-t border-[#374151] bg-[#111827] p-4 mt-auto">
          <button className="flex items-center justify-center gap-2 bg-[#10B981] hover:bg-[#34D399] px-3 py-3 text-xs font-bold uppercase tracking-wider text-[#07111F] transition-colors">
            <ShieldCheck className="h-4 w-4" /> Verify
          </button>
          <button className="flex items-center justify-center gap-2 border border-[#374151] hover:border-[#EF4444] hover:text-[#EF4444] px-3 py-3 text-xs font-bold uppercase tracking-wider text-[#D1D5DB] transition-colors">
            <Flag className="h-4 w-4" /> Flag
          </button>
          <button className="col-span-2 flex items-center justify-center gap-2 border border-[#374151] hover:bg-[#1F2937] px-3 py-3 text-xs uppercase tracking-wider text-[#9CA3AF] hover:text-white transition-colors">
            <MessageSquare className="h-4 w-4" /> Open Discussion
          </button>
        </div>
      </IssueDrawer>
    </div>
  );
}
