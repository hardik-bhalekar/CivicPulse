"use client";
import { useEffect, useState } from 'react';
import LiveMapWrapper from '@/components/maps/LiveMapWrapper';
import CopilotContext from '@/components/shared/CopilotContext';

interface SpatialIssue {
  id: string;
  latitude: number;
  longitude: number;
  category: string;
  risk_level: string;
  priority_score: number;
  sla_risk: string;
  department_id: string | null;
  routing_reason: string;
}

interface DeptWorkload {
  department_name: string;
  open_issues: number;
  workload_score: number;
}

export default function OfficerDashboard() {
  const [issues, setIssues] = useState<SpatialIssue[]>([]);
  const [workloads, setWorkloads] = useState<DeptWorkload[]>([]);

  useEffect(() => {
    fetch('http://localhost:8000/api/v1/issues/spatial')
      .then(res => res.json())
      .then(data => setIssues(data.issues || []))
      .catch(console.error);
      
    fetch('http://localhost:8000/api/v1/departments/workload')
      .then(res => res.json())
      .then(data => setWorkloads(data.workloads || []))
      .catch(console.error);
  }, []);

  return (
    <div className="min-h-screen bg-[#0B111B] text-[#E5E7EB] flex flex-col font-mono overflow-hidden">
      <header className="border-b border-[#374151] p-4 flex justify-between items-center bg-[#111827]">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold tracking-widest uppercase text-[#9CA3AF]">CivicPulse // Operations Command</h1>
          <span className="px-2 py-1 bg-[#A63D40]/20 text-[#A63D40] text-xs border border-[#A63D40] font-bold">LIVE: CRITICAL STRESS DETECTED</span>
        </div>
      </header>
      
      <main className="flex-1 flex h-[calc(100vh-65px)]">
        {/* Map Area - 70% */}
        <div className="w-[70%] h-full relative">
          <LiveMapWrapper issues={issues} />
          
          {/* Spatial Department Overlay (Floating on map) */}
          <div className="absolute top-4 right-4 z-[400] bg-[#111827]/90 border border-[#374151] p-3 backdrop-blur-sm pointer-events-none shadow-lg">
            <h3 className="text-xs uppercase text-[#9CA3AF] mb-2 font-bold border-b border-[#374151] pb-1">Department Stress Load</h3>
            <div className="flex flex-col gap-2 text-xs">
              {workloads.map((dept, i) => (
                <div key={i} className="flex justify-between gap-6 items-center">
                  <span className="text-[#E5E7EB] font-bold">{dept.department_name}</span>
                  <div className="text-right">
                    <span className="text-[#C08457] font-bold block">{dept.open_issues} OPEN</span>
                    <span className="text-[#9CA3AF] text-[10px]">WL Score: {dept.workload_score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Priority Queue Area - 30% */}
        <div className="w-[30%] bg-[#111827] border-l border-[#374151] flex flex-col h-full">
          <div className="flex-1 overflow-hidden flex flex-col border-b border-[#374151]">
            <div className="p-3 border-b border-[#374151] bg-[#1F2937]">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#D1D5DB] flex items-center gap-2">
                <span className="w-2 h-2 bg-[#A63D40] rounded-full animate-pulse"></span>
                Strategic Priority Queue
              </h2>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
              {[...issues].sort((a, b) => b.priority_score - a.priority_score).map((issue) => (
                <div key={issue.id} className="border border-[#4F6D7A]/50 bg-[#4F6D7A]/10 p-3 relative hover:border-[#10B981] cursor-pointer transition-colors">
                  {issue.sla_risk === 'Breached' && (
                    <div className="absolute top-0 right-0 bg-[#A63D40] text-white text-[10px] px-2 py-0.5 font-bold uppercase shadow-sm">
                      SLA Breached
                    </div>
                  )}
                  {issue.sla_risk === 'Approaching' && (
                    <div className="absolute top-0 right-0 bg-[#C08457] text-white text-[10px] px-2 py-0.5 font-bold uppercase shadow-sm">
                      SLA Risk
                    </div>
                  )}
                  
                  <div className="flex justify-between items-start mb-2 mt-2">
                    <span className="text-xs font-bold text-[#E5E7EB] uppercase">{issue.category}</span>
                    <span className="text-xs text-[#9CA3AF]">Score: <span className="font-bold text-white">{issue.priority_score}</span></span>
                  </div>
                  
                  <div className="text-[10px] text-[#9CA3AF] mb-3 bg-[#0B111B] p-2 border border-[#374151]">
                    <strong className="text-[#D1D5DB] block mb-1">Routing Reason:</strong>
                    {issue.routing_reason}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="h-[35%] bg-[#0B111B]">
            <CopilotContext issueId="STRATEGIC_QUEUE_VIEW" />
          </div>
        </div>
      </main>
    </div>
  );
}
