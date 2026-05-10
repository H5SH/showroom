"use client";
import React, { useState } from 'react';

export default function FAQAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      {items.map((item, index) => (
        <div 
          key={index} 
          className={`border border-white/5 transition-all duration-300 ${
            openIndex === index ? 'bg-bg-soft border-l-4 border-l-accent' : 'bg-transparent'
          }`}
        >
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full flex items-center justify-between p-6 text-left"
          >
            <h4 className="text-white font-display uppercase tracking-widest text-lg md:text-xl pr-8">
              {item.q}
            </h4>
            <span className={`text-accent transition-transform duration-300 ${openIndex === index ? 'rotate-45' : ''}`}>
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </span>
          </button>
          
          <div className={`overflow-hidden transition-all duration-300 ${
            openIndex === index ? 'max-h-96 opacity-100 p-6 pt-0' : 'max-h-0 opacity-0'
          }`}>
            <p className="text-muted text-sm md:text-base leading-relaxed border-t border-white/5 pt-6">
              {item.a}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
