import { departmentActivity } from './data/seedData';

export default function ActivityStream() {
  return (
    <div className="absolute top-16 right-6 w-80 bg-[#0D1321] border border-[#374151]/40 z-40 shadow-2xl h-64 flex flex-col">
      <div className="p-3 border-b border-[#374151]/40 bg-[#111827]">
        <div className="text-xs text-[#9CA3AF] uppercase font-semibold">Department Activity</div>
      </div>
      
      <div className="flex-1 overflow-hidden relative">
        <div className="absolute inset-0 ticker-wrap">
          <div className="ticker-content pt-2">
            {[...departmentActivity, ...departmentActivity].map((activity, i) => (
              <div key={i} className="px-4 py-2 border-b border-[#374151]/20 last:border-0 hover:bg-[#111827] transition-colors">
                <div className="flex items-start space-x-3">
                  <div className="text-[10px] text-[#6B7280] font-mono mt-0.5 w-10 shrink-0">{activity.time}</div>
                  <div>
                    <div className="text-xs font-semibold" style={{ color: activity.type === 'deploy' ? '#3B82F6' : activity.type === 'success' ? '#10B981' : activity.type === 'alert' ? '#EF4444' : '#C08457' }}>
                      {activity.dept}
                    </div>
                    <div className="text-xs text-[#E5E7EB] mt-0.5 leading-snug">{activity.action}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Gradient fades for top/bottom of scrolling area */}
        <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-[#0D1321] to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-[#0D1321] to-transparent pointer-events-none" />
      </div>
    </div>
  );
}
