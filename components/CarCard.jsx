import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import SpecStrip from './SpecStrip';

export default function CarCard({ car }) {
  const {
    id,
    name,
    variant,
    year,
    condition,
    mileage,
    color,
    price,
    badge,
    badgeColor,
    image,
    specs,
    isAvailable
  } = car;

  const conditionColor = {
    'Imported': 'bg-accent',
    'New': 'bg-green-500',
    'Used': 'bg-gray-500'
  }[condition] || 'bg-accent';

  return (
    <div className="group relative bg-bg-card border border-white/5 hover:border-accent/30 transition-all duration-500 hover:-translate-y-1">
      {/* SOLD Overlay */}
      {!isAvailable && (
        <div className="absolute inset-0 z-20 bg-primary/60 backdrop-blur-[2px] flex items-center justify-center overflow-hidden">
          <div className="bg-red-600 text-white font-display text-4xl uppercase px-12 py-3 -rotate-12 border-4 border-white tracking-widest shadow-2xl scale-110">
            SOLD
          </div>
        </div>
      )}

      {/* Image Area */}
      <div className="relative h-64 overflow-hidden">
        <Image
          src={image}
          alt={`${name} ${variant}`}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <span className={`px-3 py-1 ${conditionColor} text-primary font-display text-[10px] uppercase tracking-widest rounded-sm`}>
            {condition}
          </span>
          {badge && (
            <span className={`px-3 py-1 ${badgeColor === 'accent' ? 'bg-accent' : 'bg-surface'} text-white font-display text-[10px] uppercase tracking-widest rounded-sm`}>
              {badge}
            </span>
          )}
        </div>

        <div className="absolute top-4 right-4">
          <div className={`flex items-center gap-2 px-3 py-1 bg-primary/60 backdrop-blur-md rounded-full border border-white/10`}>
            <div className={`w-1.5 h-1.5 rounded-full ${isAvailable ? 'bg-green-500' : 'bg-gray-500'}`} />
            <span className="text-white text-[10px] font-mono uppercase tracking-widest">
              {isAvailable ? 'Available' : 'Sold Out'}
            </span>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-display text-white uppercase group-hover:text-accent transition-colors leading-tight">
              {name}
            </h3>
            <span className="text-sm font-display text-muted uppercase">{variant}</span>
          </div>
          <div className="text-right">
            <span className="text-dim font-mono text-[10px] uppercase block">{year}</span>
            <span className="text-dim font-mono text-[10px] uppercase block">{mileage}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-6">
          <div className="w-3 h-3 rounded-full border border-white/20" style={{ backgroundColor: color.toLowerCase().replace(' ', '') }} />
          <span className="text-dim text-[10px] font-mono uppercase tracking-wider">{color}</span>
        </div>

        <div className="mb-6">
          <SpecStrip specs={specs} />
        </div>

        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            <span className="text-dim font-mono text-[10px] uppercase">Final Price</span>
            <span className="text-2xl font-display text-accent">{price}</span>
          </div>
          
          <div className="flex gap-2">
            <Link 
              href={`/inventory/${id}`}
              className="px-4 py-2 bg-surface text-white hover:bg-accent hover:text-primary transition-all font-display uppercase text-xs rounded-sm"
            >
              Details
            </Link>
            <a 
              href={`https://wa.me/923001234567?text=I'm interested in the ${name} ${variant}`}
              className="p-2 border border-white/10 hover:border-accent text-white hover:text-accent transition-all rounded-sm"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
      
      {/* Accent Glow Shadow */}
      <div className="absolute inset-0 -z-10 bg-accent/0 group-hover:bg-accent/5 blur-2xl transition-all duration-500" />
    </div>
  );
}
