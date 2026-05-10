"use client"

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function CarouselHero({ homepage, variant }) {
  const { carouselSlides, heroCTA } = homepage;
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [carouselSlides.length]);

  return (
    <section className="relative h-screen bg-primary overflow-hidden">
      {/* Slide Progress Line (carousel-overlay variant) */}
      {variant === 'carousel-overlay' && (
        <div className="absolute top-0 left-0 w-full h-1 bg-white/10 z-50">
          <div 
            className="h-full bg-accent transition-all duration-6000 ease-linear"
            key={currentSlide}
            style={{ width: '100%' }}
            onAnimationEnd={() => {}}
          />
        </div>
      )}

      {/* Slides */}
      <div className="relative w-full h-full">
        {carouselSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
            } ${variant === 'carousel-cinematic' ? 'translate-x-0' : 'translate-y-0'}`}
          >
            {/* Background Image */}
            <div className="absolute inset-0">
              <Image
                src={slide.image}
                alt={slide.carName}
                fill
                className="object-cover"
                priority={index === 0}
              />
              {/* Overlay/Gradient */}
              {variant === 'carousel-cinematic' ? (
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent w-[80%]" />
              ) : (
                <div className="absolute inset-0 bg-primary/60" />
              )}
            </div>

            {/* Content */}
            <div className={`relative z-10 h-full flex flex-col justify-center px-6 md:px-16 ${
              variant === 'carousel-overlay' ? 'items-center text-center' : 'items-start'
            }`}>
              {variant === 'carousel-overlay' && (
                <div className="mb-6">
                  <span className="text-[10vw] font-display text-white/5 uppercase leading-none select-none">
                    {slide.accentStat.value}
                  </span>
                  <div className="text-accent font-display text-sm tracking-[0.5em] uppercase -mt-8">
                    {slide.accentStat.label}
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-2 mb-4">
                <span className="text-dim font-mono text-[10px] tracking-widest uppercase">MODEL</span>
                <h2 className="text-5xl md:text-8xl font-display text-white uppercase leading-none max-w-4xl">
                  {slide.carName}
                </h2>
              </div>

              <p className="text-muted italic text-lg md:text-xl mb-6 font-body">
                "{slide.tagline}"
              </p>

              <div className="flex items-center gap-4 mb-8">
                <span className="text-4xl font-display text-accent">{slide.price}</span>
                <div className="h-6 w-[1px] bg-white/20" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono text-white uppercase">{slide.condition}</span>
                  <span className="text-[10px] font-mono text-accent uppercase">{slide.accentStat.value} {slide.accentStat.label}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link href={heroCTA.primary.link} className="px-10 py-4 bg-accent text-primary font-display uppercase tracking-widest text-sm hover:bg-accent-light transition-all rounded-sm">
                  {heroCTA.primary.text}
                </Link>
                <Link href={heroCTA.secondary.link} className="px-10 py-4 border border-white/30 text-white font-display uppercase tracking-widest text-sm hover:border-white transition-all rounded-sm">
                  {heroCTA.secondary.text}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Thumbnail Strip (carousel-cinematic variant) */}
      {variant === 'carousel-cinematic' && (
        <div className="absolute bottom-0 left-0 w-full z-20 px-6 md:px-16 pb-12">
          <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
            {carouselSlides.map((slide, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`flex-shrink-0 w-48 p-4 bg-surface-overlay backdrop-blur-md border-b-2 transition-all ${
                  index === currentSlide ? 'border-accent' : 'border-transparent opacity-50 hover:opacity-80'
                }`}
              >
                <div className="text-[10px] font-mono text-dim uppercase mb-1">{slide.carName}</div>
                <div className="text-sm font-display text-white uppercase truncate">{slide.price}</div>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
