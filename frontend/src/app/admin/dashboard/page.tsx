export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-[#0B111B] text-[#E5E7EB] p-6 dark">
      <header className="mb-6 flex items-center justify-between border-b border-[#374151] pb-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Prediction Center</h1>
          <p className="text-[#9CA3AF] text-sm">Strategic City Intelligence</p>
        </div>
        <div className="text-[#C08457] font-mono text-sm">System Health: Optimal</div>
      </header>
      
      <main className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-120px)]">
        <div className="lg:col-span-3 bg-[#111827] border border-[#374151] rounded-sm flex items-center justify-center text-[#9CA3AF] relative overflow-hidden">
          {/* Mock City Simulation */}
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#4F6D7A 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
          <div className="z-10 text-center">
            <h2 className="text-xl font-medium mb-2">SimCity Overlay (Palantir Style)</h2>
            <p className="text-sm">Future pothole zones, flood probability, infrastructure stress.</p>
          </div>
        </div>
        
        <div className="flex flex-col gap-4 overflow-y-auto">
          <div className="bg-[#111827] border border-[#374151] p-4 h-64 flex flex-col">
            <h3 className="text-sm font-semibold mb-2 text-[#4F6D7A]">Risk Overlays</h3>
            <div className="flex-1 flex flex-col gap-2 text-sm">
              <div className="flex justify-between"><span>Flood Risk</span><span className="text-[#A63D40]">High</span></div>
              <div className="flex justify-between"><span>Power Grid</span><span className="text-[#C08457]">Medium</span></div>
              <div className="flex justify-between"><span>Road Quality</span><span className="text-[#3A5A40]">Stable</span></div>
            </div>
          </div>
          <div className="bg-[#111827] border border-[#374151] p-4 flex-1 flex flex-col">
            <h3 className="text-sm font-semibold mb-2">Resource Recommendations</h3>
            <div className="flex-1 flex items-center justify-center text-[#9CA3AF] text-sm">Shift 20% of Road Dept to Ward 14</div>
          </div>
        </div>
      </main>
    </div>
  );
}
