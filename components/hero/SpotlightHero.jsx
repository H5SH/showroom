"use client"

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function SpotlightHero({ homepage, variant }) {
  const { spotlightCar, heroCTA } = homepage;
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (variant === 'spotlight-360') {
      const interval = setInterval(() => {
        setActiveImage((prev) => (prev === 0 ? 1 : 0));
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [variant]);

  return (
    <section className="relative min-h-screen bg-primary overflow-hidden flex flex-col md:flex-row items-center">
      {/* Background Spotlight Glow */}
      <div className="absolute inset-0 spotlight-glow opacity-60 animate-pulse pointer-events-none" />

      {/* Content Left (35%) */}
      <div className="relative z-10 w-full md:w-[35%] px-6 md:pl-16 py-20 flex flex-col justify-center">
        <div className="w-[60px] h-[2px] bg-accent mb-4" />
        <span className="text-dim font-mono text-[10px] tracking-widest uppercase mb-2">Featured Vehicle</span>
        <h1 className="text-5xl md:text-7xl font-display text-white leading-tight uppercase mb-1">
          {spotlightCar.name}
        </h1>
        <h2 className="text-2xl md:text-3xl font-display text-accent uppercase mb-4">
          {spotlightCar.variant}
        </h2>
        <p className="text-muted text-lg mb-8 max-w-md">
          {spotlightCar.tagline}
        </p>

        <div className="flex flex-col gap-1 mb-8">
          <span className="text-4xl font-display text-accent leading-none">{spotlightCar.price}</span>
          <div className="flex items-center gap-3">
            <span className="inline-block px-3 py-1 border border-white/20 text-[10px] text-white uppercase rounded-sm">
              {spotlightCar.condition}
            </span>
            {variant === 'spotlight-360' && (
              <span className="flex items-center gap-1 text-[10px] text-accent uppercase font-mono">
                <svg className="w-3 h-3 animate-spin-slow" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                360° View Available
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mb-10">
          <Link href={heroCTA.primary.link} className="px-8 py-3 bg-accent text-primary font-display uppercase tracking-wider text-sm hover:bg-accent-light transition-colors rounded-sm">
            {heroCTA.primary.text}
          </Link>
          <Link href={heroCTA.secondary.link} className="px-8 py-3 border border-white/30 text-white font-display uppercase tracking-wider text-sm hover:border-white transition-colors rounded-sm">
            {heroCTA.secondary.text}
          </Link>
        </div>

        {/* Spec Strip */}
        <div className="grid grid-cols-2 md:flex md:items-center gap-6 py-6 border-t border-white/10">
          {spotlightCar.specs.map((spec, index) => (
            <div key={index} className="flex flex-col md:border-r border-white/10 md:pr-6 last:border-0">
              <span className="text-[10px] font-mono text-dim uppercase">{spec.label}</span>
              <span className="text-sm font-mono text-white">{spec.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Car Image Right (65%) */}
      <div className="relative w-full md:w-[65%] h-[50vh] md:h-screen flex items-end md:items-center justify-center p-8">
        <div className="relative w-full h-full max-h-[600px]">
          <Image
            src={variant === 'spotlight-360' && activeImage === 1 ? spotlightCar.sideImage : spotlightCar.image}
            alt={spotlightCar.name}
            fill
            className="object-contain transition-opacity duration-1000"
            priority
          />
          
          {/* Just Arrived Badge */}
          <div className="absolute top-10 right-0 bg-accent text-primary font-display px-6 py-2 uppercase text-sm tracking-widest clip-notch">
            {spotlightCar.badge}
          </div>
        </div>
      </div>
    </section>
  );
}
