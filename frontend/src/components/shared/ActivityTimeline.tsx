import { useEffect, useState } from 'react';
import { EventBus, WorkspaceEvents } from '../../core/events/EventBus';
import { motion, transitions } from '../../core/motion/motion';

interface Activity {
  id: string;
  text: string;
  time: string;
  dotColor: string;
}

export default function ActivityTimeline() {
  const [activities, setActivities] = useState<Activity[]>([
    { id: '1', text: 'System Online', time: 'Just now', dotColor: 'bg-[#10B981]' }
  ]);

  useEffect(() => {
    const unsub = EventBus.on(WorkspaceEvents.TIMELINE_UPDATED, (payload: any) => {
      const newActivity = {
        id: Math.random().toString(36).substr(2, 9),
        text: payload.text || 'System Update',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        dotColor: payload.dotColor || 'bg-[#3B82F6]'
      };
      setActivities(prev => [newActivity, ...prev].slice(0, 10)); // Keep last 10
    });
    return () => unsub();
  }, []);

  return (
    <div className="w-[300px] bg-[#0D1321]/95 border border-[#374151] backdrop-blur-md font-mono text-[#E5E7EB] flex flex-col pointer-events-auto shadow-xl">
      <div className="px-4 py-2 border-b border-[#374151] bg-[#111827] flex justify-between items-center">
        <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF]">Operational Timeline</h3>
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]"></span>
        </span>
      </div>
      <div className="flex-1 p-4 max-h-[300px] overflow-y-auto" style={{ scrollBehavior: 'smooth' }}>
        <div className="border-l border-[#374151] pl-4 space-y-4 ml-2">
          {activities.map((act, index) => (
            <div 
              key={act.id} 
              className="relative"
              style={{
                animation: index === 0 ? `fade-in ${motion.durations.normal} ${motion.easing.fade}` : 'none'
              }}
            >
              <span className={`absolute -left-[20px] top-1.5 w-2 h-2 rounded-full ${act.dotColor} ring-4 ring-[#0D1321]`}></span>
              <p className="text-xs font-bold text-[#E5E7EB] leading-snug">{act.text}</p>
              <p className="text-[9px] text-[#9CA3AF] uppercase tracking-wider mt-1">{act.time}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
