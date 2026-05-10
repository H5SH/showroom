"use client"

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function IntroHero({ homepage, showroom, variant }) {
  const { introContent, heroCTA, spotlightCar } = homepage;

  if (variant === 'intro-light') {
    return (
      <section className="relative min-h-screen bg-bg-light flex items-center justify-center overflow-hidden">
        {/* Ghosted Background Image */}
        <div className="absolute inset-0 opacity-[0.12] grayscale">
          <Image
            src={introContent.image}
            alt="Showroom"
            fill
            className="object-cover"
          />
        </div>

        <div className="relative z-10 max-w-4xl px-6 text-center flex flex-col items-center">
          <h1 className="text-5xl md:text-8xl font-display text-text-dark uppercase leading-tight mb-4">
            {introContent.heading}
          </h1>
          <div className="w-24 h-1 bg-accent mb-6" />
          <h2 className="text-xl md:text-2xl font-body text-text-dark/80 mb-8 max-w-2xl">
            {introContent.subheading}
          </h2>
          <p className="text-text-dark/60 text-lg mb-10 max-w-2xl">
            {introContent.body}
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <Link href={heroCTA.primary.link} className="px-10 py-4 bg-accent text-primary font-display uppercase tracking-widest text-sm hover:bg-accent-dark transition-all rounded-sm">
              {heroCTA.primary.text}
            </Link>
            <Link href={heroCTA.secondary.link} className="px-10 py-4 border border-text-dark/20 text-text-dark font-display uppercase tracking-widest text-sm hover:border-text-dark transition-all rounded-sm">
              {heroCTA.secondary.text}
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {introContent.stats.map((stat, index) => (
              <div key={index} className="flex flex-col">
                <span className="text-4xl font-mono text-accent">{stat.value}</span>
                <span className="text-[10px] font-body text-text-dark/50 uppercase tracking-widest">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'intro-split-spec') {
    return (
      <section className="relative min-h-screen bg-primary flex flex-col md:flex-row">
        {/* Left Panel: Content */}
        <div className="w-full md:w-1/2 p-12 md:p-24 flex flex-col justify-center border-b md:border-b-0 md:border-r border-accent/30">
          <span className="text-accent font-mono text-xs uppercase tracking-[0.4em] mb-4">
            {showroom.name} EST. {showroom.established}
          </span>
          <h1 className="text-5xl md:text-7xl font-display text-white uppercase leading-none mb-6">
            {introContent.heading}
          </h1>
          <h2 className="text-xl font-body text-accent mb-8">
            {introContent.subheading}
          </h2>
          <p className="text-muted text-lg mb-10 leading-relaxed">
            {introContent.body}
          </p>
          <div className="flex flex-wrap gap-4 mb-12">
            <Link href={heroCTA.primary.link} className="px-8 py-3 bg-accent text-primary font-display uppercase text-sm rounded-sm">
              {heroCTA.primary.text}
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-8">
            {introContent.stats.map((stat, index) => (
              <div key={index} className="flex flex-col">
                <span className="text-3xl font-mono text-white">{stat.value}</span>
                <span className="text-[10px] font-body text-dim uppercase">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel: Spec Sheet */}
        <div className="w-full md:w-1/2 p-12 md:p-24 bg-primary-light flex flex-col justify-center">
          <div className="mb-10">
            <h3 className="text-2xl font-display text-white uppercase">{spotlightCar.name}</h3>
            <span className="text-accent font-display">{spotlightCar.variant}</span>
          </div>
          
          <div className="space-y-4 mb-12">
            {spotlightCar.specs.map((spec, index) => (
              <div key={index} className="flex justify-between items-end border-b border-white/10 pb-2">
                <span className="text-dim font-mono text-xs uppercase">{spec.label}</span>
                <span className="text-white font-mono">{spec.value}</span>
              </div>
            ))}
            {/* Additional engineering specs to fill the table */}
            <div className="flex justify-between items-end border-b border-white/10 pb-2">
              <span className="text-dim font-mono text-xs uppercase">Drive Type</span>
              <span className="text-white font-mono">4WD / RWD</span>
            </div>
            <div className="flex justify-between items-end border-b border-white/10 pb-2">
              <span className="text-dim font-mono text-xs uppercase">Fuel Type</span>
              <span className="text-white font-mono">Petrol / Diesel</span>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div>
              <span className="text-dim text-xs uppercase block mb-1">Current Price</span>
              <span className="text-4xl font-display text-accent">{spotlightCar.price}</span>
            </div>
            <Link href="/contact" className="w-full py-4 border border-accent text-accent font-display uppercase tracking-widest text-center hover:bg-accent hover:text-primary transition-all">
              Book a Test Drive
            </Link>
          </div>
        </div>
      </section>
    );
  }

  // Default: intro-dark
  return (
    <section className="relative min-h-screen bg-primary flex flex-col md:flex-row overflow-hidden">
      {/* Left Content (40%) */}
      <div className="relative z-10 w-full md:w-[40%] flex items-center">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-[60%] bg-accent" />
        <div className="pl-12 md:pl-20 pr-12 py-20">
          <span className="text-accent font-mono text-[10px] tracking-[0.4em] uppercase mb-4 block">
            {showroom.name} • EST. {showroom.established}
          </span>
          <h1 className="text-5xl md:text-7xl font-display text-white uppercase leading-tight mb-4">
            {introContent.heading}
          </h1>
          <h2 className="text-2xl font-display text-accent uppercase mb-6">
            {introContent.subheading}
          </h2>
          <p className="text-muted text-lg mb-10 leading-relaxed max-w-md">
            {introContent.body}
          </p>

          <div className="flex flex-wrap gap-4 mb-16">
            <Link href={heroCTA.primary.link} className="px-10 py-4 bg-accent text-primary font-display uppercase tracking-widest text-sm hover:bg-accent-light transition-all rounded-sm">
              {heroCTA.primary.text}
            </Link>
            <Link href={heroCTA.secondary.link} className="px-10 py-4 border border-white/20 text-white font-display uppercase tracking-widest text-sm hover:border-white transition-all rounded-sm">
              {heroCTA.secondary.text}
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-8 md:gap-12">
            {introContent.stats.map((stat, index) => (
              <div key={index} className="flex flex-col">
                <span className="text-4xl font-mono text-accent">{stat.value}</span>
                <span className="text-[10px] font-body text-dim uppercase tracking-widest">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Image (60%) with Slash Cut */}
      <div className="relative w-full md:w-[60%] h-[50vh] md:h-screen clip-slash md:clip-none">
        <div className="absolute inset-0 md:clip-slash">
          <Image
            src={introContent.image}
            alt="Showroom Interior"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-transparent to-transparent hidden md:block" />
        </div>
      </div>
    </section>
  );
}
