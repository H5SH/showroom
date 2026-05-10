import React from 'react';
import Image from 'next/image';

export default function ReviewCard({ review }) {
  const {
    name,
    location,
    carPurchased,
    purchaseType,
    financeUsed,
    date,
    rating,
    text,
    avatar,
    verified
  } = review;

  return (
    <div className="bg-bg-card border border-white/5 p-8 relative overflow-hidden group hover:border-accent/30 transition-all duration-500">
      {/* Verified Stamp */}
      {verified && (
        <div className="absolute -top-1 -right-1 w-16 h-16 pointer-events-none opacity-20 group-hover:opacity-100 transition-opacity">
          <div className="absolute inset-0 bg-accent rotate-45 translate-x-8 -translate-y-8" />
          <svg className="absolute top-2 right-2 w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </div>
      )}

      {/* Header: Person & Location */}
      <div className="flex items-center gap-4 mb-6">
        <div className="relative w-12 h-12 rounded-full overflow-hidden border border-accent/20">
          <Image src={avatar} alt={name} fill className="object-cover" />
        </div>
        <div>
          <h4 className="text-white font-display uppercase tracking-widest text-sm leading-tight">{name}</h4>
          <span className="text-dim font-mono text-[9px] uppercase tracking-wider">{location}</span>
        </div>
      </div>

      {/* The Car Purchased - Most Important */}
      <div className="mb-6">
        <span className="text-dim font-mono text-[9px] uppercase tracking-widest block mb-1">Purchased</span>
        <h3 className="text-xl font-display text-accent uppercase leading-tight group-hover:text-glow transition-all">
          {carPurchased}
        </h3>
      </div>

      {/* Purchase Details Chips */}
      <div className="flex flex-wrap gap-2 mb-6">
        <span className="px-2 py-0.5 bg-white/5 border border-white/10 text-white/70 text-[9px] font-mono uppercase tracking-widest rounded-sm">
          {purchaseType}
        </span>
        {financeUsed && (
          <span className="px-2 py-0.5 bg-accent/10 border border-accent/20 text-accent text-[9px] font-mono uppercase tracking-widest rounded-sm">
            Financed
          </span>
        )}
      </div>

      {/* Rating & Date */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <span key={i} className={`text-xs ${i < rating ? 'text-accent' : 'text-dim'}`}>★</span>
          ))}
        </div>
        <span className="text-dim font-mono text-[9px] uppercase tracking-widest">{date}</span>
      </div>

      {/* Review Text */}
      <p className="text-muted text-sm leading-relaxed italic">
        "{text}"
      </p>
    </div>
  );
}
