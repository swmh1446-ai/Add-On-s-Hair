/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sparkles, Calendar, HeartHandshake, Scissors, Sparkle } from 'lucide-react';

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Hero({ onScrollToSection }: HeroProps) {
  return (
    <section 
      id="hero-section" 
      className="relative overflow-hidden bg-cream py-16 sm:py-24 border-b border-warm-sand/20"
    >
      {/* Decorative background elements and subtle grain/mesh blur */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-light/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-luxury-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Brand Pitch */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            <div className="inline-flex items-center gap-2 bg-cashmere border border-warm-sand/50 py-1.5 px-4 rounded-full text-[10px] uppercase tracking-[0.25em] font-sans font-medium text-luxury-gold-dark shadow-sm">
              <Sparkles className="w-3 h-3 text-luxury-gold" />
              <span>Upscale Beauty & Self-Care Studio</span>
            </div>

            <div className="flex flex-col gap-4">
              <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-light tracking-tight text-studio-dark leading-[1.05]">
                Refining Your <br />
                <span className="font-serif italic text-luxury-gold-dark font-normal">Natural Elegance</span>
              </h1>
              <p className="font-sans font-light text-studio-charcoal text-base sm:text-lg max-w-xl leading-relaxed">
                Add-On's is Hyderabad’s premier luxury sanctuary for custom hair styling, precision nail art, and flawless high-definition makeup artistry. Step into an atmosphere of quiet luxury and premium attention.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-2">
              <button
                id="hero-cta-book"
                onClick={() => onScrollToSection('booking-section')}
                className="group flex items-center justify-center gap-2 bg-studio-dark text-white hover:bg-luxury-gold hover:text-white text-xs uppercase tracking-widest font-sans font-bold py-4 px-8 rounded-full transition-all duration-300 shadow-xl"
              >
                <Calendar className="w-4 h-4 text-gold-light group-hover:text-white transition-colors" />
                <span>Reserve An Experience</span>
              </button>
              
              <button
                id="hero-cta-services"
                onClick={() => onScrollToSection('services-section')}
                className="flex items-center justify-center gap-2 border border-warm-sand hover:border-luxury-gold hover:bg-cashmere/30 text-studio-charcoal text-xs uppercase tracking-widest font-sans font-bold py-4 px-8 rounded-full transition-all duration-300"
              >
                <span>Explore Rate Card</span>
              </button>
            </div>

            {/* Micro USP Stats Banner */}
            <div className="grid grid-cols-3 gap-6 sm:gap-12 border-t border-warm-sand/60 pt-8 w-full mt-4">
              <div>
                <span className="font-serif text-3xl sm:text-4xl font-light text-studio-dark">4.9<span className="text-luxury-gold text-lg font-sans">★</span></span>
                <p className="text-[10px] uppercase tracking-wider text-studio-muted font-sans font-medium mt-1">222+ Real Reviews</p>
              </div>
              <div>
                <span className="font-serif text-3xl sm:text-4xl font-light text-studio-dark">100%</span>
                <p className="text-[10px] uppercase tracking-wider text-studio-muted font-sans font-medium mt-1">Sterilized Tools</p>
              </div>
              <div>
                <span className="font-serif text-3xl sm:text-4xl font-light text-studio-dark">VIP</span>
                <p className="text-[10px] uppercase tracking-wider text-studio-muted font-sans font-medium mt-1">Private Lounges</p>
              </div>
            </div>

          </div>

          {/* Right Hero High-Quality Image Collage */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            {/* Main Picture Frame */}
            <div className="relative border border-warm-sand/40 p-4 bg-white/40 shadow-2xl backdrop-blur-sm rounded-2xl">
              <div className="absolute -top-3 -right-3 w-10.5 h-10.5 bg-cashmere rounded-full flex items-center justify-center border border-warm-sand text-luxury-gold shadow-md">
                <Sparkle className="w-4.5 h-4.5 animate-spin-slow text-luxury-gold" />
              </div>
              
              <img 
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800" 
                alt="Add-On's Salon Studio Luxury Interior" 
                className="w-full h-[380px] sm:h-[450px] object-cover filter brightness-[0.98] contrast-[1.02] rounded-xl"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlapping Info Pill */}
              <div className="absolute bottom-8 -left-6 bg-studio-dark text-white p-4 max-w-[220px] shadow-2xl skew-y-1 rounded-xl">
                <div className="flex items-center gap-1.5 text-luxury-gold text-[10px] uppercase tracking-widest font-sans font-bold">
                  <Scissors className="w-3.5 h-3.5" />
                  <span>Saidabad, Hyd</span>
                </div>
                <p className="font-serif text-sm font-light mt-1 text-gold-light leading-relaxed">
                  Located opposite luxury retail nodes with safe parking.
                </p>
              </div>
            </div>

            {/* Design accents */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b border-r border-luxury-gold/40 pointer-events-none" />
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t border-l border-luxury-gold/40 pointer-events-none" />
          </div>

        </div>
      </div>
    </section>
  );
}
