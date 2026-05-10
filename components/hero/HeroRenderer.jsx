"use client"

import React from 'react';
import SpotlightHero from './SpotlightHero';
import CarouselHero from './CarouselHero';
import IntroHero from './IntroHero';
import CinematicHero from './CinematicHero';

export default function HeroRenderer({ homepageData, showroomData }) {
  const { heroVariant, heroSubVariant } = homepageData;

  const props = {
    homepage: homepageData,
    showroom: showroomData,
    variant: heroSubVariant
  };

  switch (heroVariant) {
    case 'spotlight':
      return <SpotlightHero {...props} />;
    case 'carousel':
      return <CarouselHero {...props} />;
    case 'intro':
      return <IntroHero {...props} />;
    case 'cinematic':
      return <CinematicHero {...props} />;
    default:
      return <SpotlightHero {...props} />;
  }
}
