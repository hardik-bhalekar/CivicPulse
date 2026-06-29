"use client";

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, Circle, useMap } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet.heat';

import { 
  seedIssues, 
  wardBoundaries, 
  roadNetwork, 
  waterNetwork, 
  electricalGrid, 
  wasteNetwork,
  activeResolutions,
  predictionZones
} from './data/seedData';

// Fix standard Leaflet issues in React
delete (L.Icon.Default.prototype as any)._getIconUrl;

const createPulseIcon = (severity: string) => {
  return L.divIcon({
    className: `marker-${severity}`,
    iconSize: severity === 'critical' ? [14, 14] : severity === 'high' ? [12, 12] : [10, 10],
    iconAnchor: severity === 'critical' ? [7, 7] : severity === 'high' ? [6, 6] : [5, 5]
  });
};

const createResolveIcon = () => {
  return L.divIcon({
    className: 'marker-resolve-ripple',
    iconSize: [40, 40],
    iconAnchor: [20, 20]
  });
};

const iconCritical = createPulseIcon('critical');
const iconHigh = createPulseIcon('high');
const iconMedium = createPulseIcon('medium');
const iconLow = createPulseIcon('low');
const iconResolve = createResolveIcon();

function HeatmapLayer({ data, visible }: { data: any[], visible: boolean }) {
  const map = useMap();
  
  useEffect(() => {
    if (!visible || !data.length) return;
    
    // @ts-ignore
    const heatLayer = L.heatLayer(
      data.map(d => [d.latitude, d.longitude, d.priority_score || 0.5]),
      { radius: 25, blur: 15, maxZoom: 14, gradient: { 0.4: '#3B82F6', 0.6: '#F59E0B', 0.8: '#EF4444' } }
    ).addTo(map);
    
    return () => {
      map.removeLayer(heatLayer);
    };
  }, [map, visible, data]);

  return null;
}

interface MapProps {
  timeRange: string;
  activeLayers: Record<string, boolean>;
}

export default function CityIntelligenceMap({ timeRange, activeLayers }: MapProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // Filter issues based on timeRange
  const now = new Date();
  const filteredIssues = seedIssues.filter(issue => {
    const ageDays = (now.getTime() - new Date(issue.reportedAt).getTime()) / (1000 * 60 * 60 * 24);
    if (timeRange === '24h') return ageDays <= 1;
    if (timeRange === '7d') return ageDays <= 7;
    return true; // 30d or prediction ranges show all current issues + predictions
  });

  const isPrediction = timeRange.startsWith('pred-');

  return (
    <MapContainer 
      center={[18.5204, 73.8567]} 
      zoom={12} 
      zoomControl={false}
      scrollWheelZoom={true} 
      className="w-full h-full z-0 bg-[#0A0F1A]"
    >
      <TileLayer
        attribution='&copy; <a href="https://carto.com/">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      />

      {/* Ward Boundaries */}
      {activeLayers.wards && wardBoundaries.map((ward, idx) => (
        <Circle
          key={`ward-${idx}`}
          center={ward.center}
          radius={ward.radius}
          pathOptions={{ 
            color: '#4B5563', 
            weight: 1, 
            fillColor: '#1F2937', 
            fillOpacity: 0.1 
          }}
        />
      ))}

      {/* Infrastructure Networks */}
      {activeLayers.road && roadNetwork.map((path, idx) => (
        <Polyline key={`road-${idx}`} positions={path} pathOptions={{ color: '#6B7280', weight: 1, opacity: 0.5 }} />
      ))}
      {activeLayers.water && waterNetwork.map((path, idx) => (
        <Polyline key={`water-${idx}`} positions={path} pathOptions={{ color: '#3B82F6', weight: 2, opacity: 0.7 }} />
      ))}
      {activeLayers.electrical && electricalGrid.map((path, idx) => (
        <Polyline key={`elec-${idx}`} positions={path} pathOptions={{ color: '#F59E0B', weight: 1.5, opacity: 0.6 }} />
      ))}
      {activeLayers.waste && wasteNetwork.map((path, idx) => (
        <Polyline key={`waste-${idx}`} positions={path} pathOptions={{ color: '#10B981', weight: 1.5, opacity: 0.5, dashArray: '4' }} />
      ))}

      {/* Prediction Zones */}
      {isPrediction && predictionZones.map((zone, idx) => (
        <Circle
          key={`pred-${idx}`}
          center={[zone.latitude, zone.longitude]}
          radius={zone.radius}
          pathOptions={{ 
            color: '#EF4444', 
            weight: 1, 
            fillColor: '#EF4444', 
            fillOpacity: 0.2 + (zone.probability * 0.3) 
          }}
        >
          <Popup>
            <div className="font-mono text-xs">
              <div className="text-[#EF4444] font-bold mb-1">PREDICTED RISK</div>
              <div>Type: {zone.riskType}</div>
              <div>Probability: {(zone.probability * 100).toFixed(0)}%</div>
            </div>
          </Popup>
        </Circle>
      ))}

      {/* Heatmap Layer */}
      <HeatmapLayer data={filteredIssues} visible={activeLayers.heatmap} />

      {/* Resolved Ripples (only in past 24h view to keep it clean) */}
      {!isPrediction && timeRange === '24h' && activeResolutions.map(res => (
        <Marker key={res.id} position={[res.latitude, res.longitude]} icon={iconResolve} />
      ))}

      {/* Issue Markers */}
      {!activeLayers.heatmap && (
        <MarkerClusterGroup
          chunkedLoading
          maxClusterRadius={40}
          polygonOptions={{ opacity: 0 }}
          showCoverageOnHover={false}
        >
          {filteredIssues.map((issue) => {
            let icon = iconLow;
            if (issue.risk_level === 'critical' || issue.sla_risk === 'Breached') icon = iconCritical;
            else if (issue.risk_level === 'high' || issue.sla_risk === 'Approaching') icon = iconHigh;
            else if (issue.risk_level === 'medium') icon = iconMedium;

            return (
              <Marker key={issue.id} position={[issue.latitude, issue.longitude]} icon={icon}>
                <Popup>
                  <div className="min-w-[180px] font-mono text-xs">
                    <h3 className="font-bold text-[#E5E7EB] mb-2">{issue.category.toUpperCase()}</h3>
                    <div className="space-y-1 text-[#9CA3AF]">
                      <div>Risk: <span className={issue.risk_level === 'critical' ? 'text-[#EF4444]' : 'text-[#F59E0B]'}>{issue.risk_level.toUpperCase()}</span></div>
                      <div>SLA: <span className={issue.sla_risk === 'Breached' ? 'text-[#EF4444]' : 'text-[#10B981]'}>{issue.sla_risk.toUpperCase()}</span></div>
                      <div>Ward: {issue.ward}</div>
                    </div>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MarkerClusterGroup>
      )}
    </MapContainer>
  );
}
