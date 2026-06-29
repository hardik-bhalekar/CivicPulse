import { Search, Layers, Clock, Bell, Filter } from "lucide-react";

interface FloatingControlsProps {
  title: string;
  subtitle?: string;
  onSearch?: (term: string) => void;
  onToggleLayer?: () => void;
  onToggleTime?: () => void;
  onToggleFilter?: () => void;
  onToggleNotifications?: () => void;
}

export default function FloatingControls({
  title,
  subtitle,
  onSearch,
  onToggleLayer,
  onToggleTime,
  onToggleFilter,
  onToggleNotifications,
}: FloatingControlsProps) {
  return (
    <div className="absolute top-4 left-24 right-24 z-[1000] pointer-events-none flex justify-between items-start">
      {/* Left side context (e.g., Workspace Title & Search) */}
      <div className="flex flex-col gap-2 pointer-events-auto max-w-md w-full">
        <div className="flex items-center gap-3 bg-[#0D1321]/95 border border-[#374151] px-4 py-2 backdrop-blur-sm shadow-xl">
          <h1 className="text-sm font-bold uppercase tracking-widest text-[#E5E7EB]">{title}</h1>
          {subtitle && (
            <span className="border-l border-[#374151] pl-3 text-[10px] uppercase text-[#10B981] font-bold">
              {subtitle}
            </span>
          )}
        </div>
        
        {onSearch && (
          <div className="flex items-center gap-3 bg-[#0D1321]/95 border border-[#374151] px-4 py-2 backdrop-blur-sm shadow-xl focus-within:border-[#10B981] transition-colors">
            <Search className="h-4 w-4 text-[#9CA3AF]" />
            <input
              type="text"
              className="w-full bg-transparent text-xs text-white outline-none placeholder:text-[#6B7280]"
              placeholder="Search map context..."
              onChange={(e) => onSearch(e.target.value)}
            />
          </div>
        )}
      </div>

      {/* Right side controls (Floating buttons) */}
      <div className="flex gap-2 pointer-events-auto">
        {onToggleFilter && (
          <button
            onClick={onToggleFilter}
            className="flex items-center justify-center w-12 h-12 sm:w-10 sm:h-10 bg-[#0D1321]/95 border border-[#374151] hover:border-[#10B981] hover:text-white text-[#9CA3AF] transition-colors backdrop-blur-sm shadow-xl"
            title="Filters"
            aria-label="Toggle Filters"
          >
            <Filter className="h-4 w-4" />
          </button>
        )}
        {onToggleLayer && (
          <button
            onClick={onToggleLayer}
            className="flex items-center justify-center w-12 h-12 sm:w-10 sm:h-10 bg-[#0D1321]/95 border border-[#374151] hover:border-[#10B981] hover:text-white text-[#9CA3AF] transition-colors backdrop-blur-sm shadow-xl"
            title="Map Layers"
            aria-label="Toggle Map Layers"
          >
            <Layers className="h-4 w-4" />
          </button>
        )}
        {onToggleTime && (
          <button
            onClick={onToggleTime}
            className="flex items-center justify-center w-12 h-12 sm:w-10 sm:h-10 bg-[#0D1321]/95 border border-[#374151] hover:border-[#10B981] hover:text-white text-[#9CA3AF] transition-colors backdrop-blur-sm shadow-xl"
            title="Timeline"
            aria-label="Toggle Timeline"
          >
            <Clock className="h-4 w-4" />
          </button>
        )}
        {onToggleNotifications && (
          <button
            onClick={onToggleNotifications}
            className="flex items-center justify-center w-12 h-12 sm:w-10 sm:h-10 bg-[#0D1321]/95 border border-[#374151] hover:border-[#10B981] hover:text-white text-[#9CA3AF] transition-colors backdrop-blur-sm shadow-xl relative"
            title="Notifications"
            aria-label="Toggle Notifications"
          >
            <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-[#EF4444] rounded-full"></span>
            <Bell className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
