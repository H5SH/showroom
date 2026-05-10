"use client";
import React, { useState, useMemo } from 'react';
import siteData from '@/data/site.json';
import SectionHeader from '@/components/SectionHeader';
import CarCard from '@/components/CarCard';

export default function InventoryPage() {
  const { homepage, inventory } = siteData;
  const { filterOptions } = inventory;
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedCondition, setSelectedCondition] = useState('All');
  const [selectedSort, setSelectedSort] = useState('Newest');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filteredCars = useMemo(() => {
    let result = [...homepage.featuredCars];
    
    if (selectedBrand !== 'All') {
      result = result.filter(car => car.name.includes(selectedBrand));
    }
    
    if (selectedCondition !== 'All') {
      result = result.filter(car => car.condition === selectedCondition);
    }

    if (selectedSort === 'Price Low–High') {
      result.sort((a, b) => parseInt(a.price.replace(/[^0-9]/g, '')) - parseInt(b.price.replace(/[^0-9]/g, '')));
    } else if (selectedSort === 'Price High–Low') {
      result.sort((a, b) => parseInt(b.price.replace(/[^0-9]/g, '')) - parseInt(a.price.replace(/[^0-9]/g, '')));
    }

    return result;
  }, [selectedBrand, selectedCondition, selectedSort, homepage.featuredCars]);

  return (
    <div className="bg-bg min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6">
        {/* Header Area */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="flex flex-col">
            <h1 className="text-5xl md:text-8xl font-display text-white uppercase leading-none mb-4">
              Our Inventory
            </h1>
            <div className="flex items-center gap-4">
              <div className="w-12 h-1 bg-accent" />
              <span className="text-accent font-display text-lg uppercase tracking-widest">
                {filteredCars.length} Cars Available
              </span>
            </div>
          </div>
          
          {/* Mobile Filter Toggle */}
          <button 
            onClick={() => setIsFilterOpen(true)}
            className="md:hidden w-full py-4 border border-white/10 text-white font-display uppercase tracking-widest text-sm flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
            Filter ☰
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-12">
          {/* DESKTOP SIDEBAR */}
          <aside className="hidden md:block w-72 flex-shrink-0">
            <div className="sticky top-32 space-y-10">
              {/* Brand Filter */}
              <div>
                <h4 className="text-white font-display uppercase tracking-widest text-xs mb-6 pb-2 border-b border-white/10">Brand</h4>
                <div className="flex flex-col gap-3">
                  {['All', ...filterOptions.brands].map((brand) => (
                    <button
                      key={brand}
                      onClick={() => setSelectedBrand(brand)}
                      className={`text-left text-sm font-body uppercase tracking-wider transition-colors ${
                        selectedBrand === brand ? 'text-accent' : 'text-dim hover:text-white'
                      }`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>

              {/* Condition Filter */}
              <div>
                <h4 className="text-white font-display uppercase tracking-widest text-xs mb-6 pb-2 border-b border-white/10">Condition</h4>
                <div className="flex flex-col gap-3">
                  {['All', ...filterOptions.conditions].map((cond) => (
                    <button
                      key={cond}
                      onClick={() => setSelectedCondition(cond)}
                      className={`text-left text-sm font-body uppercase tracking-wider transition-colors ${
                        selectedCondition === cond ? 'text-accent' : 'text-dim hover:text-white'
                      }`}
                    >
                      {cond}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h4 className="text-white font-display uppercase tracking-widest text-xs mb-6 pb-2 border-b border-white/10">Price Range</h4>
                <div className="flex flex-col gap-3">
                  {filterOptions.priceRanges.map((range) => (
                    <label key={range.label} className="flex items-center gap-3 cursor-pointer group">
                      <input type="checkbox" className="w-4 h-4 rounded-sm border-white/10 bg-transparent checked:bg-accent focus:ring-0" />
                      <span className="text-sm text-dim group-hover:text-white transition-colors">{range.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button 
                onClick={() => { setSelectedBrand('All'); setSelectedCondition('All'); }}
                className="text-accent text-[10px] font-mono uppercase tracking-widest border-b border-accent/20 hover:border-accent transition-all"
              >
                Clear All Filters
              </button>
            </div>
          </aside>

          {/* MAIN GRID */}
          <div className="flex-1">
            {/* Sort Bar */}
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
              <div className="flex gap-4">
                {(selectedBrand !== 'All' || selectedCondition !== 'All') && (
                  <div className="flex gap-2">
                    {selectedBrand !== 'All' && (
                      <span className="px-3 py-1 bg-white/5 border border-white/10 text-white text-[10px] uppercase rounded-full flex items-center gap-2">
                        {selectedBrand}
                        <button onClick={() => setSelectedBrand('All')} className="hover:text-accent">×</button>
                      </span>
                    )}
                    {selectedCondition !== 'All' && (
                      <span className="px-3 py-1 bg-white/5 border border-white/10 text-white text-[10px] uppercase rounded-full flex items-center gap-2">
                        {selectedCondition}
                        <button onClick={() => setSelectedCondition('All')} className="hover:text-accent">×</button>
                      </span>
                    )}
                  </div>
                )}
              </div>
              
              <div className="flex items-center gap-4">
                <span className="text-dim font-mono text-[10px] uppercase">Sort by:</span>
                <select 
                  value={selectedSort}
                  onChange={(e) => setSelectedSort(e.target.value)}
                  className="bg-transparent text-white font-display uppercase text-xs border-none focus:ring-0 cursor-pointer"
                >
                  <option className="bg-bg-card">Newest</option>
                  <option className="bg-bg-card">Price Low–High</option>
                  <option className="bg-bg-card">Price High–Low</option>
                  <option className="bg-bg-card">Most Popular</option>
                </select>
              </div>
            </div>

            {/* Grid */}
            {filteredCars.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredCars.map((car) => (
                  <CarCard key={car.id} car={car} />
                ))}
              </div>
            ) : (
              <div className="py-32 flex flex-col items-center text-center">
                <div className="w-24 h-24 mb-8 text-accent/20">
                  <svg fill="currentColor" viewBox="0 0 24 24"><path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.85 7h10.29l1.04 3H5.81l1.04-3zM19 17H5v-4.66l.12-.34h13.77l.11.34V17zM7.5 13c-.83 0-1.5.67-1.5 1.5S6.67 16 7.5 16s1.5-.67 1.5-1.5S8.33 13 7.5 13zm9 0c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5z"/></svg>
                </div>
                <h3 className="text-3xl font-display text-white uppercase mb-4">No cars match your filters</h3>
                <p className="text-muted mb-8 max-w-md">Try clearing your filters or adjusting your price range to see more options from our floor.</p>
                <button 
                  onClick={() => { setSelectedBrand('All'); setSelectedCondition('All'); }}
                  className="px-8 py-3 bg-accent text-primary font-display uppercase text-sm"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MOBILE FILTER DRAWER */}
      <div className={`fixed inset-0 z-[110] transition-all duration-500 ${isFilterOpen ? 'visible opacity-100' : 'invisible opacity-0'}`}>
        <div className="absolute inset-0 bg-primary/80 backdrop-blur-md" onClick={() => setIsFilterOpen(false)} />
        <div className={`absolute bottom-0 left-0 w-full bg-bg-card p-10 rounded-t-3xl transition-transform duration-500 ${isFilterOpen ? 'translate-y-0' : 'translate-y-full'}`}>
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-2xl font-display text-white uppercase">Filters</h3>
            <button onClick={() => setIsFilterOpen(false)} className="text-dim text-2xl">×</button>
          </div>
          
          <div className="space-y-8 max-h-[60vh] overflow-y-auto no-scrollbar pb-10">
            <div>
              <h4 className="text-accent font-display text-xs uppercase mb-4">Brand</h4>
              <div className="flex flex-wrap gap-2">
                {['All', ...filterOptions.brands].map((brand) => (
                  <button
                    key={brand}
                    onClick={() => setSelectedBrand(brand)}
                    className={`px-4 py-2 text-xs uppercase font-display border rounded-sm transition-all ${
                      selectedBrand === brand ? 'bg-accent border-accent text-primary' : 'border-white/10 text-white/60'
                    }`}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-accent font-display text-xs uppercase mb-4">Condition</h4>
              <div className="flex flex-wrap gap-2">
                {['All', ...filterOptions.conditions].map((cond) => (
                  <button
                    key={cond}
                    onClick={() => setSelectedCondition(cond)}
                    className={`px-4 py-2 text-xs uppercase font-display border rounded-sm transition-all ${
                      selectedCondition === cond ? 'bg-accent border-accent text-primary' : 'border-white/10 text-white/60'
                    }`}
                  >
                    {cond}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button 
            onClick={() => setIsFilterOpen(false)}
            className="w-full py-4 bg-accent text-primary font-display uppercase tracking-widest text-sm rounded-sm"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
}
