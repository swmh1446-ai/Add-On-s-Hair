/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Phone, MapPin, Clock, Instagram, Star, Heart, Sparkles, Navigation } from 'lucide-react';

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Footer({ onScrollToSection }: FooterProps) {
  return (
    <footer id="contact-section" className="bg-studio-dark text-stone-300 py-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-12">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="flex items-baseline gap-1.5 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
              <h2 className="font-serif text-3xl font-bold tracking-wider text-white">Add-On's</h2>
              <span className="w-1.5 h-1.5 bg-luxury-gold rounded-full" />
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-gold-light -mt-2 font-bold font-sans">
              Hair • Nails • Makeup Studio
            </p>
            <p className="text-stone-400 text-xs sm:text-sm font-light leading-relaxed mt-2">
              Step into Saidabad’s premium beauty sanctuary. We craft bespoke aesthetics, combining high-grade color science, botanical therapy, and couture bridal glow-ups under one elegant roof.
            </p>
            
            <div className="flex gap-3 mt-3">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer" 
                className="w-10 h-10 rounded-full border border-stone-700 hover:border-luxury-gold hover:text-white flex items-center justify-center transition-all bg-stone-900 group"
              >
                <Instagram className="w-4 h-4 text-stone-400 group-hover:text-luxury-gold transition-colors" />
              </a>
            </div>
          </div>

          {/* Quick links navigation */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="font-serif text-base text-white tracking-wider font-semibold">Workspace Navigation</h4>
            <ul className="flex flex-col gap-2 text-xs text-stone-400">
              <li>
                <button onClick={() => onScrollToSection('hero-section')} className="hover:text-luxury-gold transition-colors text-left uppercase tracking-wider">
                  Showroom Home
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('services-section')} className="hover:text-luxury-gold transition-colors text-left uppercase tracking-wider">
                  Cosmetic Menu
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('portfolio-section')} className="hover:text-luxury-gold transition-colors text-left uppercase tracking-wider">
                  Artistic Portfolio
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('reviews-section')} className="hover:text-luxury-gold transition-colors text-left uppercase tracking-wider text-stone-400">
                  Reviews & Feedback
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('booking-section')} className="hover:text-luxury-gold transition-colors text-left uppercase tracking-wider font-bold text-luxury-gold">
                  Reserve Online
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details & Times */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h4 className="font-serif text-base text-white tracking-wider font-semibold">Contact & Hours</h4>
            <ul className="flex flex-col gap-3 text-xs text-stone-400">
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-luxury-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-stone-300">Salon Working Hours</p>
                  <p className="font-light mt-0.5">10:00 AM – 08:30 PM (Daily)</p>
                  <p className="text-[10px] text-stone-500 font-light mt-0.5">Including weekends/holidays</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-luxury-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-stone-300">Direct Concierge Calling</p>
                  <a href="tel:08374051174" className="font-semibold text-gold-light hover:text-white transition-all text-sm block mt-0.5">
                    08374051174
                  </a>
                  <p className="text-[10px] text-stone-500 font-light mt-0.5">Call for prompt scheduling queries</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Address & Direct map directions */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h4 className="font-serif text-base text-white tracking-wider font-semibold">Locate Salon</h4>
            <div className="flex flex-col gap-3 text-xs text-stone-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-luxury-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-stone-300">Beside YM Function Hall</p>
                  <p className="font-light mt-0.5 leading-relaxed">
                    16-1-24, A/10, Saidabad Rd, Saidabad, Hyderabad, Telangana 500059
                  </p>
                </div>
              </div>

              {/* Direct Maps routing anchor with navigation arrow */}
              <a 
                href="https://maps.google.com/?q=Add-On's+Hair+Nails+Makeup+Studio+Saidabad+Hyderabad" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 self-start bg-stone-850 hover:bg-luxury-gold hover:text-white transition-all text-gold-light text-[10px] uppercase font-bold tracking-wider py-2 px-4 border border-stone-700 hover:border-luxury-gold rounded-full"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Navigate on Google Maps</span>
              </a>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-stone-800 my-8" />

        {/* Credentials and signature */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-[10.5px] text-stone-500 font-light">
          <div className="flex items-center gap-1.5 flex-wrap justify-center">
            <span>© {new Date().getFullYear()} Add-On's Hair Nails Makeup Studio.</span>
            <span>All rights reserved.</span>
            <span className="text-stone-700">|</span>
            <span className="flex items-center gap-1">
              <span>Made with care in Hyderabad</span>
              <Heart className="w-3 h-3 text-red-700 fill-red-700" />
            </span>
          </div>
          
          <div className="flex items-center gap-1 text-gold-light text-[9px] uppercase tracking-widest font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-luxury-gold" />
            <span>Saidabad's Premier Aesthetic Space</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
