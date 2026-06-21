/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SALON_PORTFOLIO } from '../data';
import { Image, X, ZoomIn, Eye, Sparkles } from 'lucide-react';

export default function Gallery() {
  const [activeTab, setActiveTab] = useState<'All' | 'Hair' | 'Nails' | 'Makeup'>('All');
  const [selectedPhoto, setSelectedPhoto] = useState<{ id: string; title: string; category: string; image: string } | null>(null);

  const filterTabs = ['All', 'Hair', 'Nails', 'Makeup'] as const;

  const filteredPhotos = SALON_PORTFOLIO.filter(
    photo => activeTab === 'All' || photo.category === activeTab
  );

  return (
    <section 
      id="portfolio-section" 
      className="py-20 sm:py-28 bg-cream border-b border-warm-sand/20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="font-sans text-[11px] uppercase tracking-[0.25em] text-luxury-gold font-semibold flex items-center gap-1">
            <Image className="w-3.5 h-3.5" />
            <span>Studio Lookbook</span>
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-studio-dark tracking-tight">
            Our Luxury <span className="font-serif italic font-normal text-luxury-gold-dark">Portfolio Art</span>
          </h2>
          <div className="w-20 h-[1px] bg-luxury-gold mt-2" />
          <p className="font-sans font-light text-studio-muted text-sm sm:text-base max-w-2xl mt-2 leading-relaxed">
            Real clients, real results. Browse through our premium craft featuring flawless blend transitions, elegant geometric manicures, and magazine-ready makeup styling.
          </p>
        </div>

        {/* Lookbook Tabs */}
        <div className="flex justify-center gap-6 mb-12 border-b border-warm-sand/40 max-w-md mx-auto" id="lookbook-tabs-nav">
          {filterTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-xs uppercase tracking-[0.2em] font-sans font-medium pb-4 border-b-2 transition-all duration-300 ${
                activeTab === tab
                  ? 'border-luxury-gold text-studio-dark font-semibold'
                  : 'border-transparent text-studio-muted hover:text-studio-dark'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Interactive Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPhotos.map((photo) => (
            <div
              key={photo.id}
              onClick={() => setSelectedPhoto(photo)}
              className="group relative cursor-pointer overflow-hidden bg-studio-dark border border-warm-sand/50 shadow-md hover:shadow-2xl transition-all duration-500 rounded-2xl h-96"
            >
              {/* Client Photo Image */}
              <img
                src={photo.image}
                alt={photo.title}
                className="w-full h-full object-cover filter brightness-[0.9] group-hover:scale-110 group-hover:brightness-75 transition-all duration-700"
                referrerPolicy="no-referrer"
              />

              {/* Hover Dark Vignette & Elegant Bottom Panel */}
              <div className="absolute inset-0 bg-gradient-to-t from-studio-dark via-transparent to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300" />

              {/* Elegant Text Overlay Panel */}
              <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-[9px] uppercase tracking-[0.25em] text-gold-light font-sans font-medium">
                  {photo.category} Collection
                </span>
                <h3 className="font-serif text-lg font-bold text-white tracking-wide mt-1 group-hover:text-gold-light transition-colors duration-300">
                  {photo.title}
                </h3>
                
                {/* Expand overlay button */}
                <span className="inline-flex items-center gap-1.5 text-luxury-gold text-[10px] uppercase font-sans tracking-wider font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-3">
                  <Eye className="w-3.5 h-3.5" />
                  <span>Inspect Details</span>
                </span>
              </div>

              {/* Decorative zoom bubble */}
              <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md border border-white/25 w-9 h-9 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <ZoomIn className="w-4 h-4 text-white" />
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal (Luxury Fullscreen View) */}
        {selectedPhoto && (
          <div 
            className="fixed inset-0 z-100 flex items-center justify-center bg-studio-dark/95 backdrop-blur-md p-4 sm:p-8 animate-fade-in"
            onClick={() => setSelectedPhoto(null)}
          >
            <div 
              className="relative max-w-4xl w-full bg-cream p-4 sm:p-6 border border-warm-sand/30 shadow-2xl flex flex-col md:grid md:grid-cols-12 gap-6 rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button Button */}
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute -top-12 right-0 md:-top-4 md:-right-12 text-white/80 hover:text-white flex items-center gap-1 text-xs uppercase tracking-widest font-sans font-semibold p-2 cursor-pointer"
              >
                <X className="w-5 h-5 text-luxury-gold" />
                <span>Close</span>
              </button>

              {/* Lightbox Art Frame */}
              <div className="md:col-span-7 bg-black overflow-hidden border border-warm-sand/20 rounded-xl">
                <img
                  src={selectedPhoto.image}
                  alt={selectedPhoto.title}
                  className="w-full h-[320px] sm:h-[480px] object-cover rounded-xl"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Lightbox Side Commentary */}
              <div className="md:col-span-5 flex flex-col justify-between py-2">
                <div className="flex flex-col gap-4">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-luxury-gold-dark font-sans font-semibold flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Selected Workspace Craft</span>
                  </span>
                  
                  <div>
                    <h4 className="font-serif text-2xl sm:text-3xl font-bold text-studio-dark tracking-wide font-normal leading-tight">
                      {selectedPhoto.title}
                    </h4>
                    <span className="text-xs uppercase tracking-wider text-studio-muted font-bold block mt-1">
                      Division: {selectedPhoto.category}
                    </span>
                  </div>

                  <p className="font-sans font-light text-studio-charcoal text-xs sm:text-sm leading-relaxed mt-2">
                    Crafted meticulously at our Saidabad center in Hyderabad. Every line, sweep, or shade is personalized depending on hair chemistry, nail morphology, and skin undertones. 
                  </p>
                </div>

                <div className="mt-8 border-t border-warm-sand pt-6 flex flex-col gap-3">
                  <div className="flex justify-between items-center text-xs text-studio-muted font-sans font-light">
                    <span>Average duration:</span>
                    <span className="font-semibold text-studio-dark">Adjustable</span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-studio-muted font-sans font-light">
                    <span>Brand standards:</span>
                    <span className="font-semibold text-studio-dark">100% Certified Originals</span>
                  </div>
                  
                  <button
                    onClick={() => {
                      setSelectedPhoto(null);
                      // Smooth scroll to booking
                      const bookingSection = document.getElementById('booking-section');
                      bookingSection?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full text-center bg-studio-dark text-white hover:bg-luxury-gold text-xs font-sans uppercase tracking-widest font-bold py-3.5 mt-2 transition-all duration-300 rounded-full"
                  >
                    Request Similar Look
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
