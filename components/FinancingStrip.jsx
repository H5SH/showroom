import React from 'react';
import siteData from '@/data/site.json';

export default function FinancingStrip() {
  const { showroom } = siteData;

  return (
    <div className="bg-bg-soft py-16 border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <h3 className="text-3xl md:text-5xl font-display text-white uppercase leading-tight mb-2">
              Drive Today. Pay Your Way.
            </h3>
            <div className="flex items-center gap-4">
              <p className="text-muted max-w-md">
                Approved in 48 hours. Islamic & conventional options available through 5 major bank partners.
              </p>
              <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-accent/10 border border-accent/20 rounded-sm">
                <span className="text-[10px] text-accent font-display uppercase tracking-widest">Islamic Finance Badge</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            {showroom.financingPartners.map((bank) => (
              <div key={bank} className="flex flex-col items-center group">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-surface-raised border border-white/10 flex items-center justify-center rounded-sm group-hover:border-accent transition-all mb-3">
                  <span className="text-[10px] font-display text-white/40 uppercase tracking-tighter text-center px-2 group-hover:text-accent transition-colors">
                    {bank}
                  </span>
                </div>
                <span className="text-[9px] font-mono text-dim uppercase tracking-widest">Partner</span>
              </div>
            ))}
          </div>

          <a 
            href="https://wa.me/923001234567?text=I want to check my financing eligibility"
            className="px-8 py-4 bg-accent text-primary font-display uppercase tracking-widest text-sm hover:bg-accent-light transition-all rounded-sm flex items-center gap-3"
          >
            Check Eligibility
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
