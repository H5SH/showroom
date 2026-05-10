import React from 'react';

export default function BadgeChip({ text, variant = 'surface', size = 'md' }) {
  const variants = {
    accent: 'bg-accent text-primary border-accent',
    surface: 'bg-surface text-white border-white/10',
    outline: 'bg-transparent text-white border-white/20',
    dim: 'bg-primary-light text-dim border-white/5'
  };

  const sizes = {
    sm: 'text-[9px] px-2 py-0.5',
    md: 'text-[10px] px-3 py-1',
    lg: 'text-[12px] px-4 py-2'
  };

  return (
    <span className={`inline-block font-display uppercase tracking-widest border rounded-sm ${variants[variant]} ${sizes[size]}`}>
      {text}
    </span>
  );
}
