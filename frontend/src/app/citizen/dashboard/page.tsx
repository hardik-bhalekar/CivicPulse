"use client";

import dynamic from "next/dynamic";
import FloatingSidebar from "@/components/shared/FloatingSidebar";
import FloatingControls from "@/components/shared/FloatingControls";
import { MapPin, Plus, CheckCircle2, Home } from "lucide-react";
import { useRouter } from "next/navigation";

const LiveMapWrapper = dynamic(() => import("@/components/maps/LiveMapWrapper"), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-[#0B111B] text-[#9CA3AF] flex items-center justify-center font-mono text-xs uppercase tracking-widest">Opening neighborhood map...</div>,
});

const mapIssues = [
  { id: "B7X9C1", latitude: 18.5304, longitude: 73.8477, category: "Water Leakage", risk_level: "high", priority_score: 76, sla_risk: "Approaching" },
  { id: "R2M8Q4", latitude: 18.5224, longitude: 73.8517, category: "Road Damage", risk_level: "medium", priority_score: 61, sla_risk: "On Track" },
  { id: "G5L2A9", latitude: 18.5384, longitude: 73.8367, category: "Waste Management", risk_level: "low", priority_score: 34, sla_risk: "Clear" },
];

export default function CitizenWorkspace() {
  const router = useRouter();

  const handleSearch = (term: string) => {
    console.log("Search term:", term);
  };

  return (
    <div className="relative h-screen w-full bg-[#0B111B] text-[#E5E7EB] overflow-hidden font-mono">
      {/* 80% Map (Effectively 100% width since Drawer slides over it) */}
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
        subtitle="Ward 14 (Shivajinagar)"
        onSearch={handleSearch}
        onToggleLayer={() => console.log("Toggle Layers")}
        onToggleFilter={() => console.log("Toggle Filters")}
      />
    </div>
  );
}
