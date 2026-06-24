import Link from "next/link";
import { Activity, Map as MapIcon, ShieldAlert } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-text-primary flex flex-col items-center justify-center relative overflow-hidden">
      {/* Decorative City Grid Background */}
      <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: 'linear-gradient(var(--color-secondary) 1px, transparent 1px), linear-gradient(90deg, var(--color-secondary) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      
      <main className="z-10 flex flex-col items-center max-w-4xl px-6 text-center">
        <div className="flex items-center space-x-3 mb-6">
          <Activity className="w-10 h-10 text-accent" />
          <h1 className="text-4xl font-bold tracking-tight">CivicPulse</h1>
        </div>
        
        <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-8 leading-tight">
          The Living City <br />
          <span className="text-secondary font-medium text-3xl md:text-5xl">Operating System</span>
        </h2>
        
        <p className="text-xl md:text-2xl text-text-secondary mb-12 max-w-2xl font-light">
          A civic intelligence platform that visualizes, predicts, and coordinates the health of your city&apos;s infrastructure.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
          <Link href="/register" className="bg-primary text-surface px-8 py-4 text-lg font-medium hover:bg-opacity-90 transition-all flex items-center justify-center gap-2">
            <MapIcon className="w-5 h-5" />
            Enter the City
          </Link>
          <Link href="/login" className="bg-surface text-primary border border-secondary/30 px-8 py-4 text-lg font-medium hover:bg-background transition-all flex items-center justify-center gap-2">
            <ShieldAlert className="w-5 h-5" />
            Officer Portal
          </Link>
        </div>
      </main>
    </div>
  );
}
