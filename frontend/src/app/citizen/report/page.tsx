"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import FloatingSidebar from "@/components/shared/FloatingSidebar";
import FloatingControls from "@/components/shared/FloatingControls";
import { MapPin, Plus, CheckCircle2, Home, AlertTriangle, Camera, X } from "lucide-react";

// Dynamic import for Leaflet map
const ReportMap = dynamic(() => import("@/components/maps/ReportMap"), { 
  ssr: false,
  loading: () => <div className="h-full w-full bg-[#0B111B] text-[#9CA3AF] flex items-center justify-center font-mono text-xs uppercase tracking-widest">Synchronizing city state...</div>
});

export default function CitizenReportPage() {
  const [lat, setLat] = useState<number | null>(null);
  const [lng, setLng] = useState<number | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lat || !lng) return alert("Pinpoint location on map.");
    alert("Issue submitted to Spatial Agent");
    router.push("/citizen/dashboard");
  };

  return (
    <div className="relative h-screen w-full bg-[#0B111B] text-[#E5E7EB] overflow-hidden font-mono">
      <div className="absolute inset-0">
         <ReportMap onLocationSelect={(latitude, longitude) => {
          setLat(latitude);
          setLng(longitude);
        }} />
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
        subtitle="Report Mode"
      />

      {/* Reusing drawer styling pattern for Report Form */}
      <div className="absolute top-0 right-0 h-full w-[400px] sm:w-[500px] z-[1500] bg-[#0D1321]/98 border-l border-[#374151] shadow-2xl backdrop-blur-md flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-[#374151]">
          <h2 className="text-sm font-bold uppercase tracking-widest text-[#E5E7EB] flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-[#F59E0B]" /> Report Incident
          </h2>
          <button onClick={() => router.push("/citizen/dashboard")} className="p-2 text-[#9CA3AF] hover:text-white hover:bg-[#1F2937] transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-0 flex flex-col">
          
          {/* Location intelligence block */}
          <div className="p-5 border-b border-[#374151] bg-[#111827]">
            <p className="text-[10px] uppercase tracking-widest text-[#9CA3AF] flex items-center gap-1 mb-2">
              <MapPin className="w-3 h-3" /> Spatial Coordinates
            </p>
            {lat && lng ? (
              <div>
                <p className="text-xs font-bold text-[#10B981] mb-1">Acquired Target Location</p>
                <p className="text-[10px] text-[#9CA3AF]">{lat.toFixed(6)}, {lng.toFixed(6)}</p>
              </div>
            ) : (
              <p className="text-xs font-bold text-[#EF4444] animate-pulse">Waiting for map pin drop...</p>
            )}
          </div>

          <div className="p-5 space-y-4">
            <div className="space-y-1">
              <label className="block text-[10px] uppercase font-bold tracking-widest text-[#9CA3AF]">Incident Title</label>
              <input 
                type="text" value={title} onChange={(e) => setTitle(e.target.value)} required
                className="w-full bg-[#1F2937]/50 border border-[#374151] px-4 py-3 text-sm text-white focus:outline-none focus:border-[#10B981] transition-colors"
                placeholder="e.g. Broken Water Main"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-[10px] uppercase font-bold tracking-widest text-[#9CA3AF]">Details</label>
              <textarea 
                value={description} onChange={(e) => setDescription(e.target.value)} required rows={4}
                className="w-full bg-[#1F2937]/50 border border-[#374151] px-4 py-3 text-sm text-white focus:outline-none focus:border-[#10B981] transition-colors resize-none"
                placeholder="Detailed description of the issue..."
              />
            </div>

            <div className="border border-[#374151] border-dashed p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-[#1F2937] transition-colors mt-4">
              <Camera className="w-6 h-6 text-[#9CA3AF] mb-2" />
              <span className="text-xs font-bold uppercase text-[#E5E7EB]">Simulate Evidence Capture</span>
              <span className="text-[10px] text-[#6B7280] mt-1">Vision Agent Auto-Classification</span>
            </div>
          </div>

          <div className="p-4 border-t border-[#374151] bg-[#111827] mt-auto">
            <button type="submit" disabled={!lat || !lng} className="w-full bg-[#A63D40] hover:bg-[#8F3437] disabled:opacity-50 disabled:bg-[#374151] text-white py-4 text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2">
               <AlertTriangle className="w-4 h-4" /> Dispatch to Routing Agent
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
