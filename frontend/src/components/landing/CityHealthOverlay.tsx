export default function CityHealthOverlay() {
  return (
    <div className="absolute top-16 left-6 w-64 bg-[#0D1321] border border-[#374151]/40 p-4 z-40 shadow-2xl">
      <div className="mb-4">
        <div className="text-xs text-[#9CA3AF] uppercase mb-1">Region</div>
        <div className="font-semibold text-sm">Pune Metropolitan</div>
      </div>
      
      <div className="flex items-end space-x-3 mb-6 border-b border-[#374151]/40 pb-4">
        <div className="text-4xl font-mono text-[#10B981]">82</div>
        <div className="text-sm font-mono text-[#9CA3AF] mb-1">/ 100</div>
        <div className="text-xs text-[#10B981] mb-1.5 ml-auto">Improving ↑</div>
      </div>

      <div className="space-y-3 font-mono text-xs">
        <div className="flex justify-between items-center">
          <span className="text-[#9CA3AF]">Open Issues</span>
          <span className="text-[#E5E7EB]">247</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[#9CA3AF]">Critical</span>
          <span className="text-[#EF4444]">12</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[#9CA3AF]">Crews Active</span>
          <span className="text-[#3B82F6]">34</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[#9CA3AF]">Verif/hr</span>
          <span className="text-[#C08457]">18</span>
        </div>
      </div>
    </div>
  );
}
