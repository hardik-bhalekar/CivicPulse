import { Circle, Tooltip } from 'react-leaflet';

const MOCK_PREDICTIONS = [
  { zone: "Shivajinagar North", latitude: 18.5304, longitude: 73.8477, risk_score: 0.85, type: 'Water' },
  { zone: "Kothrud", latitude: 18.5074, longitude: 73.8197, risk_score: 0.65, type: 'Road' },
];

export default function PredictionLayer() {
  return (
    <>
      {MOCK_PREDICTIONS.map((pred, idx) => {
        const radius = pred.risk_score * 1500;
        let color = '#10B981';
        if (pred.risk_score >= 0.8) color = '#A63D40';
        else if (pred.risk_score >= 0.6) color = '#C08457';

        return (
          <Circle 
            key={`pred-${idx}`}
            center={[pred.latitude, pred.longitude]} 
            pathOptions={{ color, fillColor: color, fillOpacity: 0.3, weight: 2 }} 
            radius={radius}
            className="animate-pulse" // Simple CSS pulse for visual feedback
          >
            <Tooltip direction="center" permanent className="bg-transparent border-0 text-white font-bold drop-shadow-md shadow-none opacity-80 text-[10px] uppercase">
              {pred.zone} Risk
            </Tooltip>
          </Circle>
        );
      })}
    </>
  );
}
