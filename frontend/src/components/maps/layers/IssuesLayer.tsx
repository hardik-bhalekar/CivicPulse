import { Marker, Popup } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import L from 'leaflet';
import { InteractionManager } from '../../../core/managers/InteractionManager';

const createCustomIcon = (color: string) => {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="background-color: ${color}; width: 14px; height: 14px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.8); box-shadow: 0 0 10px ${color}; transition: all 0.3s ease;"></div>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7]
  });
};

const iconCritical = createCustomIcon('#A63D40');
const iconHigh = createCustomIcon('#C08457');
const iconMedium = createCustomIcon('#F59E0B');
const iconLow = createCustomIcon('#10B981');

export default function IssuesLayer({ issues = [] }: { issues: any[] }) {
  return (
    <MarkerClusterGroup chunkedLoading maxClusterRadius={40} polygonOptions={{ opacity: 0 }}>
      {issues.map((issue) => {
        let icon = iconLow;
        if (issue.risk_level === 'critical' || issue.sla_risk === 'Breached') icon = iconCritical;
        else if (issue.risk_level === 'high' || issue.sla_risk === 'Approaching') icon = iconHigh;
        else if (issue.risk_level === 'medium') icon = iconMedium;

        return (
          <Marker 
            key={issue.id} 
            position={[issue.latitude, issue.longitude]} 
            icon={icon}
            eventHandlers={{
              click: () => {
                 InteractionManager.focusEntity('issue', issue.id, issue);
              }
            }}
          />
        );
      })}
    </MarkerClusterGroup>
  );
}
