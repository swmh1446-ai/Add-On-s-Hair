/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Booking, Review, BookingStatus } from '../types';
import { SERVICES } from '../data';
import { LayoutDashboard, Users, IndianRupee, CalendarDays, Star, Check, X, ClipboardList, PenTool, Sparkles, MessageCircle, Clock, Trash2, ShieldPlus } from 'lucide-react';

interface DashboardProps {
  bookings: Booking[];
  reviews: Review[];
  onUpdateBookingStatus: (id: string, status: BookingStatus) => void;
  onAddManualBooking: (booking: Booking) => void;
  onAddReviewResponse: (id: string, reply: string) => void;
}

export default function Dashboard({
  bookings,
  reviews,
  onUpdateBookingStatus,
  onAddManualBooking,
  onAddReviewResponse
}: DashboardProps) {
  // Filters
  const [bookingFilter, setBookingFilter] = useState<'All' | 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled'>('All');
  
  // Custom manual appointments states
  const [showAddModal, setShowAddModal] = useState(false);
  const [manualName, setManualName] = useState('');
  const [manualPhone, setManualPhone] = useState('');
  const [manualEmail, setManualEmail] = useState('');
  const [manualServiceId, setManualServiceId] = useState(SERVICES[0].id);
  const [manualDate, setManualDate] = useState('');
  const [manualTime, setManualTime] = useState('10:30 AM');
  
  // Custom feedback reply state
  const [replyReviewId, setReplyReviewId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  // Calculations
  const totalBookings = bookings.length;
  const pendingBookings = bookings.filter(b => b.status === 'Pending').length;
  const completedBookings = bookings.filter(b => b.status === 'Completed').length;
  const cancelledBookings = bookings.filter(b => b.status === 'Cancelled').length;

  const estimatedRevenue = bookings
    .filter(b => b.status === 'Completed' || b.status === 'Confirmed')
    .reduce((sum, b) => sum + b.totalPrice, 0);

  // Filtered bookings
  const sortedBookings = [...bookings].sort((a, b) => {
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  const filteredBookings = sortedBookings.filter(b => {
    if (bookingFilter === 'All') return true;
    return b.status === bookingFilter;
  });

  // Handle addition of walkin booking
  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualName.trim() || !manualPhone.trim() || !manualDate) return;

    const chosenService = SERVICES.find(s => s.id === manualServiceId) || SERVICES[0];

    const newBooking: Booking = {
      id: `WALK-${Math.floor(1000 + Math.random() * 9000)}`,
      clientName: manualName.trim(),
      clientEmail: manualEmail.trim() || 'walkin@salon.com',
      clientPhone: manualPhone.trim(),
      serviceId: chosenService.id,
      serviceName: chosenService.name,
      serviceCategory: chosenService.category.charAt(0).toUpperCase() + chosenService.category.slice(1),
      date: manualDate,
      time: manualTime,
      status: 'Confirmed', // Walk-ins are pre-confirmed
      totalPrice: chosenService.price,
      createdAt: new Date().toISOString()
    };

    onAddManualBooking(newBooking);
    
    // Clear states
    setManualName('');
    setManualPhone('');
    setManualEmail('');
    setManualDate('');
    setShowAddModal(false);
  };

  const handleReplySubmit = (e: React.FormEvent, reviewId: string) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    onAddReviewResponse(reviewId, replyText.trim());
    setReplyReviewId(null);
    setReplyText('');
  };

  return (
    <div id="salon-owner-dashboard" className="bg-cream py-10 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dashboard Title & Walk-In Trigger */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10 pb-6 border-b border-warm-sand/50">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-luxury-gold-dark font-sans font-bold flex items-center gap-1">
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Studio Desk Command Center</span>
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-studio-dark font-light tracking-wide mt-2">
              Management <span className="font-serif italic font-normal text-luxury-gold-dark">Workspace</span>
            </h2>
          </div>
          
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-studio-dark text-white hover:bg-luxury-gold text-xs font-sans uppercase tracking-widest font-bold py-3.5 px-6 transition-all flex items-center gap-2 cursor-pointer shadow-md rounded-full"
            id="add-walk-in-btn"
          >
            <ShieldPlus className="w-4 h-4 text-gold-light" />
            <span>Create Walk-In Slot</span>
          </button>
        </div>

        {/* METRICS CARDS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          
          {/* Total Appointments */}
          <div className="bg-white border border-warm-sand/40 p-6 shadow-sm flex items-center justify-between rounded-2xl">
            <div className="flex flex-col">
              <span className="text-[9px] uppercase tracking-widest font-bold text-studio-muted font-sans font-semibold">Aggregate Bookings</span>
              <span className="font-serif text-3xl font-light text-studio-dark mt-2">{totalBookings}</span>
              <span className="text-[10px] text-studio-muted font-sans font-light mt-1 flex items-center gap-1">
                <Check className="w-3.5 h-3.5 text-green-600" />
                <span>{completedBookings} Completed</span>
              </span>
            </div>
            <div className="w-12 h-12 bg-cashmere/50 rounded-full flex items-center justify-center text-luxury-gold shadow-xs shrink-0">
              <CalendarDays className="w-5 h-5" />
            </div>
          </div>

          {/* Pending Reviews Cue */}
          <div className="bg-white border border-warm-sand/40 p-6 shadow-sm flex items-center justify-between rounded-2xl">
            <div className="flex flex-col">
              <span className="text-[9px] uppercase tracking-widest font-bold text-studio-muted font-sans font-semibold">Pending Approval</span>
              <span className="font-serif text-3xl font-light text-studio-dark mt-2">{pendingBookings}</span>
              <span className="text-[10px] text-studio-muted font-sans font-light mt-1 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-amber-500" />
                <span>Needs fast triage</span>
              </span>
            </div>
            <div className="w-12 h-12 bg-cashmere/50 rounded-full flex items-center justify-center text-amber-500 shadow-xs shrink-0">
              <Clock className="w-5 h-5" />
            </div>
          </div>

          {/* Revenue Estimation */}
          <div className="bg-white border border-warm-sand/40 p-6 shadow-sm flex items-center justify-between rounded-2xl">
            <div className="flex flex-col">
              <span className="text-[9px] uppercase tracking-widest font-bold text-studio-muted font-sans font-semibold">Active Revenue</span>
              <span className="font-serif text-3xl font-light text-studio-dark mt-2 flex items-center gap-0.5">
                <span className="text-xl font-sans font-normal text-luxury-gold">₹</span>
                <span>{estimatedRevenue.toLocaleString()}</span>
              </span>
              <span className="text-[10px] text-studio-muted font-sans font-light mt-1">
                From Confirmed/Completed
              </span>
            </div>
            <div className="w-12 h-12 bg-cashmere/50 rounded-full flex items-center justify-center text-green-600 shadow-xs shrink-0">
              <IndianRupee className="w-5 h-5" />
            </div>
          </div>

          {/* Average Rating and Review counts */}
          <div className="bg-white border border-warm-sand/40 p-6 shadow-sm flex items-center justify-between rounded-2xl">
            <div className="flex flex-col">
              <span className="text-[9px] uppercase tracking-widest font-bold text-studio-muted font-sans font-semibold">Average Rating</span>
              <span className="font-serif text-3xl font-light text-studio-dark mt-2">4.90</span>
              <span className="text-[10px] text-studio-muted font-sans font-light mt-1">
                Across {reviews.length + 218} total reviews
              </span>
            </div>
            <div className="w-12 h-12 bg-cashmere/50 rounded-full flex items-center justify-center text-luxury-gold shadow-xs shrink-0">
              <Star className="w-5 h-5 fill-luxury-gold text-luxury-gold" />
            </div>
          </div>

        </div>

        {/* APPOINTMENTS MANAGER AREA */}
        <div className="bg-white border border-warm-sand/40 p-6 sm:p-8 shadow-sm mb-12 rounded-2xl">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div className="flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-luxury-gold" />
              <h3 className="font-serif text-xl font-bold text-studio-dark">Appointments Registry</h3>
            </div>

            {/* Quick Status Filters */}
            <div className="flex flex-wrap gap-1.5" id="dashboard-booking-filters">
              {(['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled'] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setBookingFilter(filter)}
                  className={`py-1.5 px-3.5 text-[10px] uppercase tracking-widest font-sans font-bold transition-all rounded-full border ${
                    bookingFilter === filter
                      ? 'bg-studio-dark text-gold-light border-studio-dark'
                      : 'bg-cream text-studio-charcoal border-warm-sand/60 hover:border-luxury-gold'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto border border-warm-sand/30 rounded-2xl" id="appointments-registry-table">
            <table className="w-full text-left font-sans text-xs">
              
              {/* Header row */}
              <thead className="bg-cream text-studio-charcoal text-[9px] uppercase tracking-widest border-b border-warm-sand/30 font-bold">
                <tr>
                  <th className="p-4">Ticket ID</th>
                  <th className="p-4">Guest Info</th>
                  <th className="p-4">Target Treatment</th>
                  <th className="p-4">Schedule Date/Time</th>
                  <th className="p-4">Commission (₹)</th>
                  <th className="p-4 text-center">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>

              {/* Body Rows */}
              <tbody className="divide-y divide-warm-sand/20">
                {filteredBookings.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-studio-muted italic italic font-light">
                      No matching appointments found under selection '{bookingFilter}'.
                    </td>
                  </tr>
                ) : (
                  filteredBookings.map((b) => (
                    <tr key={b.id} className="hover:bg-cream/20 transition-colors">
                      {/* Ticket id code */}
                      <td className="p-4 font-mono font-bold text-studio-dark">{b.id}</td>
                      
                      {/* Client name, phone */}
                      <td className="p-4">
                        <p className="font-semibold text-studio-dark">{b.clientName}</p>
                        <p className="text-[10px] text-studio-muted mt-0.5">{b.clientPhone}</p>
                      </td>

                      {/* Service name & category code */}
                      <td className="p-4">
                        <p className="font-medium text-studio-dark line-clamp-1 max-w-[180px]">{b.serviceName}</p>
                        <span className="text-[8px] uppercase font-bold tracking-wider text-luxury-gold-dark">{b.serviceCategory}</span>
                      </td>

                      {/* Date & Time scheduler info */}
                      <td className="p-4">
                        <p className="font-semibold text-stone-700">{b.date}</p>
                        <p className="text-[10px] text-stone-500 font-light mt-0.5">{b.time}</p>
                      </td>

                      {/* Price tag */}
                      <td className="p-4 font-semibold text-studio-dark">₹{b.totalPrice.toLocaleString()}</td>

                      {/* Badge representation of status */}
                      <td className="p-4">
                        <div className="flex justify-center">
                          <span className={`text-[8px] uppercase tracking-widest font-bold font-semibold px-2.5 py-1 text-center min-w-[85px] rounded-full ${
                            b.status === 'Completed'
                              ? 'bg-green-100 text-green-800'
                              : b.status === 'Confirmed'
                              ? 'bg-blue-100 text-blue-800'
                              : b.status === 'Pending'
                              ? 'bg-amber-100 text-amber-800 animate-pulse'
                              : 'bg-stone-100 text-stone-600'
                          }`}>
                            {b.status}
                          </span>
                        </div>
                      </td>

                      {/* Process Triages Button Controls */}
                      <td className="p-4 text-right">
                        <div className="flex justify-end gap-1.5">
                          {b.status === 'Pending' && (
                            <button
                              title="Confirm Session"
                              onClick={() => onUpdateBookingStatus(b.id, 'Confirmed')}
                              className="p-1.5 bg-blue-500 hover:bg-blue-600 text-white rounded-full transition-colors cursor-pointer"
                              id={`action-confirm-${b.id}`}
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                          )}
                          
                          {(b.status === 'Confirmed' || b.status === 'Pending') && (
                            <button
                              title="Mark as Completed"
                              onClick={() => onUpdateBookingStatus(b.id, 'Completed')}
                              className="p-1.5 bg-green-500 hover:bg-green-600 text-white rounded-full transition-colors cursor-pointer"
                              id={`action-complete-${b.id}`}
                            >
                              <Check className="w-3.5 h-3.5 bg-green-500" />
                            </button>
                          )}

                          {b.status !== 'Cancelled' && b.status !== 'Completed' && (
                            <button
                              title="Cancel Session"
                              onClick={() => onUpdateBookingStatus(b.id, 'Cancelled')}
                              className="p-1.5 bg-stone-400 hover:bg-red-500 hover:text-white text-white rounded-full transition-colors cursor-pointer"
                              id={`action-cancel-${b.id}`}
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>

            </table>
          </div>
          
        </div>

        {/* FEEDBACK & REVIEWS TRIAGES INNER BLOCK */}
        <div className="bg-white border border-warm-sand/40 p-6 sm:p-8 shadow-sm">
          
          <div className="flex items-center gap-2 mb-6">
            <MessageCircle className="w-5 h-5 text-luxury-gold" />
            <h3 className="font-serif text-xl font-bold text-studio-dark">Reviews & Client Engagement</h3>
          </div>

          <div className="grid grid-cols-1 gap-6" id="dashboard-client-engagement-list">
            {reviews.map((rev) => (
              <div 
                key={rev.id} 
                className="border border-warm-sand/30 bg-cream/10 p-5 flex flex-col justify-between md:flex-row gap-6 items-start rounded-2xl"
              >
                <div className="flex-1">
                  <div className="flex items-start justify-between flex-wrap gap-2">
                    <div>
                      <h4 className="font-serif text-base font-semibold text-studio-dark">{rev.clientName}</h4>
                      <p className="text-[9px] uppercase tracking-widest text-luxury-gold-dark font-sans mt-0.5">{rev.serviceCategory} Review</p>
                    </div>
                    <span className="text-[10px] text-stone-500">{rev.date}</span>
                  </div>

                  {/* Stars indicators */}
                  <div className="flex gap-0.5 my-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-3 h-3 ${i < rev.rating ? 'fill-luxury-gold text-luxury-gold' : 'text-stone-300'}`} 
                      />
                    ))}
                  </div>

                  {/* Original comment */}
                  <p className="font-sans italic text-stone-700 text-xs leading-relaxed max-w-4xl mt-1">
                    "{rev.comment}"
                  </p>

                  {/* Reply representation if exists */}
                  {rev.reply ? (
                    <div className="mt-4 bg-cashmere/30 p-3 border-l-2 border-luxury-gold rounded-xl">
                      <p className="text-[9px] uppercase tracking-widest text-studio-muted font-bold">Your Response:</p>
                      <p className="text-[11px] text-stone-700 font-sans mt-1">{rev.reply}</p>
                    </div>
                  ) : replyReviewId === rev.id ? (
                    /* Inline reply form */
                    <form 
                      onSubmit={(e) => handleReplySubmit(e, rev.id)} 
                      className="mt-4 flex gap-2 flex-col sm:flex-row max-w-3xl"
                    >
                      <input
                        type="text"
                        required
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Type premium responsive text..."
                        className="bg-white border border-warm-sand/80 focus:border-luxury-gold focus:outline-none py-2 px-4 text-xs font-sans placeholder-stone-400 font-light flex-1 rounded-xl"
                        id={`reply-input-text-${rev.id}`}
                      />
                      <div className="flex gap-2">
                        <button
                          type="submit"
                          className="bg-studio-dark text-white hover:bg-luxury-gold text-[10px] uppercase font-bold tracking-wider py-2 px-5 rounded-full cursor-pointer shrink-0"
                          id={`reply-submit-${rev.id}`}
                        >
                          Send Response
                        </button>
                        <button
                          type="button"
                          onClick={() => setReplyReviewId(null)}
                          className="border border-warm-sand text-stone-500 text-[10px] uppercase font-bold tracking-wider py-2 px-4 rounded-full cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  ) : (
                    /* Reply Call-To-Action */
                    <button
                      onClick={() => {
                        setReplyReviewId(rev.id);
                        setReplyText('');
                      }}
                      className="mt-3 text-[10px] uppercase tracking-wider font-bold text-luxury-gold-dark hover:text-studio-dark font-sans flex items-center gap-1 cursor-pointer"
                      id={`reply-initiate-${rev.id}`}
                    >
                      <PenTool className="w-3 h-3 text-luxury-gold" />
                      <span>Draft Response as Owner</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>

      {/* WALK-IN CREATION MODAL OVERLAY */}
      {showAddModal && (
        <div className="fixed inset-0 z-100 flex items-center justify-center bg-studio-dark/75 backdrop-blur-md p-4 animate-fade-in">
          <div className="bg-cream max-w-lg w-full p-6 sm:p-8 border border-warm-sand/30 shadow-2xl relative rounded-2xl">
            
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 text-studio-muted hover:text-studio-dark p-1"
            >
              <X className="w-5 h-5 text-luxury-gold" />
            </button>

            <span className="text-[9px] uppercase tracking-[0.25em] text-luxury-gold font-sans font-bold">Manual Scheduler</span>
            <h3 className="font-serif text-2xl font-light text-studio-dark mt-1 mb-6">
              Create <span className="italic text-luxury-gold-dark">Walk-In Booking</span>
            </h3>

            <form onSubmit={handleManualSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Full Name */}
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-studio-muted">Client Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Shalini"
                  value={manualName}
                  onChange={(e) => setManualName(e.target.value)}
                  className="bg-white border border-warm-sand focus:border-luxury-gold focus:outline-none py-3 px-4 text-xs font-sans rounded-xl"
                  id="walkin-input-name"
                />
              </div>

              {/* Contact phone */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-bold tracking-widest text-studio-muted">Contact Phone *</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 08374051174"
                  value={manualPhone}
                  onChange={(e) => setManualPhone(e.target.value)}
                  className="bg-white border border-warm-sand focus:border-luxury-gold focus:outline-none py-3 px-4 text-xs font-sans rounded-xl"
                  id="walkin-input-phone"
                />
              </div>

              {/* Service Selection */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-bold tracking-widest text-studio-muted">Treatment *</label>
                <select
                  value={manualServiceId}
                  onChange={(e) => setManualServiceId(e.target.value)}
                  className="bg-white border border-warm-sand focus:border-luxury-gold focus:outline-none py-3 px-4 text-xs font-sans rounded-xl"
                  id="walkin-input-service"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.id}>{s.name} (₹{s.price})</option>
                  ))}
                </select>
              </div>

              {/* Date selection */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-bold tracking-widest text-studio-muted">Date *</label>
                <input
                  type="date"
                  required
                  value={manualDate}
                  onChange={(e) => setManualDate(e.target.value)}
                  className="bg-white border border-warm-sand focus:border-luxury-gold focus:outline-none py-2.5 px-4 text-xs font-sans rounded-xl text-studio-charcoal"
                  id="walkin-input-date"
                />
              </div>

              {/* Time selection */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-bold tracking-widest text-studio-muted">Time Slot *</label>
                <select
                  value={manualTime}
                  onChange={(e) => setManualTime(e.target.value)}
                  className="bg-white border border-warm-sand focus:border-luxury-gold focus:outline-none py-3 px-4 text-xs font-sans rounded-xl text-studio-charcoal"
                >
                  <option value="09:00 AM">09:00 AM</option>
                  <option value="10:30 AM">10:30 AM</option>
                  <option value="12:00 PM">12:00 PM</option>
                  <option value="01:30 PM">01:30 PM</option>
                  <option value="03:00 PM">03:00 PM</option>
                  <option value="04:30 PM">04:30 PM</option>
                  <option value="06:00 PM">06:00 PM</option>
                  <option value="07:30 PM">07:30 PM</option>
                </select>
              </div>

              <div className="sm:col-span-2 flex justify-end gap-2.5 border-t border-warm-sand/40 pt-4 mt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="border border-warm-sand text-stone-500 hover:border-stone-400 py-3 px-5 text-xs font-sans uppercase tracking-widest font-semibold rounded-full"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-studio-dark text-white hover:bg-luxury-gold py-3 px-6 text-xs font-sans uppercase tracking-widest font-bold flex items-center gap-2 cursor-pointer rounded-full"
                  id="walkin-submit-btn"
                >
                  <Check className="w-4 h-4 text-gold-light" />
                  <span>Reserve & Confirm Walk-In</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
