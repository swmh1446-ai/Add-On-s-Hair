/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Phone, MapPin, Sparkles, Star, Award, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  currentView: 'client' | 'dashboard';
  setView: (view: 'client' | 'dashboard') => void;
  onScrollToSection: (sectionId: string) => void;
}

export default function Header({ currentView, setView, onScrollToSection }: HeaderProps) {
  return (
    <header id="salon-header" className="sticky top-0 z-50 w-full border-b border-warm-sand/40 bg-cream/90 backdrop-blur-md transition-all duration-300">
      {/* Upper Thin Top Bar */}
      <div className="w-full bg-studio-dark text-gold-light py-2 px-4 text-[10px] sm:text-xs font-sans tracking-widest flex justify-between items-center border-b border-studio-charcoal/30">
        <div className="flex items-center gap-3 sm:gap-4 mx-auto sm:mx-0">
          <a
            href="tel:08374051174"
            className="flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Phone className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-luxury-gold" />
            <span>08374051174</span>
          </a>
          <span className="text-studio-muted">|</span>
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-luxury-gold" />
            <span>Saidabad, Hyd</span>
          </div>
        </div>
        
        <div className="hidden sm:flex items-center gap-5">
          <div className="flex items-center gap-1 text-luxury-gold">
            <Star className="w-3 h-3 fill-luxury-gold text-luxury-gold" />
            <span className="font-semibold text-white">4.9</span>
            <span className="text-stone-400 font-light">(222 Reviews)</span>
          </div>
          <span className="text-studio-muted">|</span>
          <span className="text-stone-300 font-light flex items-center gap-1">
            <Award className="w-3.5 h-3.5 text-luxury-gold" />
            <span>Premium Luxury Studio</span>
          </span>
        </div>
      </div>

      {/* Main Luxury Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
        {/* Logo / Brand Name */}
        <div 
          onClick={() => setView('client')} 
          className="flex flex-col cursor-pointer group shrink-0"
          id="brand-logo-trigger"
        >
          <div className="flex items-baseline gap-1">
            <h1 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold tracking-wider text-studio-dark group-hover:text-luxury-gold transition-colors duration-300">
              Add-On's
            </h1>
            <Sparkles className="w-3.5 h-3.5 text-luxury-gold animate-pulse" />
          </div>
          <span className="text-[8px] sm:text-[9.5px] uppercase font-sans tracking-[0.2em] sm:tracking-[0.25em] text-studio-muted -mt-1 font-semibold group-hover:text-studio-dark transition-colors">
            Hair • Nails • Makeup Studio
          </span>
        </div>

        {/* Action Controls & Navigation */}
        <div className="flex items-center gap-2 sm:gap-6">
          {currentView === 'client' ? (
            <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-widest font-medium text-studio-charcoal">
              <button 
                onClick={() => onScrollToSection('hero-section')}
                className="hover:text-luxury-gold transition-colors cursor-pointer"
              >
                Home
              </button>
              <button 
                onClick={() => onScrollToSection('services-section')}
                className="hover:text-luxury-gold transition-colors cursor-pointer"
              >
                Services
              </button>
              <button 
                onClick={() => onScrollToSection('portfolio-section')}
                className="hover:text-luxury-gold transition-colors cursor-pointer"
              >
                Portfolio
              </button>
              <button 
                onClick={() => onScrollToSection('reviews-section')}
                className="hover:text-luxury-gold transition-colors cursor-pointer"
              >
                Reviews
              </button>
              <button 
                onClick={() => onScrollToSection('contact-section')}
                className="hover:text-luxury-gold transition-colors cursor-pointer"
              >
                Contact
              </button>
            </nav>
          ) : (
            <div className="hidden md:flex items-center gap-1.5 text-xs text-studio-muted font-medium bg-cashmere/50 py-1.5 px-3 rounded-full border border-warm-sand/30">
              <ShieldCheck className="w-3.5 h-3.5 text-luxury-gold" />
              <span>Secure Studio Workspace Enabled</span>
            </div>
          )}

          {/* Luxury CTA / Dashboard Workspace Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              id="view-toggle-btn"
              onClick={() => setView(currentView === 'client' ? 'dashboard' : 'client')}
              className={`text-[10px] sm:text-xs uppercase tracking-widest font-sans font-semibold py-2 px-2.5 sm:py-2.5 sm:px-4 rounded-full border border-studio-dark transition-all duration-300 ${
                currentView === 'dashboard'
                  ? 'bg-cream text-studio-dark hover:bg-studio-dark hover:text-cream shadow-sm'
                  : 'bg-studio-dark text-gold-light hover:bg-cream hover:border-luxury-gold hover:text-luxury-gold-dark'
              }`}
            >
              {currentView === 'client' ? (
                <>
                  <span className="hidden sm:inline">Studio </span>Dashboard ⚡
                </>
              ) : (
                <>
                  <span className="hidden sm:inline">View </span>Salon Page
                </>
              )}
            </button>

            {currentView === 'client' && (
              <button
                id="header-book-btn"
                onClick={() => onScrollToSection('booking-section')}
                className="text-[10px] sm:text-xs uppercase tracking-widest font-sans font-bold bg-luxury-gold hover:bg-luxury-gold-dark text-white py-2 px-3 sm:py-2.5 sm:px-5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Book Now
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
