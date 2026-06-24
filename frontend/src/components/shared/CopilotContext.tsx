"use client";
import { useState } from 'react';

export default function CopilotContext({ issueId }: { issueId: string }) {
  const [query, setQuery] = useState("");
  const [chat, setChat] = useState<{role: 'user' | 'ai', text: string}[]>([]);
  const [loading, setLoading] = useState(false);

  const askCopilot = async () => {
    if (!query.trim()) return;
    
    setChat(prev => [...prev, { role: 'user', text: query }]);
    setLoading(true);
    
    try {
      const res = await fetch('http://localhost:8000/api/v1/copilot/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ issue_id: issueId, query })
      });
      const data = await res.json();
      
      setChat(prev => [...prev, { 
        role: 'ai', 
        text: data.answer || "Civic Assistant could not process the request."
      }]);
      setLoading(false);
      
    } catch (_e) {
      setChat(prev => [...prev, { role: 'ai', text: 'Civic Assistant is currently offline.' }]);
      setLoading(false);
    }
    
    setQuery("");
  };

  return (
    <div className="flex flex-col h-full bg-[#0B111B] border border-[#374151]">
      <div className="p-3 border-b border-[#374151] bg-[#111827] flex items-center justify-between">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#9CA3AF] flex items-center gap-2">
          <span className="w-2 h-2 bg-[#10B981] rounded-full"></span>
          Operational Assistant
        </h3>
        <span className="text-[10px] text-[#4F6D7A] font-mono">CONTEXT: {issueId || 'ACTIVE_QUEUE'}</span>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {chat.length === 0 && (
          <p className="text-xs text-[#6B7280] italic text-center mt-4">Query the civic timeline, bottlenecks, or SLA status of this context.</p>
        )}
        
        {chat.map((msg, idx) => (
          <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
            <span className="text-[10px] uppercase text-[#4F6D7A] mb-1">{msg.role === 'user' ? 'Officer' : 'Civic AI'}</span>
            <div className={`p-2 text-xs border ${msg.role === 'user' ? 'bg-[#374151] border-[#4B5563] text-[#E5E7EB]' : 'bg-[#111827] border-[#374151] text-[#D1D5DB]'}`}>
              {msg.text}
            </div>
          </div>
        ))}
        {loading && <div className="text-xs text-[#10B981] animate-pulse">Analyzing Civic Registry...</div>}
      </div>
      
      <div className="p-3 border-t border-[#374151] bg-[#111827]">
        <div className="flex gap-2">
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && askCopilot()}
            placeholder="Explain why this issue is critical..."
            className="flex-1 bg-[#1F2937] border border-[#374151] text-xs text-white p-2 focus:outline-none focus:border-[#10B981]"
          />
          <button 
            onClick={askCopilot}
            className="bg-[#10B981] hover:bg-[#059669] text-[#0B111B] font-bold px-3 py-1 text-xs transition-colors"
          >
            SEND
          </button>
        </div>
      </div>
    </div>
  );
}
