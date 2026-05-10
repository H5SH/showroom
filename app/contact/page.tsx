"use client";
import React, { useState } from 'react';
import siteData from '@/data/site.json';
import SectionHeader from '@/components/SectionHeader';
import InquiryTypeSelector from '@/components/InquiryTypeSelector';
import FAQAccordion from '@/components/FAQAccordion';
import DashboardHoursCard from '@/components/DashboardHoursCard';

export default function ContactPage() {
  const { contact, showroom, inventory } = siteData;
  const [selectedInquiry, setSelectedInquiry] = useState(contact.inquiryTypes[0]);

  return (
    <div className="bg-bg min-h-screen pt-32 pb-24">
      {/* Hero */}
      <div className="container mx-auto px-6 mb-20">
        <SectionHeader 
          heading={contact.heading} 
          subheading={contact.subheading}
          align="center"
        />
      </div>

      {/* SECTION A: Inquiry Type Selector */}
      <section className="mb-24">
        <div className="container mx-auto px-6">
          <span className="text-accent font-mono text-[10px] uppercase tracking-[0.4em] mb-6 block text-center">Step 1: Select Inquiry Type</span>
          <InquiryTypeSelector 
            types={contact.inquiryTypes} 
            selected={selectedInquiry} 
            onSelect={setSelectedInquiry} 
          />
        </div>
      </section>

      {/* SECTION B: Two Columns */}
      <section className="mb-32">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16">
            {/* LEFT: Form */}
            <div className="w-full lg:w-3/5 bg-bg-card border border-white/5 p-8 md:p-12">
              <h3 className="text-2xl font-display text-white uppercase tracking-widest mb-8">Inquiry Form</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-dim font-mono text-[10px] uppercase">Full Name</label>
                    <input type="text" className="bg-primary/40 border border-white/10 p-4 text-white font-body focus:border-accent focus:ring-0 outline-none transition-all" placeholder="Enter your name" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-dim font-mono text-[10px] uppercase">Phone Number</label>
                    <input type="text" className="bg-primary/40 border border-white/10 p-4 text-white font-body focus:border-accent focus:ring-0 outline-none transition-all" placeholder="+92 XXX XXXXXXX" />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-dim font-mono text-[10px] uppercase">Email Address</label>
                  <input type="email" className="bg-primary/40 border border-white/10 p-4 text-white font-body focus:border-accent focus:ring-0 outline-none transition-all" placeholder="your@email.com" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-dim font-mono text-[10px] uppercase">Inquiry Type</label>
                    <select value={selectedInquiry} onChange={(e) => setSelectedInquiry(e.target.value)} className="bg-primary/40 border border-white/10 p-4 text-white font-body focus:border-accent focus:ring-0 outline-none transition-all">
                      {contact.inquiryTypes.map(type => <option key={type} className="bg-bg-card">{type}</option>)}
                    </select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-dim font-mono text-[10px] uppercase">Budget Range</label>
                    <select className="bg-primary/40 border border-white/10 p-4 text-white font-body focus:border-accent focus:ring-0 outline-none transition-all">
                      {inventory.filterOptions.priceRanges.map(range => <option key={range.label} className="bg-bg-card">{range.label}</option>)}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-dim font-mono text-[10px] uppercase">Message / Specific Car Requirements</label>
                  <textarea rows={4} className="bg-primary/40 border border-white/10 p-4 text-white font-body focus:border-accent focus:ring-0 outline-none transition-all" placeholder="Tell us more about what you're looking for..."></textarea>
                </div>

                <button type="submit" className="w-full py-4 bg-accent text-primary font-display uppercase tracking-widest hover:bg-accent-light transition-all rounded-sm">
                  Send Inquiry
                </button>
              </form>
            </div>

            {/* RIGHT: Contact Info & Map */}
            <div className="w-full lg:w-2/5 flex flex-col gap-8">
              <div className="bg-surface-raised p-10 border border-white/5 space-y-8">
                <div className="flex flex-col">
                  <span className="text-accent font-mono text-[10px] uppercase tracking-widest mb-2">Showroom Address</span>
                  <span className="text-white text-lg font-display uppercase leading-tight">{showroom.address}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-accent font-mono text-[10px] uppercase tracking-widest mb-2">Direct Contact</span>
                  <a href={`tel:${showroom.phone}`} className="text-white text-3xl font-display leading-none hover:text-accent transition-all">{showroom.phone}</a>
                  <a href={`mailto:${showroom.email}`} className="text-muted text-sm mt-1">{showroom.email}</a>
                </div>
                <a href="#" className="flex items-center justify-center gap-3 w-full py-4 bg-[#25D366] text-white font-display uppercase tracking-widest rounded-sm">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  Connect on WhatsApp
                </a>
              </div>
              <div className="h-[300px] bg-bg-card border border-white/5 relative">
                <iframe src={showroom.mapEmbedUrl} width="100%" height="100%" frameBorder="0" style={{ border: 0, filter: 'grayscale(1) invert(1) contrast(1.2)' }} allowFullScreen aria-hidden="false"></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION C: Test Drive Booking */}
      <section className="bg-accent py-24 mb-32">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-7xl font-display text-primary uppercase leading-tight mb-6">Experience the Machine.</h2>
          <p className="text-primary/70 text-lg mb-12 max-w-2xl mx-auto">{contact.testDriveNote}</p>
          <div className="max-w-4xl mx-auto bg-primary p-8 md:p-12 border border-primary-light">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input type="text" placeholder="Full Name" className="bg-bg border border-white/5 p-4 text-white font-body focus:border-accent focus:ring-0 outline-none" />
              <input type="text" placeholder="Phone Number" className="bg-bg border border-white/5 p-4 text-white font-body focus:border-accent focus:ring-0 outline-none" />
              <select className="bg-bg border border-white/5 p-4 text-white font-body focus:border-accent focus:ring-0 outline-none">
                <option className="bg-bg-card">Select Car of Interest</option>
                {siteData.homepage.featuredCars.map(car => <option key={car.id} className="bg-bg-card">{car.name} {car.variant}</option>)}
              </select>
              <input type="date" className="bg-bg border border-white/5 p-4 text-white font-body focus:border-accent focus:ring-0 outline-none" />
              <button className="md:col-span-2 py-4 bg-accent text-primary font-display uppercase tracking-widest hover:bg-accent-light transition-all">Book My Test Drive</button>
            </form>
          </div>
        </div>
      </section>

      {/* SECTION D: FAQ Accordion */}
      <section className="pb-32">
        <div className="container mx-auto px-6">
          <SectionHeader heading="Frequently Asked Questions" subheading="Addressing the most common concerns of our buyers." align="center" />
          <FAQAccordion items={contact.faqs} />
        </div>
      </section>
    </div>
  );
}
