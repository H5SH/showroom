import React from 'react';

export default function SectionHeader({ heading, subheading, align = 'center', variant = 'dark' }) {
  const isCenter = align === 'center';
  const isLight = variant === 'light';

  return (
    <div className={`flex flex-col mb-12 md:mb-20 ${isCenter ? 'items-center text-center' : 'items-start text-left'}`}>
      <h2 className={`text-4xl md:text-6xl font-display uppercase leading-tight mb-4 ${isLight ? 'text-text-dark' : 'text-white'}`}>
        {heading}
      </h2>
      <div className={`w-20 h-1 bg-accent mb-6 ${isCenter ? 'mx-auto' : ''}`} />
      {subheading && (
        <p className={`text-lg md:text-xl max-w-2xl ${isLight ? 'text-text-dark/60' : 'text-muted'}`}>
          {subheading}
        </p>
      )}
    </div>
  );
}
