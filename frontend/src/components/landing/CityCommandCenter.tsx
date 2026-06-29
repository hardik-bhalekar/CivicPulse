"use client";

import { useState } from 'react';
import dynamic from 'next/dynamic';
import TopBar from './TopBar';
import CityHealthOverlay from './CityHealthOverlay';
import ActivityStream from './ActivityStream';
import CriticalQueue from './CriticalQueue';
import VerificationFeed from './VerificationFeed';
import TimeSlider from './TimeSlider';
import MapLegend from './MapLegend';

// Dynamically import the map to avoid SSR issues with Leaflet
const CityIntelligenceMap = dynamic(() => import('./CityIntelligenceMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-[#0A0F1A] text-[#E5E7EB] font-mono text-sm">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border-2 border-[#C08457] border-t-transparent rounded-full animate-spin" />
        INITIALIZING GEOSPATIAL FEED...
      </div>
    </div>
  )
});

export default function CityCommandCenter() {
  const [timeRange, setTimeRange] = useState('24h');
  const [showLayerMenu, setShowLayerMenu] = useState(false);
  const [activeLayers, setActiveLayers] = useState({
    heatmap: false,
    wards: true,
    road: false,
    water: false,
    electrical: false,
    waste: false,
  });

  const toggleLayer = (layer: keyof typeof activeLayers) => {
    setActiveLayers(prev => ({ ...prev, [layer]: !prev[layer] }));
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#0A0F1A]">
      <TopBar toggleLayerMenu={() => setShowLayerMenu(!showLayerMenu)} />
      
      {/* Layer Control Dropdown */}
      {showLayerMenu && (
        <div className="absolute top-12 left-1/2 -translate-x-1/2 mt-2 w-64 bg-[#0D1321] border border-[#374151]/40 shadow-2xl z-50 font-mono text-xs p-2">
          <div className="text-[#9CA3AF] mb-2 px-2 pb-1 border-b border-[#374151]/40">TOGGLE LAYERS</div>
          {(Object.keys(activeLayers) as Array<keyof typeof activeLayers>).map(layer => (
            <button
              key={layer}
              onClick={() => toggleLayer(layer)}
              className="w-full text-left px-2 py-1.5 flex items-center justify-between hover:bg-[#111827] transition-colors"
            >
              <span className="text-[#E5E7EB] uppercase">{layer}</span>
              <div className={`w-3 h-3 border ${activeLayers[layer] ? 'bg-[#10B981] border-[#10B981]' : 'border-[#4B5563]'}`} />
            </button>
          ))}
        </div>
      )}

      {/* Floating Panels */}
      <CityHealthOverlay />
      <ActivityStream />
      <CriticalQueue />
      <VerificationFeed />
      <TimeSlider timeRange={timeRange} setTimeRange={setTimeRange} />
      <MapLegend />

      {/* Base Map Layer */}
      <div className="absolute inset-0 pt-12">
        <CityIntelligenceMap timeRange={timeRange} activeLayers={activeLayers} />
      </div>
    </div>
  );
}
