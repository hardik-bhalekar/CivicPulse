import { verificationFeed } from './data/seedData';

export default function VerificationFeed() {
  return (
    <div className="absolute bottom-20 right-6 w-80 bg-[#0D1321] border border-[#374151]/40 z-40 shadow-2xl h-52 flex flex-col">
      <div className="p-3 border-b border-[#374151]/40 bg-[#111827]">
        <div className="text-xs text-[#9CA3AF] uppercase font-semibold">Live Verification</div>
      </div>
      
      <div className="flex-1 overflow-hidden relative">
        <div className="absolute inset-0 ticker-wrap">
          <div className="ticker-content pt-2" style={{ animationDuration: '20s' }}>
            {[...verificationFeed, ...verificationFeed].map((item, i) => (
              <div key={i} className="px-4 py-2 border-b border-[#374151]/20 last:border-0 hover:bg-[#111827] transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-2">
                    <div className="text-[10px] text-[#6B7280] font-mono mt-0.5">{item.time}</div>
                    <div>
                      <span className="text-xs font-mono text-[#C08457]">{item.user}</span>
                      <span className="text-xs text-[#E5E7EB] ml-1">{item.action}</span>
                    </div>
                  </div>
                  <div className={`text-[10px] font-mono mt-0.5 shrink-0 ${item.scoreChange.startsWith('+') ? 'text-[#10B981]' : 'text-[#EF4444]'}`}>
                    {item.scoreChange}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-[#0D1321] to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-[#0D1321] to-transparent pointer-events-none" />
      </div>
    </div>
  );
}
