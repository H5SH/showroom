"use client"

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function CinematicHero({ homepage, showroom, variant }) {
  const { spotlightCar, heroCTA } = homepage;
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (variant === 'cinematic-launch') {
      const timers = [
        setTimeout(() => setStage(1), 500),   // Accent line
        setTimeout(() => setStage(2), 1000),  // Car name
        setTimeout(() => setStage(3), 1800),  // Variant + Price
        setTimeout(() => setStage(4), 2300),  // Background car
        setTimeout(() => setStage(5), 2800),  // CTAs
        setTimeout(() => setStage(6), 3200),  // Spec strip
      ];
      return () => timers.forEach(clearTimeout);
    } else {
      setStage(6); // Show everything immediately for tunnel
    }
  }, [variant]);

  if (variant === 'cinematic-tunnel') {
    return (
      <section className="relative h-screen bg-black overflow-hidden flex items-center justify-center">
        {/* Background Zooming Car */}
        <div className="absolute inset-0 animate-zoom-infinite">
          <Image
            src={spotlightCar.image}
            alt={spotlightCar.name}
            fill
            className="object-cover"
          />
          {/* Tunnel Vignette */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,black_80%)]" />
        </div>

        {/* Floating Content Bar */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl z-20">
          <div className="bg-primary/40 backdrop-blur-xl border border-white/10 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 rounded-sm">
            <div className="text-center md:text-left">
              <h1 className="text-3xl md:text-5xl font-display text-white uppercase mb-1">{spotlightCar.name}</h1>
              <span className="text-accent font-display text-lg uppercase">{spotlightCar.variant}</span>
            </div>
            
            <div className="text-center">
              <span className="text-dim font-mono text-[10px] uppercase block mb-1">Ownership Starts At</span>
              <span className="text-3xl md:text-4xl font-display text-accent">{spotlightCar.price}</span>
            </div>

            <Link href={heroCTA.primary.link} className="px-10 py-4 bg-accent text-primary font-display uppercase tracking-widest text-sm hover:bg-accent-light transition-all rounded-sm">
              Explore Now
            </Link>
          </div>
          
          <div className="mt-6 text-center">
            <span className="text-white/30 font-mono text-[10px] uppercase tracking-[0.5em] animate-pulse">
              Drag to Explore →
            </span>
          </div>
        </div>
      </section>
    );
  }

  // cinematic-launch
  return (
    <section className="relative h-screen bg-black overflow-hidden flex flex-col items-center justify-center text-center px-6">
      {/* Sequence Stage 1: Showroom Name (Always visible after start) */}
      <div className={`transition-opacity duration-1000 ${stage >= 0 ? 'opacity-100' : 'opacity-0'}`}>
        <span className="text-dim font-mono text-[10px] tracking-[0.5em] uppercase mb-4 block">
          {showroom.name}
        </span>
      </div>

      {/* Sequence Stage 2: Accent Line */}
      <div 
        className={`h-[2px] bg-accent transition-all duration-1000 ease-in-out mb-8 ${
          stage >= 1 ? 'w-48' : 'w-0'
        }`} 
      />

      {/* Sequence Stage 3: Car Name */}
      <h1 
        className={`text-6xl md:text-[10vw] font-display text-white uppercase leading-none transition-all duration-1000 ${
          stage >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        {spotlightCar.name}
      </h1>

      {/* Sequence Stage 4: Variant + Price */}
      <div className={`mt-4 transition-all duration-1000 flex flex-col items-center gap-2 ${
        stage >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      }`}>
        <span className="text-2xl md:text-3xl font-display text-accent uppercase">{spotlightCar.variant}</span>
        <span className="text-3xl md:text-4xl font-display text-white">{spotlightCar.price}</span>
      </div>

      {/* Sequence Stage 5: Background Image */}
      <div className={`absolute inset-0 -z-10 transition-opacity duration-[2000ms] ${
        stage >= 4 ? 'opacity-50' : 'opacity-0'
      }`}>
        <Image
          src={spotlightCar.image}
          alt={spotlightCar.name}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
      </div>

      {/* Sequence Stage 6: CTAs */}
      <div className={`mt-12 flex flex-wrap justify-center gap-6 transition-all duration-1000 ${
        stage >= 5 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}>
        <Link href={heroCTA.primary.link} className="px-12 py-4 bg-accent text-primary font-display uppercase tracking-widest text-sm hover:bg-accent-light transition-all rounded-sm">
          {heroCTA.primary.text}
        </Link>
        <Link href={heroCTA.secondary.link} className="px-12 py-4 border border-white/20 text-white font-display uppercase tracking-widest text-sm hover:border-white transition-all rounded-sm">
          {heroCTA.secondary.text}
        </Link>
      </div>

      {/* Sequence Stage 7: Spec Strip Bottom */}
      <div className={`absolute bottom-0 left-0 w-full bg-primary/60 backdrop-blur-md py-6 border-t border-white/10 transition-all duration-1000 ${
        stage >= 6 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 px-6">
          {spotlightCar.specs.map((spec, index) => (
            <div key={index} className="flex items-center gap-4">
              <span className="text-dim font-mono text-[10px] uppercase">{spec.label}</span>
              <span className="text-white font-mono text-sm">{spec.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
