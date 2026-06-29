"use client";

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { EventBus, MapEvents } from '../../core/events/EventBus';
import { useWorkspace } from '../../core/controllers/WorkspaceController';

// Dynamic import for layers to avoid SSR issues
import dynamic from 'next/dynamic';
const IssuesLayer = dynamic(() => import('./layers/IssuesLayer'), { ssr: false });
const PredictionLayer = dynamic(() => import('./layers/PredictionLayer'), { ssr: false });

function MapController() {
  const map = useMap();

  useEffect(() => {
    const unsubFlyTo = EventBus.on(MapEvents.FLY_TO, (payload: any) => {
      // Offset right is used to center the entity in the visible area not covered by the drawer
      if (payload.offsetRight) {
        // Very basic offset logic
        const point = map.project([payload.lat, payload.lng], payload.zoom);
        point.x -= 200; // Offset by half the drawer width roughly
        const latlng = map.unproject(point, payload.zoom);
        map.flyTo(latlng, payload.zoom, { duration: 1.2 });
      } else {
        map.flyTo([payload.lat, payload.lng], payload.zoom, { duration: 1.2 });
      }
    });

    const unsubRestore = EventBus.on(MapEvents.RESTORE, () => {
       map.flyTo([18.5204, 73.8567], 13, { duration: 1.2 });
    });

    return () => {
      unsubFlyTo();
      unsubRestore();
    };
  }, [map]);

  return null;
}

export default function LiveMap() {
  const { activeLayers } = useWorkspace();
  
  // Simulated initial load
  const [issues, setIssues] = useState([]);
  
  useEffect(() => {
    if (activeLayers.includes('issues')) {
       fetch('http://localhost:8000/api/v1/issues/spatial')
         .then(res => res.json())
         .then(data => setIssues(data.issues || []))
         .catch(() => {});
    }
  }, [activeLayers]);

  return (
    <MapContainer center={[18.5204, 73.8567]} zoom={13} scrollWheelZoom={true} className="w-full h-full z-0 bg-[#0B111B]">
      <TileLayer
        attribution='&copy; CARTO'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      />
      <MapController />
      
      {activeLayers.includes('issues') && <IssuesLayer issues={issues} />}
      {activeLayers.includes('predictions') && <PredictionLayer />}
      
    </MapContainer>
  );
}
