"use client";
import { MapContainer, TileLayer, Circle, Popup, Tooltip } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

interface Forecast {
  ward: string;
  zone: string;
  latitude: number;
  longitude: number;
  issue_type: string;
  risk_score: number;
  department: string;
  recommended_resources: number;
  workload_projection: number;
  drivers: string[];
}

export default function PredictionMap({ forecasts = [] }: { forecasts: Forecast[] }) {
  return (
    <MapContainer center={[18.5204, 73.8567]} zoom={12} scrollWheelZoom={true} className="w-full h-full z-0 bg-[#0B111B]">
      <TileLayer
        attribution='&copy; <a href="https://carto.com/">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      />
      {forecasts.map((forecast, idx) => {
        const radius = forecast.risk_score * 1500;
        let color = '#10B981'; // Green
        if (forecast.risk_score >= 0.8) color = '#A63D40'; // Red
        else if (forecast.risk_score >= 0.6) color = '#C08457'; // Amber
        
        return (
          <Circle 
            key={idx} 
            center={[forecast.latitude, forecast.longitude]} 
            pathOptions={{ color, fillColor: color, fillOpacity: 0.3, weight: 2 }} 
            radius={radius}
          >
            <Tooltip direction="center" permanent className="bg-transparent border-0 text-white font-bold drop-shadow-md shadow-none opacity-80 text-[10px] uppercase">
              {forecast.zone}
            </Tooltip>
            <Popup>
              <div className="p-1 min-w-[200px] font-sans">
                <h3 className="font-bold text-sm text-[#1F2937] uppercase mb-1">{forecast.issue_type} Risk</h3>
                <p className="text-xs text-[#4B5563] font-bold mb-2">Affected: {forecast.department}</p>
                <div className="bg-[#FEF3C7] border border-[#F59E0B] p-2 mb-2 rounded text-xs text-[#92400E]">
                  <strong>Recommendation:</strong> +{forecast.recommended_resources} Deployments
                </div>
                <div className="text-[10px] text-[#6B7280]">
                  <strong>Risk Score:</strong> {(forecast.risk_score * 100).toFixed(0)}%
                  <br />
                  <strong>Projected Workload:</strong> {forecast.workload_projection}
                </div>
              </div>
            </Popup>
          </Circle>
        );
      })}
    </MapContainer>
  );
}
