"use client";

import dynamic from 'next/dynamic';
import FloatingSidebar from '@/components/shared/FloatingSidebar';
import FloatingControls from '@/components/shared/FloatingControls';
import { Home, Map, Target, Play, Pause, Settings2 } from 'lucide-react';
import { useState } from 'react';

const PredictionMapWrapper = dynamic(() => import('@/components/maps/PredictionMapWrapper'), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-[#0B111B] text-[#9CA3AF] flex items-center justify-center font-mono text-xs uppercase tracking-widest">Initializing Prediction Engine...</div>,
});

export default function PredictionCenter() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeStep, setTimeStep] = useState(0);

  return (
    <div className="flex h-screen w-full bg-[#0B111B] text-[#E5E7EB] font-mono overflow-hidden">
      
      {/* MAP LAYER (90% - Effectively 100% visually with floating panels) */}
      <div className="relative flex-1 w-full">
        <PredictionMapWrapper />
        
        <FloatingSidebar
          items={[
            { icon: Home, label: "Home", href: "/" },
            { icon: Map, label: "City Intelligence", href: "/admin/dashboard" },
            { icon: Target, label: "Simulations", href: "/admin/predictions" },
          ]}
        />

        <FloatingControls
          title="Prediction Center"
          subtitle="Live Simulation"
          onToggleLayer={() => console.log('Layers')}
          onToggleTime={() => console.log('Timeline')}
        />

        {/* FLOATING CONTROLS (10% Space/Attention) */}
        
        {/* Playback & Timeline Control (Bottom Center) */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[1000] w-[600px] bg-[#0D1321]/90 border border-[#374151] p-4 backdrop-blur-md shadow-2xl flex flex-col gap-4">
          <div className="flex justify-between items-end">
             <div>
                <p className="text-[10px] uppercase font-bold tracking-widest text-[#9CA3AF]">Simulation Time (T+{timeStep}h)</p>
                <p className="text-xs text-[#E5E7EB] mt-1 font-bold">Rainfall & Infrastructure Stress Model</p>
             </div>
             <p className="text-[10px] text-[#10B981] font-bold uppercase tracking-widest bg-[#10B981]/10 px-2 py-1 border border-[#10B981]/30">
               Confidence: 87%
             </p>
          </div>

          <div className="flex items-center gap-4">
             <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-10 h-10 bg-[#1F2937] hover:bg-[#374151] border border-[#4B5563] rounded flex items-center justify-center text-white transition-colors flex-shrink-0"
             >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-1" />}
             </button>
             
             {/* Slider */}
             <div className="flex-1 relative">
                <div className="h-1 bg-[#1F2937] w-full rounded-full">
                   <div className="absolute h-1 bg-[#3B82F6] rounded-full transition-all duration-300" style={{ width: `${(timeStep / 48) * 100}%` }}></div>
                </div>
                {/* Custom range input overlay */}
                <input 
                  type="range" 
                  min="0" 
                  max="48" 
                  value={timeStep}
                  onChange={(e) => setTimeStep(Number(e.target.value))}
                  className="absolute inset-0 w-full opacity-0 cursor-pointer"
                />
                
                {/* Labels */}
                <div className="flex justify-between mt-2 text-[9px] text-[#6B7280] uppercase font-bold tracking-widest">
                   <span>Now</span>
                   <span>+12h</span>
                   <span>+24h</span>
                   <span>+36h</span>
                   <span>+48h</span>
                </div>
             </div>
          </div>
        </div>

        {/* Prediction Parameter Overlay (Right Side) */}
        <div className="absolute top-24 right-6 z-[1000] w-48 flex flex-col gap-2">
           <button className="bg-[#0D1321]/90 border border-[#374151] hover:border-[#3B82F6] p-3 text-left transition-colors backdrop-blur-md shadow-xl">
             <p className="text-[9px] uppercase font-bold tracking-widest text-[#9CA3AF] mb-1">Overlay</p>
             <p className="text-xs text-[#E5E7EB] font-bold">Rainfall (Heavy)</p>
           </button>
           <button className="bg-[#0D1321]/90 border border-[#374151] hover:border-[#EF4444] p-3 text-left transition-colors backdrop-blur-md shadow-xl">
             <p className="text-[9px] uppercase font-bold tracking-widest text-[#9CA3AF] mb-1">Vulnerability</p>
             <p className="text-xs text-[#E5E7EB] font-bold">Low Elevation</p>
           </button>
           <button className="bg-[#0D1321]/90 border border-[#374151] hover:text-white p-3 flex items-center justify-center gap-2 text-[10px] text-[#9CA3AF] uppercase font-bold tracking-widest transition-colors backdrop-blur-md shadow-xl mt-2">
             <Settings2 className="w-3 h-3" /> Adjust Parameters
           </button>
        </div>

      </div>
    </div>
  );
}
