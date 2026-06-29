import Link from "next/link";
import { Layers } from "lucide-react";

interface TopBarProps {
  toggleLayerMenu: () => void;
}

export default function TopBar({ toggleLayerMenu }: TopBarProps) {
  return (
    <div className="absolute top-0 left-0 right-0 h-12 bg-[#0D1321] border-b border-[#374151]/40 flex items-center justify-between px-6 z-50 text-[#E5E7EB]">
      <div className="flex items-center space-x-3">
        <div className="w-2 h-2 bg-[#C08457] rounded-full animate-pulse" />
        <span className="font-semibold tracking-wide text-sm uppercase">CivicPulse</span>
      </div>
      
      <div className="flex items-center">
        <button 
          onClick={toggleLayerMenu}
          className="flex items-center space-x-2 text-sm text-[#9CA3AF] hover:text-[#E5E7EB] transition-colors border border-[#374151]/40 px-3 py-1 bg-[#111827]"
        >
          <Layers className="w-4 h-4" />
          <span>Layers ▾</span>
        </button>
      </div>

      <div className="flex items-center space-x-6 text-xs font-mono">
        <Link href="/citizen/dashboard" className="text-[#9CA3AF] hover:text-[#10B981] transition-colors">CITIZEN ACCESS</Link>
        <Link href="/login" className="text-[#9CA3AF] hover:text-[#3B82F6] transition-colors">OFFICER ACCESS</Link>
        <Link href="/admin/dashboard" className="text-[#9CA3AF] hover:text-[#C08457] transition-colors">ADMIN ACCESS</Link>
      </div>
    </div>
  );
}
