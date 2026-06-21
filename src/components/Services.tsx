/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SERVICES } from '../data';
import { Service } from '../types';
import { ClipboardList, Scissors, Sparkles, Check, Flame, ChevronRight } from 'lucide-react';

interface ServicesProps {
  onSelectServiceForBooking: (service: Service) => void;
  onScrollToSection: (sectionId: string) => void;
}

export default function Services({ onSelectServiceForBooking, onScrollToSection }: ServicesProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'hair' | 'nails' | 'makeup' | 'packages'>('all');

  const categories = [
    { id: 'all', name: 'Our Full Menu' },
    { id: 'hair', name: 'Couture Hair' },
    { id: 'nails', name: 'Premium Nails' },
    { id: 'makeup', name: 'Luxe Makeup' },
    { id: 'packages', name: 'Royal Suites' }
  ];

  const filteredServices = SERVICES.filter(
    service => activeCategory === 'all' || service.category === activeCategory
  );

  const getTierBadgeStyles = (tier: 'Premium' | 'Luxury' | 'Signature') => {
    switch (tier) {
      case 'Signature':
        return 'bg-studio-dark text-gold-light border-studio-dark';
      case 'Luxury':
        return 'bg-luxury-gold/10 text-luxury-gold-dark border-luxury-gold/30';
      default:
        return 'bg-cashmere text-studio-charcoal border-warm-sand/50';
    }
  };

  const handleServiceSelect = (service: Service) => {
    onSelectServiceForBooking(service);
    // Smooth scroll to booking
    onScrollToSection('booking-section');
  };

  return (
    <section 
      id="services-section" 
      className="py-20 sm:py-28 bg-white border-b border-warm-sand/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="font-sans text-[11px] uppercase tracking-[0.25em] text-luxury-gold font-semibold flex items-center gap-1">
            <ClipboardList className="w-3.5 h-3.5" />
            <span>Curated Rate Card</span>
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-studio-dark tracking-tight">
            Upscale Beauty <span className="font-serif italic font-normal text-luxury-gold-dark">Services & Rituals</span>
          </h2>
          <div className="w-20 h-[1px] bg-luxury-gold mt-2" />
          <p className="font-sans font-light text-studio-muted text-sm sm:text-base max-w-2xl mt-2 leading-relaxed">
            We use only the highest-tier international brands (Kérastase, Olaplex, Redken, Chanel, and Dior) to maintain pristine results. Match your personality with our signature collections.
          </p>
        </div>

        {/* Category Pill Switcher */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12" id="care-category-tabs">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`text-xs uppercase tracking-widest font-sans font-medium py-3 px-6 transition-all duration-300 rounded-full border ${
                activeCategory === cat.id
                  ? 'bg-studio-dark text-white border-studio-dark shadow-md'
                  : 'bg-cream text-studio-charcoal border-warm-sand/60 hover:border-luxury-gold hover:text-luxury-gold-dark'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Services Showcase Catalog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {filteredServices.map((service) => (
            <div 
              key={service.id}
              className="flex flex-col border border-warm-sand/40 p-6 sm:p-8 bg-cream/30 hover:bg-cream/70 hover:border-luxury-gold/40 transition-all duration-500 hover:shadow-xl relative group rounded-2xl"
            >
              {/* Corner Accent Decor on Hover */}
              <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-transparent group-hover:border-luxury-gold/30 transition-all duration-300 rounded-tr-2xl" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-transparent group-hover:border-luxury-gold/30 transition-all duration-300 rounded-bl-2xl" />

              {/* Service Meta and Pricing Header */}
              <div className="flex justify-between items-start gap-4 mb-4">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-[9px] uppercase tracking-wider font-semibold px-2.5 py-0.5 border rounded-full ${getTierBadgeStyles(service.tier)}`}>
                      {service.tier}
                    </span>
                    <span className="text-[10px] text-studio-muted font-sans font-light tracking-wide">
                      {service.duration}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg sm:text-xl font-bold tracking-wide text-studio-dark mt-1">
                    {service.name}
                  </h3>
                </div>
                
                <div className="flex flex-col items-end">
                  <span className="font-serif text-xl sm:text-2xl font-light text-luxury-gold-dark">
                    ₹{service.price.toLocaleString()}
                  </span>
                  <span className="text-[8px] uppercase tracking-widest text-studio-muted font-semibold">
                    GST Incl.
                  </span>
                </div>
              </div>

              {/* Body Description */}
              <p className="font-sans font-light text-studio-charcoal text-xs sm:text-sm leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Unique Benefits checklist */}
              <div className="mt-auto border-t border-warm-sand/30 pt-4 mb-6">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-sans text-studio-charcoal">
                  {service.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-luxury-gold shrink-0 bg-luxury-gold/10 p-0.5 rounded-full" />
                      <span className="font-light line-clamp-1">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Reserve Button */}
              <button
                onClick={() => handleServiceSelect(service)}
                className="w-full flex items-center justify-between bg-white text-studio-dark group-hover:bg-studio-dark group-hover:text-white border border-warm-sand/80 group-hover:border-studio-dark py-3 px-5 text-xs font-sans uppercase tracking-widest font-semibold transition-all duration-300 cursor-pointer rounded-full"
                id={`select-service-${service.id}`}
              >
                <span>Select & Reserve Time</span>
                <ChevronRight className="w-4 h-4 text-luxury-gold group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>

        {/* Safety Note */}
        <div className="mt-16 bg-cream/40 p-6 sm:p-8 border border-warm-sand/30 flex flex-col md:flex-row justify-between items-center gap-6 rounded-2xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-studio-dark text-luxury-gold rounded-full flex items-center justify-center shrink-0 shadow-md">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif text-base font-semibold text-studio-dark">First-time client discount?</h4>
              <p className="font-sans font-light text-studio-muted text-xs mt-0.5">
                Enjoy a complimentary botanical collagen handshake booster with any high-tier signature reservation. Mention "FIRSTGLOW" in booking notes!
              </p>
            </div>
          </div>
          <button
            onClick={() => handleServiceSelect(SERVICES[0])}
            className="shrink-0 bg-luxury-gold text-white hover:bg-luxury-gold-dark text-xs font-sans uppercase tracking-widest font-bold py-3.5 px-6 transition-all duration-300 rounded-full"
          >
            Claim Custom Treatment
          </button>
        </div>

      </div>
    </section>
  );
}
