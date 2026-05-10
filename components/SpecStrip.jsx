import React from 'react';

export default function SpecStrip({ specs }) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {specs.map((spec, index) => (
        <div key={index} className="flex items-center gap-2">
          {index > 0 && <div className="hidden md:block w-[1px] h-3 bg-white/10" />}
          <div className="flex flex-col">
            <span className="text-[9px] font-mono text-dim uppercase leading-none mb-1">
              {spec.label}
            </span>
            <span className="text-[11px] font-mono text-white leading-none">
              {spec.value}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
