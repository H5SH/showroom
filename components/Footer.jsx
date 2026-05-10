import React from 'react';
import Link from 'next/link';
import siteData from '@/data/site.json';

export default function Footer() {
  const { showroom, services } = siteData;

  return (
    <footer className="relative bg-primary-dark pt-20 pb-10 overflow-hidden">
      {/* Background Watermark */}
      <div className="absolute -bottom-20 -right-20 opacity-[0.03] select-none pointer-events-none rotate-12">
        <span className="text-[30vw] font-display text-white uppercase leading-none">AUTO</span>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Col 1: Logo & Socials */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex flex-col">
              <span className="text-3xl font-display text-white uppercase tracking-tighter leading-none">
                {showroom.name.split(' ')[0]}
                <span className="text-accent">{showroom.name.split(' ')[1]}</span>
              </span>
              <span className="text-[10px] font-mono text-dim tracking-[0.4em] uppercase">
                {showroom.tagline}
              </span>
            </Link>
            <p className="text-muted text-sm leading-relaxed max-w-xs">
              {showroom.description}
            </p>
            <div className="flex gap-4">
              {Object.entries(showroom.socialLinks).map(([key, value]) => (
                <a key={key} href={value} className="w-8 h-8 flex items-center justify-center border border-white/10 text-white/50 hover:text-accent hover:border-accent transition-all">
                  <span className="uppercase text-[10px] font-mono">{key[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="flex flex-col gap-6">
            <h4 className="text-white font-display uppercase tracking-widest text-sm">Navigation</h4>
            <ul className="flex flex-col gap-3">
              <li><Link href="/" className="text-muted hover:text-accent text-sm transition-colors uppercase tracking-widest">Home</Link></li>
              <li><Link href="/inventory" className="text-muted hover:text-accent text-sm transition-colors uppercase tracking-widest">Our Inventory</Link></li>
              <li><Link href="/reviews" className="text-muted hover:text-accent text-sm transition-colors uppercase tracking-widest">Customer Reviews</Link></li>
              <li><Link href="/contact" className="text-muted hover:text-accent text-sm transition-colors uppercase tracking-widest">Contact Us</Link></li>
            </ul>
          </div>

          {/* Col 3: Services */}
          <div className="flex flex-col gap-6">
            <h4 className="text-white font-display uppercase tracking-widest text-sm">Our Services</h4>
            <ul className="flex flex-col gap-3">
              {services.map((service) => (
                <li key={service.id}>
                  <Link href="/services" className="text-muted hover:text-accent text-sm transition-colors uppercase tracking-widest">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Hours */}
          <div className="flex flex-col gap-6">
            <h4 className="text-white font-display uppercase tracking-widest text-sm">Visit Showroom</h4>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col">
                <span className="text-[10px] font-mono text-dim uppercase">Address</span>
                <span className="text-white text-sm">{showroom.address}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-mono text-dim uppercase">Phone</span>
                <span className="text-white text-sm">{showroom.phone}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-mono text-dim uppercase">Hours Today</span>
                <span className="text-accent text-sm uppercase">10:00 AM – 08:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Financing Partners Row */}
        <div className="border-t border-white/5 pt-10 mb-10">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-40 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-700">
            {showroom.financingPartners.map((bank) => (
              <span key={bank} className="text-white font-display uppercase tracking-widest text-sm">
                {bank}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between border-t border-white/5 pt-10">
          <p className="text-dim text-[10px] uppercase font-mono tracking-widest mb-4 md:mb-0">
            © {new Date().getFullYear()} {showroom.name}. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
              <div className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
              <span className="text-white/70 text-[10px] uppercase font-mono tracking-widest">Verified Dealer</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
