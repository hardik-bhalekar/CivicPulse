interface TimeSliderProps {
  timeRange: string;
  setTimeRange: (range: string) => void;
}

export default function TimeSlider({ timeRange, setTimeRange }: TimeSliderProps) {
  const ranges = [
    { id: '24h', label: 'Past 24h' },
    { id: '7d', label: '7d' },
    { id: '30d', label: '30d' },
    { id: 'pred-30', label: 'Pred 30d' },
    { id: 'pred-90', label: 'Pred 90d' },
  ];

  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-[#0D1321] border border-[#374151]/40 z-40 shadow-2xl flex items-center">
      <div className="px-3 py-2 border-r border-[#374151]/40 text-[#9CA3AF] text-[10px] uppercase font-semibold flex items-center gap-2">
        <div className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
        Temporal
      </div>
      <div className="flex">
        {ranges.map((range) => (
          <button
            key={range.id}
            onClick={() => setTimeRange(range.id)}
            className={`px-6 py-2 text-xs font-mono transition-colors border-r border-[#374151]/40 last:border-0 ${
              timeRange === range.id 
                ? 'bg-[#C08457]/10 text-[#C08457] border-b-2 border-b-[#C08457]' 
                : 'text-[#6B7280] hover:text-[#E5E7EB] hover:bg-[#111827] border-b-2 border-b-transparent'
            }`}
          >
            {range.label}
          </button>
        ))}
      </div>
    </div>
  );
}
