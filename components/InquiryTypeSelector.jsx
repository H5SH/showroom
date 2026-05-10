import React from 'react';

export default function InquiryTypeSelector({ types, selected, onSelect }) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-6 no-scrollbar">
      {types.map((type, index) => (
        <button
          key={index}
          onClick={() => onSelect(type)}
          className={`flex-shrink-0 w-40 h-40 p-6 flex flex-col items-center justify-center text-center border transition-all duration-300 rounded-sm ${
            selected === type 
              ? 'bg-accent border-accent text-primary' 
              : 'bg-surface-raised border-white/5 text-white/50 hover:border-accent/50 hover:text-white'
          }`}
        >
          <div className={`text-2xl mb-3 ${selected === type ? 'text-primary' : 'text-accent opacity-50'}`}>
            {/* Simple emoji mapping or generic icon */}
            {type.includes('buy') ? '🚗' : type.includes('sell') ? '💰' : type.includes('import') ? '✈️' : type.includes('exchange') ? '🔄' : '💬'}
          </div>
          <span className="text-[10px] font-display uppercase tracking-widest leading-tight">
            {type}
          </span>
        </button>
      ))}
    </div>
  );
}
