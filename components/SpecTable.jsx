import React from 'react';

export default function SpecTable({ specs, title }) {
  return (
    <div className="w-full">
      {title && (
        <h4 className="text-accent font-display uppercase tracking-widest text-sm mb-6 border-b border-accent/20 pb-2">
          {title}
        </h4>
      )}
      <div className="space-y-0">
        {specs.map((spec, index) => (
          <div 
            key={index} 
            className="flex justify-between items-end py-3 border-b border-white/5 hover:bg-white/5 transition-colors px-2 group"
          >
            <span className="text-dim font-mono text-xs uppercase group-hover:text-muted transition-colors">
              {spec.label}
            </span>
            <span className="text-white font-mono text-sm font-medium">
              {spec.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
