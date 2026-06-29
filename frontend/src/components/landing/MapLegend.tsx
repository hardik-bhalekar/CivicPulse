export default function MapLegend() {
  return (
    <div className="absolute bottom-20 left-96 ml-6 bg-[#0D1321] border border-[#374151]/40 p-3 z-40 shadow-2xl text-[10px] font-mono">
      <div className="text-[#9CA3AF] uppercase mb-2">Severity Index</div>
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#EF4444] border border-[#EF4444]" style={{ boxShadow: '0 0 4px #EF4444' }} />
          <span className="text-[#E5E7EB]">Critical</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#F59E0B] border border-[#F59E0B]" />
          <span className="text-[#E5E7EB]">High</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#3B82F6]" />
          <span className="text-[#E5E7EB]">Medium</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
          <span className="text-[#E5E7EB]">Low</span>
        </div>
        <div className="flex items-center gap-2 mt-2 pt-2 border-t border-[#374151]/40">
          <div className="w-2.5 h-2.5 rounded-full border border-[#22D3EE] bg-transparent" />
          <span className="text-[#E5E7EB]">Resolved (24h)</span>
        </div>
      </div>
    </div>
  );
}
