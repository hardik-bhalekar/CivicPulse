"use client";
import { useEffect, useState } from 'react';
import PredictionMapWrapper from '@/components/maps/PredictionMapWrapper';

interface Forecast {
  ward: string;
  zone: string;
  latitude: number;
  longitude: number;
  forecast_horizon: number;
  issue_type: string;
  risk_score: number;
  department: string;
  recommended_resources: number;
  workload_projection: number;
  drivers: string[];
}

export default function PredictionCenter() {
  const [horizon, setHorizon] = useState<7 | 30>(7);
  const [forecasts, setForecasts] = useState<Forecast[]>([]);
  const [cityHealth, setCityHealth] = useState<number>(100);
  const [wardHealth, setWardHealth] = useState<Record<string, number>>({});

  useEffect(() => {
    const controller = new AbortController();
    fetch(`http://localhost:8000/api/v1/predictions/forecast?horizon=${horizon}`, { signal: controller.signal })
      .then(res => res.json())
      .then(data => {
        setForecasts(data.forecasts || []);
        setCityHealth(data.city_health || 84);
        setWardHealth(data.ward_health || {});
      })
      .catch(err => {
        if (err.name !== 'AbortError') {
          console.error("Prediction API Error:", err);
        }
      });
    return () => controller.abort();
  }, [horizon]);

  return (
    <div className="h-screen w-full bg-[#0B111B] flex flex-col overflow-hidden font-mono text-[#E5E7EB]">
      {/* Absolute Map Layer (100% viewport) */}
      <div className="absolute inset-0 z-0">
        <PredictionMapWrapper forecasts={forecasts} />
      </div>

      {/* Floating Header */}
      <header className="relative z-10 p-6 pointer-events-none">
        <div className="flex justify-between items-start">
          <div className="bg-[#111827]/90 border border-[#374151] p-4 backdrop-blur-md pointer-events-auto shadow-lg">
            <h1 className="text-2xl font-bold tracking-widest uppercase text-[#9CA3AF] mb-1">Urban Intelligence</h1>
            <p className="text-[#10B981] text-xs font-bold animate-pulse">PREDICTIVE ENGINES ONLINE</p>
          </div>
          
          <div className="flex bg-[#111827]/90 border border-[#374151] backdrop-blur-md pointer-events-auto shadow-lg">
            <button 
              onClick={() => setHorizon(7)}
              className={`px-6 py-3 text-xs font-bold tracking-wider uppercase transition-colors ${horizon === 7 ? 'bg-[#374151] text-white border-b-2 border-[#10B981]' : 'text-[#9CA3AF] hover:text-white hover:bg-[#1F2937]'}`}
            >
              7-Day Operational
            </button>
            <button 
              onClick={() => setHorizon(30)}
              className={`px-6 py-3 text-xs font-bold tracking-wider uppercase transition-colors ${horizon === 30 ? 'bg-[#374151] text-white border-b-2 border-[#C08457]' : 'text-[#9CA3AF] hover:text-white hover:bg-[#1F2937]'}`}
            >
              30-Day Strategic
            </button>
          </div>
        </div>
      </header>

      {/* Geographic Intelligence Health Overlay */}
      <div className="absolute top-28 left-6 z-10 pointer-events-none">
        <div className="w-[280px] bg-[#111827]/90 border border-[#374151] p-4 backdrop-blur-md shadow-2xl pointer-events-auto">
          <h2 className="text-[10px] text-[#9CA3AF] font-bold uppercase tracking-widest mb-2 border-b border-[#374151] pb-1">Pune Infrastructure Network</h2>
          <div className="flex items-end justify-between mb-4">
            <div>
              <span className="text-[10px] text-[#D1D5DB] uppercase block mb-1">City Health Index</span>
              <span className={`text-4xl font-bold tracking-tighter ${cityHealth < 70 ? 'text-[#A63D40]' : cityHealth < 85 ? 'text-[#F59E0B]' : 'text-[#10B981]'}`}>{cityHealth}</span>
            </div>
            <span className={`text-[10px] mb-2 uppercase font-bold ${cityHealth < 80 ? 'text-[#A63D40] animate-pulse' : 'text-[#9CA3AF]'}`}>
              {cityHealth < 80 ? 'Trending Down ↓' : 'Stable -'}
            </span>
          </div>
          
          <div className="space-y-2">
            {Object.entries(wardHealth).map(([ward, health]) => (
              <div key={ward} className="flex justify-between items-center text-xs border-t border-[#374151]/50 pt-2">
                <span className="text-[#E5E7EB] font-bold uppercase">{ward}</span>
                <span className={`font-mono ${health < 50 ? 'text-[#A63D40]' : health < 75 ? 'text-[#C08457]' : 'text-[#10B981]'}`}>{health}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Geography Overlay Panels */}
      <div className="relative z-10 flex-1 p-6 pointer-events-none flex items-end">
        <div className="w-[400px] flex flex-col gap-4 max-h-[80vh] overflow-y-auto pointer-events-auto no-scrollbar pb-6">
          {forecasts.map((forecast, idx) => (
            <div key={idx} className="bg-[#111827]/95 border border-[#374151] backdrop-blur-lg shadow-2xl">
              <div className="p-3 border-b border-[#374151] bg-[#1F2937]/50 flex justify-between items-center">
                <h2 className="text-lg font-bold uppercase text-[#E5E7EB]">{forecast.ward}</h2>
                <span className={`px-2 py-1 text-[10px] font-bold text-white shadow-sm ${forecast.risk_score >= 0.8 ? 'bg-[#A63D40]' : 'bg-[#C08457]'}`}>
                  {(forecast.risk_score * 100).toFixed(0)}% RISK
                </span>
              </div>
              
              <div className="p-4 flex flex-col gap-3">
                <div className="flex justify-between items-end border-b border-[#374151] pb-2">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-[#9CA3AF] uppercase mb-1">Predicted Failure</span>
                    <span className="text-sm font-bold text-[#A63D40] uppercase">{forecast.issue_type}</span>
                  </div>
                  <div className="text-right flex flex-col">
                    <span className="text-[10px] text-[#9CA3AF] uppercase mb-1">Impacted Dept</span>
                    <span className="text-xs font-bold text-[#E5E7EB]">{forecast.department}</span>
                  </div>
                </div>

                <div>
                  <h3 className="text-[10px] text-[#9CA3AF] uppercase mb-2">Primary Drivers</h3>
                  <ul className="text-xs text-[#D1D5DB] space-y-1 pl-3 border-l-2 border-[#4F6D7A]">
                    {forecast.drivers.map((driver: string, i: number) => (
                      <li key={i}>{driver}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-2 bg-[#FEF3C7]/10 border border-[#F59E0B]/50 p-3">
                  <span className="text-[10px] text-[#F59E0B] uppercase block mb-1 font-bold">Resource Recommendation</span>
                  <span className="text-sm text-[#E5E7EB]">Pre-deploy <strong className="text-white">+{forecast.recommended_resources} Crews</strong> to {forecast.zone}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
}
