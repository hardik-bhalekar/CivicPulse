export default function CommunityReview() {
  return (
    <div className="min-h-screen bg-[#F3F4F6] text-[#111827]">
      <header className="bg-white border-b border-[#E5E7EB] p-6 shadow-sm">
        <div>
          <h1 className="text-2xl font-serif font-bold text-[#1F2937]">Civic Registry: Community Review</h1>
          <p className="text-[#6B7280] text-sm font-sans mt-1">Peer verification of infrastructural anomalies.</p>
        </div>
      </header>
      
      <main className="max-w-4xl mx-auto p-6 mt-4">
        
        {/* Issue Card */}
        <div className="bg-white border border-[#D1D5DB] shadow-sm mb-6">
          <div className="p-5 border-b border-[#E5E7EB] bg-[#F9FAFB] flex justify-between items-center">
            <div>
              <h2 className="text-lg font-bold font-serif text-[#1F2937]">Water/Sanitation Breach [Ward 14]</h2>
              <p className="text-xs text-[#6B7280] font-mono mt-1">REPORTED: Oct 12, 10:42 AM | ID: B7X9C1</p>
            </div>
            <div className="bg-[#FEF3C7] text-[#92400E] px-3 py-1 text-xs font-bold border border-[#F59E0B]">
              PENDING VERIFICATION
            </div>
          </div>
          
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Evidence & AI Assessment */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#4B5563] mb-3 border-b pb-1">Primary Evidence</h3>
              <div className="bg-[#E5E7EB] h-48 w-full flex items-center justify-center text-[#9CA3AF] mb-4">
                [Citizen Captured Image]
              </div>
              
              <div className="bg-[#F3F4F6] border border-[#D1D5DB] p-4 text-sm font-sans">
                <h4 className="font-bold flex items-center gap-2 mb-2 text-[#374151]">
                  <span className="w-2 h-2 bg-[#10B981] rounded-full"></span>
                  AI Assessment
                </h4>
                <p className="mb-1"><strong>Category:</strong> Water Leakage</p>
                <p className="mb-1"><strong>Confidence:</strong> 0.94</p>
                <p className="text-[#4B5563] mt-2">
                  <span className="font-semibold text-[#374151]">Reasoning:</span> Active water leakage detected under pressure. Pooling water indicates potential sinkhole formation.
                </p>
              </div>
            </div>
            
            {/* Community Verification Panel */}
            <div className="flex flex-col">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#4B5563] mb-3 border-b pb-1">Civic Accountability</h3>
              
              <div className="flex-1">
                <div className="mb-4">
                  <div className="flex justify-between items-end mb-1">
                    <span className="text-sm font-bold text-[#374151]">Verification Progress</span>
                    <span className="text-xs font-mono">1.5 / 1.0</span>
                  </div>
                  <div className="w-full bg-[#E5E7EB] h-2">
                    <div className="bg-[#10B981] h-2 w-full"></div>
                  </div>
                  <p className="text-xs text-[#6B7280] mt-2">Dynamic threshold met based on high AI confidence.</p>
                </div>
                
                <div className="mb-6">
                  <h4 className="text-xs font-bold text-[#4B5563] mb-2 uppercase">Trust Contributors</h4>
                  <ul className="text-sm border-l-2 border-[#D1D5DB] pl-3 space-y-2">
                    <li className="text-[#374151]"><span className="text-[#4B5563] mr-2">10:45 AM</span> <strong>Trusted Reporter</strong> verified issue (+1.5)</li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-auto pt-4 border-t border-[#E5E7EB]">
                <p className="text-xs text-[#6B7280] mb-3 italic">As a Civic Champion, your vote carries a weight of 3.0 points.</p>
                <div className="flex gap-3">
                  <button className="flex-1 bg-[#10B981] hover:bg-[#059669] text-white py-2 px-4 font-bold transition-colors">
                    Verify Issue
                  </button>
                  <button className="flex-1 bg-white border border-[#D1D5DB] hover:bg-[#F3F4F6] text-[#374151] py-2 px-4 font-bold transition-colors">
                    Flag as False
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
        
      </main>
    </div>
  );
}
