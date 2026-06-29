import { criticalIssues } from './data/seedData';

export default function CriticalQueue() {
  return (
    <div className="absolute bottom-20 left-6 w-80 bg-[#0D1321] border border-[#EF4444]/30 z-40 shadow-2xl">
      <div className="p-3 border-b border-[#EF4444]/30 bg-[#111827] flex items-center justify-between">
        <div className="text-xs text-[#EF4444] uppercase font-semibold flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#EF4444] animate-pulse" />
          Critical Queue
        </div>
        <div className="text-[10px] text-[#9CA3AF] font-mono">{criticalIssues.length} ACTIVE</div>
      </div>
      
      <div className="max-h-60 overflow-y-auto">
        {criticalIssues.map((issue, i) => (
          <div key={i} className="px-4 py-3 border-b border-[#374151]/40 last:border-0 hover:bg-[#111827] transition-colors group cursor-pointer">
            <div className="flex items-center justify-between mb-1">
              <div className="text-xs font-semibold text-[#E5E7EB]">{issue.category}</div>
              <div className={`text-[10px] font-mono px-1.5 py-0.5 ${issue.sla_risk === 'Breached' ? 'bg-[#EF4444]/20 text-[#EF4444] border border-[#EF4444]/50' : 'bg-[#F59E0B]/20 text-[#F59E0B] border border-[#F59E0B]/50'}`}>
                {issue.sla_risk === 'Breached' ? 'SLA BREACH' : 'SLA RISK'}
              </div>
            </div>
            <div className="text-xs text-[#9CA3AF] mb-2">{issue.ward}</div>
            <div className="flex items-center justify-between text-[10px] font-mono">
              <div className="text-[#6B7280]">PRIORITY: {(issue.priority_score * 100).toFixed(0)}</div>
              <div className="text-[#6B7280]">AGE: {Math.floor((new Date().getTime() - new Date(issue.reportedAt).getTime()) / (1000 * 60 * 60))}h</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
