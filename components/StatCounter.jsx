"use client";
import React, { useState, useEffect, useRef } from 'react';

export default function StatCounter({ value, label, icon }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) setIsVisible(true);
    });
    observer.observe(domRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    
    const numericValue = parseInt(value.replace(/[^0-9]/g, ''));
    if (isNaN(numericValue)) {
      setCount(value);
      return;
    }

    let start = 0;
    const duration = 2000;
    const increment = numericValue / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= numericValue) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start) + (value.includes('+') ? '+' : '') + (value.includes('★') ? '★' : ''));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isVisible, value]);

  return (
    <div ref={domRef} className="flex flex-col items-center text-center">
      {icon && <span className="text-3xl mb-4 grayscale opacity-50">{icon}</span>}
      <span className="text-5xl md:text-7xl font-mono text-accent leading-none mb-2">
        {count}
      </span>
      <span className="text-[10px] md:text-xs font-body text-dim uppercase tracking-[0.3em]">
        {label}
      </span>
    </div>
  );
}
