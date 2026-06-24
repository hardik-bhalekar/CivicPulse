export default function CitizenDashboard() {
  return (
    <div className="min-h-screen bg-background p-6">
      <header className="mb-8 border-b border-secondary/20 pb-4">
        <h1 className="text-2xl font-semibold text-primary">Citizen Dashboard</h1>
        <p className="text-text-secondary">Welcome back. View your neighborhood&apos;s health.</p>
      </header>
      
      <main className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-surface border border-secondary/20 h-96 flex items-center justify-center text-text-secondary">
          Map Placeholder (60% width)
        </div>
        <div className="flex flex-col gap-6">
          <div className="bg-surface border border-secondary/20 p-4 h-48 flex items-center justify-center text-text-secondary">
            Trust Score Profile
          </div>
          <div className="bg-surface border border-secondary/20 p-4 flex-1 flex items-center justify-center text-text-secondary">
            Recent Activity Feed
          </div>
        </div>
      </main>
    </div>
  );
}
