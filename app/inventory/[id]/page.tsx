import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import siteData from '@/data/site.json';
import SpecTable from '@/components/SpecTable';
import CarCard from '@/components/CarCard';

export function generateStaticParams() {
  return siteData.homepage.featuredCars.map((car) => ({
    id: car.id,
  }));
}

export default function CarDetailPage({ params }) {
  const { id } = params;
  const car = siteData.homepage.featuredCars.find(c => c.id === id);
  const similarCars = siteData.homepage.featuredCars.filter(c => c.id !== id).slice(0, 3);

  if (!car) return <div>Car not found</div>;

  // Simple finance calculation
  const priceNumeric = parseInt(car.price.replace(/[^0-9]/g, ''));
  const downpayment = priceNumeric * 0.2;
  const loanAmount = priceNumeric - downpayment;
  const monthlyInterest = 0.15 / 12;
  const months = 36;
  const monthlyFinance = (loanAmount * monthlyInterest * Math.pow(1 + monthlyInterest, months)) / (Math.pow(1 + monthlyInterest, months) - 1);
  const formattedMonthly = Math.round(monthlyFinance / 1000) * 1000;

  return (
    <div className="bg-bg min-h-screen">
      {/* 1. Hero Image Section */}
      <section className="relative h-[70vh] w-full">
        <Image src={car.image} alt={car.name} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent" />
        
        <div className="absolute bottom-12 left-0 w-full z-10">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <div className="flex gap-3 mb-4">
                  <span className="px-3 py-1 bg-accent text-primary font-display text-[10px] uppercase tracking-widest">{car.condition}</span>
                  <span className="px-3 py-1 bg-surface-raised text-white font-display text-[10px] uppercase tracking-widest border border-white/10">{car.badge}</span>
                </div>
                <h1 className="text-5xl md:text-8xl font-display text-white uppercase leading-none mb-2">{car.name}</h1>
                <h2 className="text-2xl font-display text-accent uppercase">{car.variant}</h2>
              </div>
              <div className="flex flex-col items-start md:items-end">
                <span className="text-dim font-mono text-[10px] uppercase tracking-widest block mb-1">Final Showroom Price</span>
                <span className="text-5xl md:text-7xl font-display text-white text-glow">{car.price}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Content Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 relative">
            
            {/* LEFT: Details (65%) */}
            <div className="w-full lg:w-[65%]">
              {/* Photo Gallery Placeholder */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="relative aspect-video border border-white/5 overflow-hidden group cursor-pointer">
                    <Image src={`https://picsum.photos/seed/car-${id}-${i}/400/300`} alt="Gallery" fill className="object-cover transition-transform group-hover:scale-110" />
                    <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/20 transition-all" />
                  </div>
                ))}
              </div>

              {/* Description */}
              <div className="mb-16">
                <h3 className="text-2xl font-display text-white uppercase tracking-widest mb-6 border-b border-white/5 pb-4">Vehicle Description</h3>
                <p className="text-muted text-lg leading-relaxed mb-8">
                  Presenting the {car.year} {car.name} {car.variant} in stunning {car.color}. This {car.condition} unit has been meticulously maintained with a recorded mileage of {car.mileage}. At AutoElite Motors, we ensure every vehicle passes a multi-point inspection before it reaches our showroom floor.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-start gap-4">
                    <div className="w-2 h-2 mt-2 bg-accent rotate-45 flex-shrink-0" />
                    <span className="text-white/80">Full service history available for review.</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-2 h-2 mt-2 bg-accent rotate-45 flex-shrink-0" />
                    <span className="text-white/80">Immaculate interior condition with premium features.</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-2 h-2 mt-2 bg-accent rotate-45 flex-shrink-0" />
                    <span className="text-white/80">Genuine mileage and paint guaranteed.</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-2 h-2 mt-2 bg-accent rotate-45 flex-shrink-0" />
                    <span className="text-white/80">Spare keys and original manuals included.</span>
                  </div>
                </div>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <SpecTable title="Performance & Engine" specs={[
                  ...car.specs,
                  { label: "Drive Type", value: "4WD / AWD" },
                  { label: "Fuel System", value: "Direct Injection" }
                ]} />
                <SpecTable title="Dimensions & Capacity" specs={[
                  { label: "Seating", value: "5 / 7 Seater" },
                  { label: "Color", value: car.color },
                  { label: "Condition", value: car.condition },
                  { label: "Mileage", value: car.mileage }
                ]} />
              </div>
            </div>

            {/* RIGHT: Action Panel (35%) */}
            <div className="w-full lg:w-[35%]">
              <div className="lg:sticky lg:top-32 space-y-8">
                {/* Main Action Card */}
                <div className="bg-surface-raised border border-white/5 p-10 rounded-sm">
                  <div className="mb-8">
                    <span className="text-dim font-mono text-[10px] uppercase block mb-1">Total Amount</span>
                    <span className="text-5xl font-display text-accent">{car.price}</span>
                  </div>
                  
                  <div className="p-4 bg-white/5 border-l-2 border-accent mb-8">
                    <span className="text-white/80 text-sm font-body block mb-2">Monthly Finance Estimate</span>
                    <span className="text-2xl font-mono text-white">PKR {formattedMonthly.toLocaleString()}<span className="text-xs text-dim">/month</span></span>
                    <p className="text-[9px] text-dim font-mono mt-2 uppercase">20% Downpayment • 36 Months • ~15% p.a.</p>
                  </div>

                  <div className="flex flex-col gap-4">
                    <button className="w-full py-4 bg-accent text-primary font-display uppercase tracking-widest hover:bg-accent-light transition-all rounded-sm">
                      Book a Test Drive
                    </button>
                    <a href="#" className="w-full py-4 border border-white/20 text-white font-display uppercase tracking-widest text-center hover:border-white transition-all rounded-sm flex items-center justify-center gap-3">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                      WhatsApp Enquiry
                    </a>
                    <button className="w-full py-4 bg-white/5 border border-white/5 text-white/70 font-display uppercase tracking-widest hover:border-accent hover:text-accent transition-all text-[10px]">
                      Request Full Inspection Report
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-6 p-6 border border-white/5">
                  <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <span className="text-dim font-mono text-[10px] uppercase">Finance Status</span>
                    <span className="text-accent font-display text-xs uppercase">Eligible for MCB/HBL</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <span className="text-dim font-mono text-[10px] uppercase">Overseas Desk</span>
                    <span className="text-white font-display text-xs uppercase">Available</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-dim font-mono text-[10px] uppercase">Location</span>
                    <span className="text-white text-xs">AutoElite Motors, MM Alam Road, Lahore</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Similar Cars */}
      <section className="py-24 bg-primary-light/5 border-t border-white/5">
        <div className="container mx-auto px-6">
          <SectionHeader heading="Similar Machines" subheading="Explore other units in our floor that match your profile." align="left" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {similarCars.map((sCar) => (
              <CarCard key={sCar.id} car={sCar} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
