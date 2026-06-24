"use client";
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface SpatialIssue {
  id: string;
  latitude: number;
  longitude: number;
  category: string;
  risk_level: string;
  priority_score: number;
  sla_risk: string;
}

// Fix standard Leaflet issues in React
// eslint-disable-next-line @typescript-eslint/no-explicit-any
delete (L.Icon.Default.prototype as any)._getIconUrl;

const createCustomIcon = (color: string) => {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="background-color: ${color}; width: 14px; height: 14px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.8); box-shadow: 0 0 10px ${color};"></div>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7]
  });
};

const iconCritical = createCustomIcon('#A63D40'); // Red
const iconHigh = createCustomIcon('#C08457'); // Amber
const iconMedium = createCustomIcon('#F59E0B'); // Yellow
const iconLow = createCustomIcon('#10B981'); // Green

export default function LiveMap({ issues = [] }: { issues: SpatialIssue[] }) {
  return (
    <MapContainer center={[18.5204, 73.8567]} zoom={13} scrollWheelZoom={true} className="w-full h-full z-0 bg-[#0B111B]">
      <TileLayer
        attribution='&copy; <a href="https://carto.com/">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      />
      <MarkerClusterGroup
        chunkedLoading
        maxClusterRadius={40}
        polygonOptions={{ opacity: 0 }}
      >
        {issues.map((issue) => {
          let icon = iconLow;
          if (issue.risk_level === 'critical' || issue.sla_risk === 'Breached') icon = iconCritical;
          else if (issue.risk_level === 'high' || issue.sla_risk === 'Approaching') icon = iconHigh;
          else if (issue.risk_level === 'medium') icon = iconMedium;

          return (
            <Marker key={issue.id} position={[issue.latitude, issue.longitude]} icon={icon}>
              <Popup>
                <div className="p-1 min-w-[150px]">
                  <h3 className="font-bold text-sm mb-1 text-gray-800">{issue.category}</h3>
                  <p className="text-xs text-gray-600 mb-1">Priority Score: {issue.priority_score}</p>
                  <p className="text-xs font-semibold" style={{ color: issue.sla_risk === 'Breached' ? '#A63D40' : '#10B981' }}>
                    SLA Risk: {issue.sla_risk}
                  </p>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MarkerClusterGroup>
    </MapContainer>
  );
}
