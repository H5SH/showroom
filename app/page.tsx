"use client"

import siteData from '@/data/site.json';
import HeroRenderer from '@/components/hero/HeroRenderer';
import SlashDivider from '@/components/SlashDivider';
import SectionHeader from '@/components/SectionHeader';
import StatCounter from '@/components/StatCounter';
import DashboardHoursCard from '@/components/DashboardHoursCard';
import ReviewCard from '@/components/ReviewCard';
import FinancingStrip from '@/components/FinancingStrip';
import SpecStrip from '@/components/SpecStrip';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  const { homepage, showroom, reviews, services } = siteData;
  const featured = homepage.featuredCars.filter(car => car.isFeatured);
  const others = homepage.featuredCars.filter(car => !car.isFeatured).slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* 1. HERO */}
      <HeroRenderer homepageData={homepage} showroomData={showroom} />

      {/* 2. MARQUEE STRIP */}
      <div className="bg-primary-dark py-4 border-y border-white/5 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap gap-12">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex gap-12 shrink-0">
              {showroom.badges.map((badge, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <svg className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-white/60 font-display uppercase tracking-widest text-xs">{badge}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>

      {/* 3. FEATURED CARS - Asymmetric Layout */}
      <section className="py-24 bg-bg overflow-hidden">
        <div className="container mx-auto px-6 animate-slide-in">
          <SectionHeader 
            heading="On the Floor Now" 
            subheading="Handpicked inventory of premium vehicles ready for immediate delivery."
            align="left"
          />

          <div className="flex flex-col lg:flex-row gap-8">
            {/* LARGE HERO CAR (60%) */}
            {featured[0] && (
              <div className="w-full lg:w-[60%] group relative bg-bg-card border border-white/5 overflow-hidden">
                <div className="relative h-[400px] md:h-[500px]">
                  <Image src={featured[0].image} alt={featured[0].name} fill className="object-cover transition-transform duration-1000 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                  <div className="absolute top-6 left-6 flex flex-col gap-2">
                    <span className="px-4 py-1 bg-accent text-primary font-display text-xs uppercase tracking-widest rounded-sm">{featured[0].badge}</span>
                    <span className="px-4 py-1 bg-primary/60 backdrop-blur-md text-white font-display text-xs uppercase tracking-widest rounded-sm border border-white/10">{featured[0].condition}</span>
                  </div>
                </div>
                <div className="p-8 md:p-12 relative -mt-20 z-10">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                      <h3 className="text-4xl md:text-6xl font-display text-white uppercase leading-none mb-2">{featured[0].name}</h3>
                      <span className="text-xl font-display text-accent uppercase">{featured[0].variant}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-dim font-mono text-xs uppercase block mb-1">Ownership Starts At</span>
                      <span className="text-4xl md:text-5xl font-display text-accent">{featured[0].price}</span>
                    </div>
                  </div>
                  <div className="mt-8 py-6 border-y border-white/10">
                    <SpecStrip specs={featured[0].specs} />
                  </div>
                  <div className="mt-8 flex flex-wrap gap-4">
                    <Link href={`/inventory/${featured[0].id}`} className="px-8 py-3 bg-white text-primary font-display uppercase text-sm hover:bg-accent transition-all">View Details</Link>
                    <a href="#" className="px-8 py-3 border border-white/20 text-white font-display uppercase text-sm hover:border-accent hover:text-accent transition-all flex items-center gap-2">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            )}

            {/* TWO SMALLER CARS (40%) */}
            <div className="w-full lg:w-[40%] flex flex-col gap-8">
              {featured.slice(1, 3).map((car) => (
                <div key={car.id} className="flex-1 group relative bg-bg-card border border-white/5 overflow-hidden flex flex-col sm:flex-row">
                  <div className="relative w-full sm:w-[45%] h-48 sm:h-auto overflow-hidden">
                    <Image src={car.image} alt={car.name} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute top-4 left-4">
                      <span className="px-2 py-0.5 bg-accent text-primary font-display text-[9px] uppercase tracking-widest rounded-sm">{car.badge}</span>
                    </div>
                  </div>
                  <div className="flex-1 p-6 flex flex-col justify-center">
                    <h4 className="text-xl font-display text-white uppercase group-hover:text-accent transition-colors mb-1">{car.name}</h4>
                    <span className="text-sm font-display text-dim uppercase mb-4">{car.variant}</span>
                    <span className="text-2xl font-display text-accent mb-6">{car.price}</span>
                    <Link href={`/inventory/${car.id}`} className="text-white text-[10px] font-mono uppercase tracking-[0.4em] flex items-center gap-2 hover:text-accent transition-all">
                      View Car
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SlashDivider direction="forward" topColor="bg-bg" bottomColor="bg-primary-light" />

      {/* 4. WHY US */}
      <section className="py-24 bg-primary-light overflow-hidden">
        <div className="container mx-auto px-6 animate-slide-in" style={{ animationDelay: '0.2s' }}>
          <SectionHeader heading="The Elite Advantage" subheading="Why hundreds of buyers trust us with their life's biggest purchases." />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5">
            {homepage.whyUsPoints.map((point, index) => (
              <div key={index} className="bg-primary-light p-10 md:p-16 border-l-2 border-accent/0 hover:border-accent transition-all duration-500 group">
                <span className="text-4xl mb-8 block grayscale group-hover:grayscale-0 transition-all">{point.icon}</span>
                <h3 className="text-2xl font-display text-white uppercase mb-4 tracking-wider group-hover:text-accent transition-colors">{point.title}</h3>
                <p className="text-muted leading-relaxed text-lg">{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SlashDivider direction="reverse" topColor="bg-primary-light" bottomColor="bg-bg-soft" />

      {/* 5. STATS BAR */}
      <section className="py-20 bg-bg-soft">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-0">
            {homepage.statsBar.map((stat, index) => (
              <div key={index} className="relative flex flex-col items-center">
                {index > 0 && <div className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-12 bg-white/10" />}
                <StatCounter value={stat.value} label={stat.label} icon={stat.icon} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SHOWROOM HOURS Dashboard */}
      <section className="py-24 bg-bg">
        <div className="container mx-auto px-6">
          <SectionHeader heading="Showroom Status" subheading="Visit us today at MM Alam Road. No appointment needed for walkthroughs." />
          <DashboardHoursCard hours={showroom.showroomHours} />
        </div>
      </section>

      {/* 7. SERVICES TEASER */}
      <section className="py-24 bg-primary-dark overflow-hidden relative">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none flex items-center justify-center">
          <span className="text-[40vw] font-display text-white uppercase leading-none">SERVICES</span>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <SectionHeader heading="Beyond the Sale" subheading="Complete automobile lifecycle management for the modern enthusiast." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.slice(0, 3).map((service) => (
              <Link key={service.id} href="/services" className="group relative bg-surface-raised p-10 border-t border-white/5 hover:border-accent transition-all duration-500 overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/0 group-hover:bg-accent/5 -rotate-45 translate-x-16 -translate-y-16 transition-all" />
                <span className="text-4xl mb-6 block grayscale group-hover:grayscale-0 transition-all">{service.icon}</span>
                <h3 className="text-2xl font-display text-white uppercase mb-4 tracking-wider group-hover:text-accent transition-colors">{service.title}</h3>
                <p className="text-muted text-sm leading-relaxed mb-8">{service.description}</p>
                <div className="flex items-center gap-2 text-white text-[10px] font-mono uppercase tracking-[0.4em] group-hover:gap-4 transition-all">
                  Learn More
                  <svg className="w-3 h-3 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FINANCING STRIP */}
      <FinancingStrip />

      {/* 9. REVIEWS TEASER */}
      <section className="py-24 bg-bg overflow-hidden">
        <div className="container mx-auto px-6">
          <SectionHeader 
            heading={reviews.heading} 
            subheading={reviews.subheading}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.items.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
          <div className="mt-16 text-center">
            <Link href="/reviews" className="inline-flex items-center gap-4 text-white font-display uppercase tracking-[0.3em] hover:text-accent transition-all group">
              Read All Stories
              <div className="w-12 h-px bg-white/20 group-hover:w-20 group-hover:bg-accent transition-all" />
            </Link>
          </div>
        </div>
      </section>

      {/* 10. BOTTOM CTA */}
      <section className="bg-accent py-20">
        <div className="container mx-auto px-6 flex flex-col items-center text-center">
          <h2 className="text-4xl md:text-7xl font-display text-primary uppercase leading-tight mb-8">
            Your Next Car is Waiting.
          </h2>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/inventory" className="px-12 py-4 bg-primary text-white font-display uppercase tracking-widest text-sm hover:bg-primary-light transition-all rounded-sm">
              Explore Inventory
            </Link>
            <Link href="/contact" className="px-12 py-4 border-2 border-primary text-primary font-display uppercase tracking-widest text-sm hover:bg-primary hover:text-white transition-all rounded-sm">
              Talk to an Expert
            </Link>
          </div>
          <div className="mt-12 flex flex-col md:flex-row items-center gap-8 text-primary/60 font-mono text-[10px] uppercase tracking-[0.3em]">
            <span>{showroom.address}</span>
            <span className="hidden md:block w-2 h-2 bg-primary/20 rounded-full" />
            <span>Mon - Sat: 10:00 AM - 08:00 PM</span>
          </div>
        </div>
      </section>
    </div>
  );
}
