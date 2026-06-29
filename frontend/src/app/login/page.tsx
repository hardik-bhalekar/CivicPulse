"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import dynamic from "next/dynamic";
import { Activity, ArrowRight, ShieldCheck, Cloud, MapPin } from "lucide-react";

// Dynamically import map for background
const LiveMapWrapper = dynamic(() => import("@/components/maps/LiveMapWrapper"), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-[#0B111B] flex items-center justify-center text-[#9CA3AF] text-xs uppercase tracking-widest font-mono">Initializing Geospatial Feed...</div>,
});

// Mock background issues for the login map
const backgroundIssues = [
  { id: "L1", latitude: 18.5304, longitude: 73.8477, category: "Critical", risk_level: "high", priority_score: 90, sla_risk: "Approaching" },
  { id: "L2", latitude: 18.5224, longitude: 73.8517, category: "Warning", risk_level: "medium", priority_score: 60, sla_risk: "On Track" },
];

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    // Route based on role
    if (email.includes("officer")) router.push("/officer/dashboard");
    else if (email.includes("admin")) router.push("/admin/dashboard");
    else router.push("/citizen/dashboard");
  };

  return (
    <div className="relative min-h-screen w-full bg-[#0B111B] text-[#E5E7EB] font-mono overflow-hidden flex items-center justify-center">
      
      {/* Map Background */}
      <div className="absolute inset-0 z-0 opacity-40 mix-blend-screen pointer-events-none">
        <LiveMapWrapper />
      </div>
      
      {/* Top Bar (Contextual info) */}
      <div className="absolute top-0 left-0 right-0 z-10 flex justify-between p-6 bg-gradient-to-b from-[#0B111B] to-transparent pointer-events-none">
        <div className="flex items-center gap-3">
          <Activity className="text-[#10B981] animate-pulse h-5 w-5" />
          <h1 className="text-xl font-bold uppercase tracking-widest text-[#E5E7EB]">CivicPulse</h1>
        </div>
        
        <div className="flex gap-6 text-xs uppercase tracking-widest font-bold text-[#9CA3AF]">
          <span className="flex items-center gap-2"><Cloud className="w-3 h-3 text-[#3B82F6]"/> 24°C Clear</span>
          <span className="flex items-center gap-2"><ShieldCheck className="w-3 h-3 text-[#10B981]"/> System Nominal</span>
          <span className="flex items-center gap-2"><MapPin className="w-3 h-3 text-[#F59E0B]"/> 3 Active Zones</span>
        </div>
      </div>

      {/* Floating Auth Panel */}
      <div className="relative z-10 w-full max-w-[400px] bg-[#0D1321]/80 backdrop-blur-md border border-[#374151] shadow-2xl p-8">
        
        <div className="mb-8 border-b border-[#374151] pb-4">
          <h2 className="text-sm font-bold uppercase tracking-widest text-[#9CA3AF] mb-1">Terminal Access</h2>
          <p className="text-[10px] text-[#6B7280] uppercase tracking-wider">Awaiting credentials for system entry</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-1">
            <label className="block text-[10px] uppercase font-bold tracking-widest text-[#9CA3AF]">Identifier</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#111827]/80 border border-[#374151] px-4 py-3 text-sm text-[#E5E7EB] focus:outline-none focus:border-[#10B981] transition-colors"
              placeholder="operator@civicpulse.gov"
              required 
            />
          </div>
          <div className="space-y-1">
            <label className="block text-[10px] uppercase font-bold tracking-widest text-[#9CA3AF]">Security Key</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#111827]/80 border border-[#374151] px-4 py-3 text-sm text-[#E5E7EB] focus:outline-none focus:border-[#10B981] transition-colors"
              placeholder="••••••••"
              required 
            />
          </div>
          
          <button 
            type="submit" 
            className="w-full bg-[#1F2937] hover:bg-[#374151] border border-[#4B5563] text-white py-3 px-4 font-bold uppercase tracking-widest text-xs flex justify-between items-center transition-all group mt-2"
          >
            <span>Authenticate</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-8 text-center border-t border-[#374151] pt-4">
          <p className="text-[10px] text-[#6B7280] uppercase tracking-wider">
            Unregistered? <Link href="/register" className="text-[#10B981] hover:text-[#34D399] transition-colors ml-1 border-b border-transparent hover:border-[#34D399]">Request clearance</Link>
          </p>
        </div>
      </div>
      
    </div>
  );
}
