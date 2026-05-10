import React from 'react';

export default function SlashDivider({ direction = 'forward', topColor = 'bg-primary', bottomColor = 'bg-bg' }) {
  return (
    <div className={`relative h-24 w-full ${topColor} overflow-hidden -mt-1 z-20`}>
      <div 
        className={`absolute inset-0 ${bottomColor} ${
          direction === 'forward' ? 'clip-slash' : 'clip-slash-reverse'
        }`}
      />
    </div>
  );
}
