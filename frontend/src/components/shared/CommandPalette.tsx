import { useEffect, useState } from 'react';
import { Search, MapPin, Users, Layers, AlertTriangle } from 'lucide-react';
import { CameraController } from '../../core/controllers/CameraController';
import { useWorkspace } from '../../core/controllers/WorkspaceController';

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const { toggleLayer } = useWorkspace();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  const mockCommands = [
    { id: '1', title: 'Go to Ward 14 (Shivajinagar)', icon: MapPin, action: () => { CameraController.flyTo(18.5304, 73.8477, 16); setIsOpen(false); } },
    { id: '2', title: 'Toggle Weather Layer', icon: Layers, action: () => { toggleLayer('weather'); setIsOpen(false); } },
    { id: '3', title: 'Assign Crew to B7X9C1', icon: Users, action: () => { console.log('Assigning crew'); setIsOpen(false); } },
    { id: '4', title: 'Open Prediction Center', icon: AlertTriangle, action: () => { window.location.href='/admin/predictions'; } },
  ];

  const filtered = query
    ? mockCommands.filter(c => c.title.toLowerCase().includes(query.toLowerCase()))
    : mockCommands;

  return (
    <div className="fixed inset-0 z-[9999] bg-[#000000]/80 backdrop-blur-sm flex items-start justify-center pt-[15vh]">
      <div className="w-full max-w-2xl bg-[#0D1321] border border-[#374151] shadow-2xl flex flex-col font-mono text-[#E5E7EB]">
        
        <div className="flex items-center px-4 py-3 border-b border-[#374151] bg-[#111827]">
          <Search className="w-5 h-5 text-[#10B981] mr-3" />
          <input 
            type="text" 
            autoFocus 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search..."
            className="flex-1 bg-transparent border-none outline-none text-base placeholder-[#6B7280]"
          />
        </div>

        <div className="max-h-[60vh] overflow-y-auto">
          {filtered.length > 0 ? (
            <div className="py-2">
              <p className="px-4 py-1 text-[10px] uppercase font-bold tracking-widest text-[#9CA3AF]">Suggestions</p>
              {filtered.map((cmd) => (
                <button
                  key={cmd.id}
                  onClick={cmd.action}
                  className="w-full px-4 py-3 flex items-center gap-3 hover:bg-[#1F2937] hover:border-l-2 hover:border-[#10B981] text-left transition-colors border-l-2 border-transparent"
                >
                  <cmd.icon className="w-4 h-4 text-[#9CA3AF]" />
                  <span className="text-sm font-medium">{cmd.title}</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center">
              <p className="text-xs text-[#6B7280] font-bold uppercase tracking-widest">No results found for "{query}"</p>
            </div>
          )}
        </div>

        <div className="px-4 py-2 border-t border-[#374151] bg-[#111827] flex justify-between text-[10px] text-[#6B7280] uppercase tracking-widest font-bold">
          <span>Navigate: ↑ ↓</span>
          <span>Select: Enter</span>
          <span>Close: Esc</span>
        </div>

      </div>
    </div>
  );
}
