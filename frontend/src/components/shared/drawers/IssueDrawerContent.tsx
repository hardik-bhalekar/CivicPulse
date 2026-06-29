import { MapPin, AlertTriangle, CheckCircle2, MessageSquare } from "lucide-react";
import { DrawerContentProps } from "../../../core/registries/DrawerRegistry";

export default function IssueDrawerContent({ payload }: DrawerContentProps) {
  return (
    <div className="flex flex-col h-full font-mono text-[#E5E7EB]">
      {/* 1. Location */}
      <div className="p-4 border-b border-[#374151] bg-[#111827]">
        <p className="text-[10px] uppercase tracking-widest text-[#9CA3AF] flex items-center gap-1">
          <MapPin className="w-3 h-3" /> Location
        </p>
        <h1 className="mt-1 text-lg font-bold text-white tracking-wide">{payload.location || "Unknown Location"}</h1>
      </div>

      {/* 2. Problem */}
      <div className="p-4 border-b border-[#374151]">
        <p className="text-[10px] uppercase tracking-widest text-[#9CA3AF]">Identified Problem</p>
        <h2 className="mt-1 text-base font-bold text-[#E5E7EB] uppercase tracking-wider">{payload.problem || payload.category}</h2>
        {payload.summary && (
          <div className="mt-4 bg-[#10B981]/10 border border-[#10B981]/30 p-3">
            <h4 className="text-[10px] text-[#10B981] uppercase font-bold mb-1 flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> AI Verification Summary
            </h4>
            <p className="text-xs text-[#D1D5DB] leading-relaxed">{payload.summary}</p>
          </div>
        )}
      </div>

      {/* 3. Urgency */}
      <div className="p-4 border-b border-[#374151] bg-[#A63D40]/5">
        <p className="text-[10px] uppercase tracking-widest text-[#9CA3AF] flex items-center gap-1">
          <AlertTriangle className="w-3 h-3 text-[#A63D40]" /> Urgency / Priority
        </p>
        <p className="mt-1 text-sm font-bold text-[#F59E0B] uppercase tracking-wider">{payload.urgency || payload.risk_level}</p>
        <p className="mt-1 text-xs text-[#9CA3AF]">Priority Score: <span className="font-bold text-white">{payload.priority_score}</span></p>
      </div>

      {/* 4. Action / Metadata footer */}
      <div className="p-4 border-t border-[#374151] bg-[#111827] flex gap-2 mt-auto">
        <button className="flex-1 bg-[#1F2937] hover:bg-[#374151] text-white text-xs font-bold uppercase tracking-widest py-3 px-4 border border-[#4B5563] transition-colors flex items-center justify-center gap-2">
          <MessageSquare className="w-4 h-4" /> Discuss
        </button>
        <button className="flex-1 bg-[#10B981]/20 hover:bg-[#10B981]/30 text-[#10B981] border border-[#10B981]/50 text-xs font-bold uppercase tracking-widest py-3 px-4 transition-colors flex items-center justify-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> Action
        </button>
      </div>
    </div>
  );
}
