import React from 'react';
import siteData from '@/data/site.json';
import SectionHeader from '@/components/SectionHeader';
import ReviewCard from '@/components/ReviewCard';
import StatCounter from '@/components/StatCounter';

export default function ReviewsPage() {
  const { reviews } = siteData;

  const stats = [
    { value: "500+", label: "Cars Sold" },
    { value: "35%", label: "Imported Deals" },
    { value: "42%", label: "Finance Deals" },
    { value: "18%", label: "Overseas Purchases" },
    { value: "24%", label: "Repeat Buyers" }
  ];

  return (
    <div className="bg-bg min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6">
        <SectionHeader 
          heading="Real Buyers. Real Cars. Real Experiences." 
          subheading={`Over ${reviews.totalReviews} verified reviews from enthusiasts and families across Pakistan and abroad.`}
          align="center"
        />

        {/* Unique Stat Row */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-24 py-12 border-y border-white/5 bg-primary/20">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <span className="text-3xl font-mono text-accent mb-1">{stat.value}</span>
              <span className="text-[10px] font-body text-dim uppercase tracking-widest">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Review Grid - Masonry-like approach */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Mapping items twice to simulate a larger grid if needed, or just use existing */}
          {[...reviews.items, ...reviews.items].map((review, index) => (
            <ReviewCard key={index} review={{...review, id: `${review.id}-${index}`}} />
          ))}
        </div>

        {/* Bottom CTA */}
        <section className="mt-24 py-20 bg-bg-soft border border-white/5 text-center">
          <h3 className="text-3xl font-display text-white uppercase mb-8">Bought from us recently?</h3>
          <p className="text-muted mb-10 max-w-xl mx-auto">Your feedback helps fellow enthusiasts make informed decisions. Share your AutoElite experience today.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="#" className="px-10 py-4 border border-accent text-accent font-display uppercase tracking-widest text-sm hover:bg-accent hover:text-primary transition-all">
              Write a Google Review
            </a>
            <a href="#" className="px-10 py-4 bg-accent text-primary font-display uppercase tracking-widest text-sm hover:bg-accent-light transition-all">
              Send via WhatsApp
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
