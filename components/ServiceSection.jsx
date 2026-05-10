import React from 'react';
import Image from 'next/image';

export default function ServiceSection({ service, index }) {
  const isEven = index % 2 === 0;

  return (
    <div className={`relative py-24 md:py-32 ${isEven ? 'bg-primary' : 'bg-bg-soft'}`}>
      <div className="container mx-auto px-6">
        <div className={`flex flex-col md:flex-row items-center gap-16 ${!isEven ? 'md:flex-row-reverse' : ''}`}>
          {/* Content */}
          <div className="w-full md:w-1/2 flex flex-col items-start">
            <span className="text-4xl mb-6 grayscale group-hover:grayscale-0 transition-all">{service.icon}</span>
            <h2 className="text-4xl md:text-6xl font-display text-white uppercase leading-none mb-6">
              {service.title}
            </h2>
            <p className="text-muted text-lg mb-8 leading-relaxed">
              {service.description}
            </p>

            <div className="space-y-4 mb-10">
              {service.steps.map((step, i) => (
                <div key={i} className="flex items-start gap-4 group">
                  <div className="w-6 h-6 flex-shrink-0 bg-accent/10 border border-accent/20 flex items-center justify-center text-accent font-mono text-xs rounded-sm group-hover:bg-accent group-hover:text-primary transition-all">
                    {i + 1}
                  </div>
                  <span className="text-white/80 text-sm">{step}</span>
                </div>
              ))}
            </div>

            {service.note && (
              <div className="p-4 bg-white/5 border-l-2 border-accent mb-10">
                <p className="text-dim text-xs font-mono uppercase tracking-widest leading-relaxed">
                  NOTE: {service.note}
                </p>
              </div>
            )}

            {service.partners && (
              <div className="flex flex-wrap gap-4 mt-4">
                {service.partners.map((partner) => (
                  <span key={partner} className="px-3 py-1 bg-surface-raised border border-white/10 text-white/50 text-[10px] font-display uppercase tracking-widest">
                    {partner}
                  </span>
                ))}
              </div>
            )}
            
            <a href={`https://wa.me/923001234567?text=I'm interested in ${service.title}`} className="mt-8 px-10 py-4 border border-accent text-accent font-display uppercase tracking-widest hover:bg-accent hover:text-primary transition-all text-sm">
              Inquire via WhatsApp
            </a>
          </div>

          {/* Image */}
          <div className="w-full md:w-1/2 relative h-[400px] md:h-[600px] overflow-hidden group">
            <Image
              src={service.image}
              alt={service.title}
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            {/* Slash Overlay on Image */}
            <div className={`absolute inset-0 bg-primary/20 transition-opacity group-hover:opacity-0`} />
          </div>
        </div>
      </div>
    </div>
  );
}
