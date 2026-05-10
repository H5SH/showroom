"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import siteData from '@/data/site.json';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { showroom, homepage } = siteData;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Inventory', href: '/inventory' },
    { name: 'Services', href: '/services' },
    { name: 'Reviews', href: '/reviews' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${
      isScrolled ? 'bg-primary/95 backdrop-blur-md py-3 border-b border-accent/20' : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex flex-col">
          <span className="text-2xl md:text-3xl font-display text-white uppercase tracking-tighter leading-none">
            {showroom.name.split(' ')[0]}
            <span className="text-accent">{showroom.name.split(' ')[1]}</span>
          </span>
          <span className="text-[8px] font-mono text-dim tracking-[0.4em] uppercase">
            {showroom.tagline}
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-sm font-display text-white/70 hover:text-accent uppercase tracking-widest transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Action Right */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex flex-col items-end mr-4">
            <span className="text-[10px] font-mono text-dim uppercase">Current Stock</span>
            <span className="text-sm font-display text-accent leading-none">
              {homepage.featuredCars.length} CARS AVAILABLE
            </span>
          </div>
          <Link href="/contact" className="px-6 py-2 bg-accent text-primary font-display uppercase text-xs tracking-widest hover:bg-accent-light transition-all rounded-sm">
            Book Test Drive
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <div className="w-6 h-5 relative flex flex-col justify-between">
            <span className={`w-full h-0.5 bg-white transition-all ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-full h-0.5 bg-white transition-all ${isMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`w-full h-0.5 bg-white transition-all ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-primary-dark z-[99] transition-transform duration-500 flex flex-col items-center justify-center p-10 ${
        isMenuOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col gap-8 text-center">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="text-4xl font-display text-white uppercase tracking-widest"
            >
              {link.name}
            </Link>
          ))}
          <div className="mt-8 flex flex-col gap-4">
            <a href={`tel:${showroom.phone}`} className="text-accent font-display text-lg uppercase tracking-widest">
              {showroom.phone}
            </a>
            <Link 
              href="/contact" 
              onClick={() => setIsMenuOpen(false)}
              className="px-10 py-4 bg-accent text-primary font-display uppercase tracking-widest text-sm"
            >
              Book Test Drive
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
