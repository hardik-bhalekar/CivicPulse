import { X, MapPin, Camera, Clock, CheckCircle2, MessageSquare, AlertTriangle } from "lucide-react";

interface IssueDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  issue?: {
    id: string;
    location: string;
    problem: string;
    urgency: string;
    status: string;
    aiSummary?: string;
  } | null;
  children?: React.ReactNode;
}

export default function IssueDrawer({ isOpen, onClose, issue, children }: IssueDrawerProps) {
  return (
    <div
      className={`absolute top-0 right-0 h-full w-[400px] sm:w-[500px] z-[1500] bg-[#0D1321]/98 border-l border-[#374151] shadow-2xl backdrop-blur-md transform transition-transform duration-300 ease-in-out flex flex-col ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-[#374151]">
        <h2 className="text-sm font-bold uppercase tracking-widest text-[#E5E7EB]">Context Inspector</h2>
        <button
          onClick={onClose}
          className="p-2 text-[#9CA3AF] hover:text-white hover:bg-[#1F2937] transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-0 flex flex-col">
        {issue ? (
          <div className="flex flex-col h-full">
            {/* Hierarchy: Location -> Problem -> Urgency -> Action -> Metadata */}
            
            {/* 1. Location */}
            <div className="p-5 border-b border-[#374151] bg-[#111827]">
              <p className="text-[10px] uppercase tracking-widest text-[#9CA3AF] flex items-center gap-1">
                <MapPin className="w-3 h-3" /> Location
              </p>
              <h1 className="mt-1 text-xl font-bold text-white tracking-wide">{issue.location}</h1>
            </div>

            {/* 2. Problem & AI Summary */}
            <div className="p-5 border-b border-[#374151]">
              <p className="text-[10px] uppercase tracking-widest text-[#9CA3AF]">Identified Problem</p>
              <h2 className="mt-1 text-lg font-semibold text-[#E5E7EB]">{issue.problem}</h2>
              {issue.aiSummary && (
                <div className="mt-4 bg-[#10B981]/10 border border-[#10B981]/30 p-3">
                  <h4 className="text-[10px] text-[#10B981] uppercase font-bold mb-1 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> AI Verification Summary
                  </h4>
                  <p className="text-xs text-[#D1D5DB] leading-relaxed">{issue.aiSummary}</p>
                </div>
              )}
            </div>

            {/* 3. Urgency */}
            <div className="p-5 border-b border-[#374151] bg-[#A63D40]/5">
              <p className="text-[10px] uppercase tracking-widest text-[#9CA3AF] flex items-center gap-1">
                <AlertTriangle className="w-3 h-3 text-[#A63D40]" /> Urgency / Priority
              </p>
              <p className="mt-1 text-sm font-bold text-[#F59E0B] uppercase tracking-wider">{issue.urgency}</p>
              <p className="mt-1 text-xs text-[#9CA3AF]">{issue.status}</p>
            </div>

            {/* Standard Timeline / Actions placeholders (if children provided, use them) */}
            <div className="flex-1 p-5">
              {children || (
                <div className="space-y-4">
                  <p className="text-[10px] uppercase tracking-widest text-[#9CA3AF]">Operational Timeline</p>
                  <div className="border-l-2 border-[#374151] pl-4 space-y-4 ml-2">
                    <div className="relative">
                      <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-[#10B981] ring-4 ring-[#0D1321]"></span>
                      <p className="text-xs font-bold text-[#E5E7EB]">Issue Reported</p>
                      <p className="text-[10px] text-[#9CA3AF]">By Citizen UI • 2h ago</p>
                    </div>
                    <div className="relative">
                      <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-[#374151] ring-4 ring-[#0D1321]"></span>
                      <p className="text-xs font-bold text-[#9CA3AF]">Awaiting Crew Assignment</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 4. Action / Metadata footer */}
            <div className="p-4 border-t border-[#374151] bg-[#111827] flex gap-2">
              <button className="flex-1 bg-[#1F2937] hover:bg-[#374151] text-white text-xs font-bold uppercase tracking-widest py-3 px-4 border border-[#4B5563] transition-colors flex items-center justify-center gap-2">
                <MessageSquare className="w-4 h-4" /> Discuss
              </button>
              <button className="flex-1 bg-[#10B981]/20 hover:bg-[#10B981]/30 text-[#10B981] border border-[#10B981]/50 text-xs font-bold uppercase tracking-widest py-3 px-4 transition-colors flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> Escalate
              </button>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            {children || <p className="text-[#9CA3AF] text-sm uppercase tracking-widest">Select context on map</p>}
          </div>
        )}
      </div>
    </div>
  );
}
