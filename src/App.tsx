/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery';
import BookingForm from './components/BookingForm';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';

import { INITIAL_BOOKINGS, INITIAL_REVIEWS } from './data';
import { Booking, Review, Service, BookingStatus } from './types';

export default function App() {
  const [currentView, setView] = useState<'client' | 'dashboard'>('client');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  // Initialize data on mount
  useEffect(() => {
    // Load bookings from LocalStorage or seed default ones
    const savedBookings = localStorage.getItem('addons_bookings');
    if (savedBookings) {
      try {
        setBookings(JSON.parse(savedBookings));
      } catch (e) {
        setBookings(INITIAL_BOOKINGS);
      }
    } else {
      setBookings(INITIAL_BOOKINGS);
      localStorage.setItem('addons_bookings', JSON.stringify(INITIAL_BOOKINGS));
    }

    // Load reviews from LocalStorage or seed default ones
    const savedReviews = localStorage.getItem('addons_reviews');
    if (savedReviews) {
      try {
        setReviews(JSON.parse(savedReviews));
      } catch (e) {
        setReviews(INITIAL_REVIEWS);
      }
    } else {
      setReviews(INITIAL_REVIEWS);
      localStorage.setItem('addons_reviews', JSON.stringify(INITIAL_REVIEWS));
    }
  }, []);

  // Save state helpers
  const saveBookingsState = (updatedList: Booking[]) => {
    setBookings(updatedList);
    localStorage.setItem('addons_bookings', JSON.stringify(updatedList));
  };

  const saveReviewsState = (updatedList: Review[]) => {
    setReviews(updatedList);
    localStorage.setItem('addons_reviews', JSON.stringify(updatedList));
  };

  // Callback to insert new reservation
  const handleNewBookingCreated = (newBooking: Booking) => {
    const list = [newBooking, ...bookings];
    saveBookingsState(list);
  };

  // Dashboard callback: approve, reject, complete booking
  const handleUpdateBookingStatus = (id: string, status: BookingStatus) => {
    const list = bookings.map((b) => {
      if (b.id === id) {
        return { ...b, status };
      }
      return b;
    });
    saveBookingsState(list);
  };

  // Dashboard callback: add walk-in booking
  const handleAddManualBooking = (manualBooking: Booking) => {
    const list = [manualBooking, ...bookings];
    saveBookingsState(list);
  };

  // Submission callback for new client reviews
  const handleNewReviewCreated = (newReview: Review) => {
    const list = [newReview, ...reviews];
    saveReviewsState(list);
  };

  // Dashboard callback: reply to client reviews as owner
  const handleAddReviewResponse = (id: string, reply: string) => {
    const list = reviews.map((r) => {
      if (r.id === id) {
        return { ...r, reply };
      }
      return r;
    });
    saveReviewsState(list);
  };

  // Connect Service Catalogue choice straight to Checkout Wizard
  const handleSelectServiceForBooking = (service: Service) => {
    setSelectedService(service);
  };

  // Soft scroll to specific section id anchor smoothly
  const handleScrollToSection = (sectionId: string) => {
    // If we are currently inside the dashboard workspace, we switch to client view first
    if (currentView !== 'client') {
      setView('client');
      // Wait for React to render showroom view, then scroll
      setTimeout(() => {
        const item = document.getElementById(sectionId);
        item?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } else {
      const item = document.getElementById(sectionId);
      item?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream font-sans">
      
      {/* GLOBAL LUXURY HEADER & NAVIGATION ACTIONS */}
      <Header 
        currentView={currentView} 
        setView={setView} 
        onScrollToSection={handleScrollToSection} 
      />

      <main className="flex-grow">
        {currentView === 'client' ? (
          /* CLIENT SHOWROOM BRAND FRONTEND VIEW */
          <div className="animate-fade-in">
            {/* Elegant Promotional Banner */}
            <Hero onScrollToSection={handleScrollToSection} />

            {/* Couture catalogue rates card */}
            <Services 
              onSelectServiceForBooking={handleSelectServiceForBooking} 
              onScrollToSection={handleScrollToSection} 
            />

            {/* Stylist Lookbook filterable portfolio */}
            <Gallery />

            {/* Concierge checkout multi-step wizard */}
            <BookingForm 
              selectedService={selectedService} 
              onNewBookingCreated={handleNewBookingCreated} 
            />

            {/* Client testimonials and live feedback rating submission */}
            <Reviews 
              reviews={reviews} 
              onNewReviewCreated={handleNewReviewCreated} 
            />
          </div>
        ) : (
          /* INTERNAL SPA OWNER WORKSPACE DASHBOARD VIEW */
          <div className="animate-fade-in" id="dashboard-workspace-wrap">
            <Dashboard 
              bookings={bookings}
              reviews={reviews}
              onUpdateBookingStatus={handleUpdateBookingStatus}
              onAddManualBooking={handleAddManualBooking}
              onAddReviewResponse={handleAddReviewResponse}
            />
          </div>
        )}
      </main>

      {/* RICH BRAND INFO FOOTER PANEL */}
      <Footer onScrollToSection={handleScrollToSection} />

    </div>
  );
}
