"use client";

import { useEffect } from 'react';
import dynamic from 'next/dynamic';
import { WorkspaceProvider, useWorkspace } from '@/core/controllers/WorkspaceController';
import FloatingSidebar from '@/components/shared/FloatingSidebar';
import FloatingControls from '@/components/shared/FloatingControls';
import ContextDrawer from '@/components/shared/ContextDrawer';
import ActivityTimeline from '@/components/shared/ActivityTimeline';
import { Home, MapPin, RadioTower, ShieldAlert } from 'lucide-react';
import { InteractionManager } from '@/core/managers/InteractionManager';

const LiveMap = dynamic(() => import('@/components/maps/LiveMap'), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-[#0B111B] flex items-center justify-center font-mono text-xs text-[#9CA3AF] uppercase tracking-widest">Establishing Geospatial Link...</div>,
});

function OperationsWorkspaceContent() {
  const { toggleLayer } = useWorkspace();

  return (
    <div className="flex h-screen w-full bg-[#0B111B] text-[#E5E7EB] font-mono overflow-hidden">
      {/* MAP LAYER (70%) */}
      <div className="relative flex-1 w-[70%]">
        <LiveMap />
        
        <FloatingSidebar
          items={[
            { icon: Home, label: "Home", href: "/" },
            { icon: RadioTower, label: "Mission Control", href: "/officer/dashboard" },
          ]}
        />

        <FloatingControls
          title="Operations Workspace"
          subtitle="Mission Control Terminal"
          onSearch={(t) => console.log(t)}
          onToggleLayer={() => toggleLayer('weather')}
        />

        <div className="absolute bottom-6 left-24 z-[1000] pointer-events-none">
          <ActivityTimeline />
        </div>
      </div>
      
      {/* OPERATIONS TERMINAL (30%) */}
      <div className="w-[450px] bg-[#0D1321] border-l border-[#374151] flex flex-col h-full z-10 shadow-2xl relative">
        <div className="p-4 border-b border-[#374151] bg-[#111827]">
          <h2 className="text-sm font-bold uppercase tracking-widest text-[#E5E7EB] flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-[#F59E0B]" />
            Action Required
          </h2>
          <p className="text-[10px] text-[#9CA3AF] mt-1">Priority Queue & Crew Assignment</p>
        </div>
        
        <div className="flex-1 p-6 flex flex-col justify-center text-center">
            <p className="text-[10px] text-[#9CA3AF] uppercase font-bold tracking-widest">Queue Clear</p>
            <p className="text-xs text-[#E5E7EB] mt-2">All field operations are currently active or resolved.</p>
        </div>
        
        {/* Context Drawer slides over this area if opened */}
        <ContextDrawer />
      </div>
    </div>
  );
}

export default function OfficerOperationsWorkspace() {
  useEffect(() => {
    InteractionManager.initialize();
  }, []);

  return <OperationsWorkspaceContent />;
}
