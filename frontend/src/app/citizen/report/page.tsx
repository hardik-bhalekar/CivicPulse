"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { Camera, AlertTriangle, ArrowLeft } from "lucide-react";
import Link from "next/link";

// Dynamic import with SSR disabled for Leaflet map
const ReportMap = dynamic(() => import("@/components/maps/ReportMap"), { 
  ssr: false,
  loading: () => <div className="w-full h-full flex items-center justify-center bg-secondary/10">Loading map...</div>
});

export default function ReportIssuePage() {
  const [lat, setLat] = useState<number | null>(null);
  const [lng, setLng] = useState<number | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lat || !lng) {
      alert("Please drop a pin on the map to specify the issue location.");
      return;
    }
    
    try {
      const res = await fetch("http://localhost:8000/api/v1/issues/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          latitude: lat,
          longitude: lng,
          media_url: "https://example.com/demo-evidence.jpg"
        })
      });
      if (res.ok) {
        alert("Issue submitted to the Spatial Agent!");
        router.push("/citizen/dashboard");
      } else {
        alert("Failed to submit issue to Civic Registry.");
      }
    } catch (err) {
      console.error(err);
      alert("Connection Error.");
    }
  };

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden">
      {/* MAP LAYER (The Product) */}
      <div className="flex-1 relative">
        <ReportMap onLocationSelect={(latitude, longitude) => {
          setLat(latitude);
          setLng(longitude);
        }} />
        
        {/* Navigation Overlay */}
        <div className="absolute top-6 left-6 z-[1000]">
          <Link href="/citizen/dashboard" className="bg-surface p-3 shadow-md border border-secondary/20 flex items-center gap-2 hover:bg-secondary/10 transition-colors">
            <ArrowLeft className="w-5 h-5 text-primary" />
            <span className="font-medium text-primary">Back to Dashboard</span>
          </Link>
        </div>
      </div>

      {/* INTELLIGENCE OVERLAY / REPORT PANEL */}
      <div className="w-[400px] h-full bg-surface shadow-xl z-10 flex flex-col border-l border-secondary/20">
        <div className="p-6 border-b border-secondary/20 bg-background/50">
          <div className="flex items-center gap-3 mb-2">
            <AlertTriangle className="w-6 h-6 text-danger" />
            <h2 className="text-xl font-bold text-primary">Report Infrastructure Issue</h2>
          </div>
          <p className="text-sm text-text-secondary">
            Pinpoint the exact location on the map. Our Spatial Agent will automatically classify the ward and zone.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 flex-1 overflow-y-auto flex flex-col gap-6">
          
          {/* Location status */}
          <div className={`p-4 border ${lat && lng ? 'border-success bg-success/5' : 'border-secondary/30 bg-background'} transition-colors`}>
            <h3 className="text-sm font-semibold mb-1 text-primary">Location Intelligence</h3>
            {lat && lng ? (
              <div className="text-xs text-text-secondary font-mono">
                Lat: {lat.toFixed(6)} <br/>
                Lng: {lng.toFixed(6)} <br/>
                <span className="text-success mt-1 inline-block">Location acquired.</span>
              </div>
            ) : (
              <div className="text-xs text-danger font-medium">
                Waiting for map pin drop...
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">Issue Title</label>
            <input 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Severe Pothole on Main St"
              className="w-full p-3 bg-background border border-secondary/30 text-text-primary focus:outline-none focus:border-accent"
              required 
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">Detailed Description</label>
            <textarea 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the hazard..."
              rows={4}
              className="w-full p-3 bg-background border border-secondary/30 text-text-primary focus:outline-none focus:border-accent resize-none"
              required 
            />
          </div>

          {/* Media Upload Area */}
          <div className="border-2 border-dashed border-secondary/30 p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-background/50 transition-colors">
            <Camera className="w-8 h-8 text-secondary mb-3" />
            <span className="text-sm font-medium text-primary">Capture Evidence</span>
            <span className="text-xs text-text-secondary mt-1">Vision Agent will auto-classify severity</span>
          </div>

          <div className="mt-auto pt-6">
            <button 
              type="submit" 
              disabled={!lat || !lng}
              className="w-full bg-primary text-surface py-4 font-medium hover:bg-opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <AlertTriangle className="w-5 h-5" />
              Submit to Routing Agent
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
