"use client";

import dynamic from 'next/dynamic';
import FloatingSidebar from '@/components/shared/FloatingSidebar';
import FloatingControls from '@/components/shared/FloatingControls';
import { Home, Map, Target, TrendingUp, BarChart3, ChevronRight, Layers } from 'lucide-react';

const LiveMapWrapper = dynamic(() => import('@/components/maps/LiveMapWrapper'), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-[#0B111B] text-[#9CA3AF] flex items-center justify-center font-mono text-xs uppercase tracking-widest">Synchronizing city state...</div>,
});

export default function AdminIntelligenceWorkspace() {
  return (
    <div className="flex h-screen w-full bg-[#0B111B] text-[#E5E7EB] font-mono overflow-hidden">
      
      {/* MAP LAYER (75%) */}
      <div className="relative flex-1 w-[75%]">
        <LiveMapWrapper />
        
        <FloatingSidebar
          items={[
            { icon: Home, label: "Home", href: "/" },
            { icon: Map, label: "City Intelligence", href: "/admin/dashboard" },
            { icon: Target, label: "Simulations", href: "/admin/predictions" },
          ]}
        />

        <FloatingControls
          title="City Intelligence"
          subtitle="Strategic Planning"
          onSearch={(t) => console.log(t)}
          onToggleLayer={() => console.log('Layers')}
          onToggleFilter={() => console.log('Filters')}
        />

        <div className="absolute bottom-6 left-24 z-[1000] flex gap-2">
           <button className="bg-[#0D1321]/90 border border-[#374151] hover:border-[#10B981] text-[#9CA3AF] hover:text-white px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-colors backdrop-blur-md flex items-center gap-2 shadow-xl">
             <Layers className="w-3 h-3" /> Infrastructure Layer
           </button>
           <button className="bg-[#0D1321]/90 border border-[#374151] hover:border-[#10B981] text-[#9CA3AF] hover:text-white px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-colors backdrop-blur-md flex items-center gap-2 shadow-xl">
             <TrendingUp className="w-3 h-3" /> Budget Heatmap
           </button>
        </div>
      </div>
      
      {/* CONTEXT INSPECTOR (25%) */}
      <div className="w-[350px] lg:w-[400px] bg-[#0D1321] border-l border-[#374151] flex flex-col h-full z-10 shadow-2xl">
        <div className="p-4 border-b border-[#374151] bg-[#111827]">
          <h2 className="text-sm font-bold uppercase tracking-widest text-[#E5E7EB] flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-[#3B82F6]" />
            Context Inspector
          </h2>
          <p className="text-[10px] text-[#9CA3AF] mt-1">Select a ward or cluster for strategic planning</p>
        </div>
        
        <div className="flex-1 overflow-y-auto p-0 bg-[#0B111B] flex flex-col">
          {/* Default Empty State instead of KPIs */}
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center border-b border-[#374151]">
             <Target className="w-8 h-8 text-[#374151] mb-3" />
             <p className="text-xs uppercase font-bold tracking-widest text-[#9CA3AF]">Awaiting Selection</p>
             <p className="text-[10px] text-[#6B7280] mt-2">Click on any geographical zone to load intelligence data and actionable workflows.</p>
          </div>

          {/* Example Actionable Workflow (Mocked as if a zone is selected, to show capability without being a dashboard) */}
          <div className="p-4 bg-[#111827]/50 border-b border-[#374151] opacity-50 grayscale pointer-events-none hover:grayscale-0 hover:opacity-100 transition-all">
             <div className="flex justify-between items-center mb-4">
                <div>
                   <p className="text-[10px] uppercase font-bold tracking-widest text-[#9CA3AF]">Ward 14 (Shivajinagar)</p>
                   <p className="text-xs text-[#E5E7EB] mt-1">Resource Allocation Needed</p>
                </div>
                <span className="px-1.5 py-0.5 bg-[#F59E0B]/20 text-[#F59E0B] border border-[#F59E0B]/50 text-[9px] font-bold uppercase">Pending</span>
             </div>

             <button className="w-full bg-[#1F2937] hover:bg-[#374151] border border-[#4B5563] py-2 text-[10px] font-bold uppercase tracking-widest text-white flex justify-between items-center px-3 transition-colors">
                Approve Deployment <ChevronRight className="w-3 h-3" />
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
