import React from 'react';

export default function DashboardHoursCard({ hours }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {hours.map((item, index) => (
        <div 
          key={index} 
          className="relative bg-bg-card border border-white/5 p-6 overflow-hidden group hover:border-accent/30 transition-all"
        >
          {/* Gauge Decoration */}
          <div className="absolute -top-12 -right-12 w-32 h-32 border-8 border-white/5 rounded-full group-hover:border-accent/10 transition-colors" />
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-mono text-dim uppercase tracking-[0.3em]">{item.day}</span>
              <div className={`w-2 h-2 rounded-full ${item.isOpen ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
            </div>
            
            <div className="flex flex-col">
              <span className="text-2xl font-mono text-white leading-none mb-1">{item.hours.split(' – ')[0]}</span>
              <span className="text-accent font-mono text-xs uppercase opacity-40">Till</span>
              <span className="text-2xl font-mono text-white leading-none">{item.hours.split(' – ')[1] || 'Appointment'}</span>
            </div>
            
            <div className="mt-6 h-1 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-accent w-3/4 rounded-full" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
