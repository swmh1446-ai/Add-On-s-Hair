/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { SERVICES } from '../data';
import { Service, Booking } from '../types';
import { CalendarRange, Sparkles, Check, ChevronRight, ChevronLeft, CreditCard, Clock, User, Phone, Mail, FileText, CheckCircle2 } from 'lucide-react';

interface BookingFormProps {
  selectedService: Service | null;
  onNewBookingCreated: (booking: Booking) => void;
}

export default function BookingForm({ selectedService, onNewBookingCreated }: BookingFormProps) {
  // Multistep wizard: 1 = Service Select, 2 = Date-Time Select, 3 = Client Details
  const [step, setStep] = useState<1 | 2 | 3>(1);
  
  // States
  const [category, setCategory] = useState<'hair' | 'nails' | 'makeup' | 'packages'>('hair');
  const [chosenService, setChosenService] = useState<Service>(
    SERVICES.find(s => s.category === 'hair') || SERVICES[0]
  );
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
  const [clientName, setClientName] = useState<string>('');
  const [clientEmail, setClientEmail] = useState<string>('');
  const [clientPhone, setClientPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  
  // Confirmation state
  const [showCelebration, setShowCelebration] = useState<boolean>(false);
  const [recentBookingId, setRecentBookingId] = useState<string>('');

  // Handle passed selected service
  useEffect(() => {
    if (selectedService) {
      setChosenService(selectedService);
      setCategory(selectedService.category);
      setStep(1); // Reset to step 1 to see the selection clearly
    }
  }, [selectedService]);

  // Adjust chosen service list when category switches
  useEffect(() => {
    if (!selectedService || selectedService.category !== category) {
      const filtered = SERVICES.filter(s => s.category === category);
      if (filtered.length > 0) {
        setChosenService(filtered[0]);
      }
    }
  }, [category]);

  const timeSlots = [
    '09:00 AM', '10:30 AM', '12:00 PM', '01:30 PM', 
    '03:00 PM', '04:30 PM', '06:00 PM', '07:30 PM'
  ];

  // Quick helper dates generate
  const getNext7Days = () => {
    const dates = [];
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      
      const dayName = days[d.getDay()];
      const dateNum = d.getDate();
      const monthName = months[d.getMonth()];
      
      // ISO String format for machine readable (YYYY-MM-DD)
      const year = d.getFullYear();
      const monthStr = String(d.getMonth() + 1).padStart(2, '0');
      const dateStr = String(dateNum).padStart(2, '0');
      const isoDate = `${year}-${monthStr}-${dateStr}`;

      dates.push({
        iso: isoDate,
        dayName,
        dateNum,
        monthName,
        isToday: i === 0
      });
    }
    return dates;
  };

  const bookingDates = getNext7Days();

  // Validate Step 2 (Date/Time validation)
  const isDateTimeValuable = () => {
    return selectedDate && selectedTimeSlot;
  };

  // Validate Step 3 (Client Info validation)
  const isClientInfoValuable = () => {
    return (
      clientName.trim().length >= 2 &&
      clientPhone.trim().length >= 9 &&
      clientEmail.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)
    );
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isClientInfoValuable() || !isDateTimeValuable()) return;

    const ticketId = `ADD-${Math.floor(1000 + Math.random() * 9000)}`;

    const newBooking: Booking = {
      id: ticketId,
      clientName,
      clientEmail,
      clientPhone,
      serviceId: chosenService.id,
      serviceName: chosenService.name,
      serviceCategory: chosenService.category.charAt(0).toUpperCase() + chosenService.category.slice(1),
      date: selectedDate,
      time: selectedTimeSlot,
      notes: notes.trim() || undefined,
      status: 'Pending',
      totalPrice: chosenService.price,
      createdAt: new Date().toISOString()
    };

    onNewBookingCreated(newBooking);
    setRecentBookingId(ticketId);
    setShowCelebration(true);

    // Also reset form elements
    setSelectedDate('');
    setSelectedTimeSlot('');
    setClientName('');
    setClientEmail('');
    setClientPhone('');
    setNotes('');
    setStep(1);
  };

  return (
    <section 
      id="booking-section" 
      className="py-20 sm:py-28 bg-white border-b border-warm-sand/20 relative"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="font-sans text-[11px] uppercase tracking-[0.25em] text-luxury-gold font-semibold flex items-center gap-1">
            <CalendarRange className="w-3.5 h-3.5" />
            <span>Concierge Reservator</span>
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-studio-dark tracking-tight">
            Schedule <span className="font-serif italic font-normal text-luxury-gold-dark">Your Session</span>
          </h2>
          <div className="w-20 h-[1px] bg-luxury-gold mt-2" />
          <p className="font-sans font-light text-studio-muted text-sm sm:text-base max-w-lg mt-2">
            Reserve your appointment below. Enjoy signature herbal beverages and private dressing mirrors with any high-tier booking.
          </p>
        </div>

        {/* Wizard Multi-Step Progress Tracker */}
        <div className="flex justify-between items-center mb-10 max-w-md mx-auto">
          {[1, 2, 3].map((s) => (
            <React.Fragment key={s}>
              <button
                onClick={() => {
                  if (s < step) setStep(s as any);
                  else if (s === 2 && chosenService) setStep(2);
                }}
                disabled={s > step}
                className="flex flex-col items-center gap-2 cursor-pointer group disabled:cursor-not-allowed"
                id={`booking-step-indicator-${s}`}
              >
                <div 
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-sans font-semibold border-2 transition-all duration-300 ${
                    step === s
                      ? 'bg-studio-dark border-studio-dark text-gold-light'
                      : step > s
                      ? 'bg-luxury-gold border-luxury-gold text-white'
                      : 'bg-white border-warm-sand text-studio-muted'
                  }`}
                >
                  {step > s ? <Check className="w-4 h-4" /> : s}
                </div>
                <span className={`text-[10px] uppercase tracking-wider font-semibold font-sans ${step === s ? 'text-studio-dark' : 'text-studio-muted'}`}>
                  {s === 1 ? 'Service' : s === 2 ? 'Schedule' : 'Concierge'}
                </span>
              </button>
              {s < 3 && (
                <div className={`flex-1 h-[2px] mx-4 -mt-6 transition-all duration-300 ${step > s ? 'bg-luxury-gold' : 'bg-warm-sand/50'}`} />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* STEP 1: SERVICE CUSTOM SELECTION */}
        {step === 1 && (
          <div className="bg-cream/40 p-6 sm:p-10 border border-warm-sand/30 animate-fade-in rounded-2xl" id="booking-step-1">
            <h3 className="font-serif text-2xl font-light text-studio-dark mb-6">
              Step 1: Discover and <span className="italic">Choose Treatment</span>
            </h3>

            {/* Custom Category Quick Buttons */}
            <div className="grid grid-cols-4 gap-2 sm:gap-3 mb-8">
              {(['hair', 'nails', 'makeup', 'packages'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`text-[10px] sm:text-xs uppercase tracking-widest font-sans font-bold py-3.5 px-1 border transition-all duration-300 rounded-full ${
                    category === cat
                      ? 'bg-studio-dark text-gold-light border-studio-dark'
                      : 'bg-white text-studio-charcoal border-warm-sand/50 hover:border-luxury-gold'
                  }`}
                >
                  {cat === 'packages' ? 'Royal Package' : cat}
                </button>
              ))}
            </div>

            {/* Selected Category Service List Selection Cards */}
            <div className="flex flex-col gap-4 max-h-80 overflow-y-auto pr-1 border border-warm-sand/20 bg-white/50 p-3 mb-8 rounded-2xl">
              {SERVICES.filter(s => s.category === category).map((service) => (
                <div
                  key={service.id}
                  onClick={() => setChosenService(service)}
                  className={`p-4 border transition-all duration-300 cursor-pointer flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 rounded-xl ${
                    chosenService?.id === service.id
                      ? 'bg-cashmere/75 border-luxury-gold ring-1 ring-luxury-gold'
                      : 'bg-white border-warm-sand/40 hover:border-luxury-gold/50'
                  }`}
                  id={`booking-service-card-${service.id}`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-2.5 h-2.5 mt-1.5 rounded-full ${chosenService?.id === service.id ? 'bg-luxury-gold' : 'bg-warm-sand'}`} />
                    <div>
                      <h4 className="font-serif text-base font-bold text-studio-dark">{service.name}</h4>
                      <p className="font-sans font-light text-[11px] text-studio-muted line-clamp-1 max-w-md">{service.description}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 shrink-0 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-2 sm:pt-0 border-warm-sand/40">
                    <div className="flex flex-col items-start sm:items-end">
                      <span className="font-serif text-base font-semibold text-luxury-gold-dark">₹{service.price.toLocaleString()}</span>
                      <span className="text-[9px] font-sans text-studio-muted font-light">{service.duration}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Show Selected Details Summary */}
            {chosenService && (
              <div className="bg-white p-5 border border-warm-sand/50 flex flex-col justify-between sm:flex-row gap-5 items-start sm:items-center rounded-2xl">
                <div className="max-w-md">
                  <span className="text-[9px] uppercase tracking-widest text-luxury-gold-dark font-sans font-bold">Current Target Selection</span>
                  <h4 className="font-serif text-lg font-bold text-studio-dark">{chosenService.name}</h4>
                  <p className="font-sans text-xs font-light text-studio-charcoal mt-1 line-clamp-2 leading-relaxed">{chosenService.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-full sm:w-auto shrink-0 bg-studio-dark hover:bg-luxury-gold text-white text-xs uppercase tracking-widest font-bold py-4 px-8 transition-colors flex items-center justify-center gap-2 rounded-full"
                  id="booking-next-to-step-2"
                >
                  <span>Lock Treatment</span>
                  <ChevronRight className="w-4 h-4 text-gold-light" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* STEP 2: DATE & TIME SELECTION */}
        {step === 2 && (
          <div className="bg-cream/40 p-6 sm:p-10 border border-warm-sand/30 animate-fade-in rounded-2xl" id="booking-step-1">
            <h3 className="font-serif text-2xl font-light text-studio-dark mb-6">
              Step 2: Reserve Your <span className="italic">Calendar Slot</span>
            </h3>

            {/* Calendar Day Picker Columns */}
            <p className="text-[11px] uppercase tracking-wider font-bold text-studio-muted mb-3 font-sans">Pick A Date</p>
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2.5 mb-8">
              {bookingDates.map((item) => (
                <button
                  key={item.iso}
                  type="button"
                  onClick={() => setSelectedDate(item.iso)}
                  className={`p-3.5 border transition-all duration-300 flex flex-col items-center justify-center rounded-xl cursor-pointer ${
                    selectedDate === item.iso
                      ? 'bg-studio-dark border-studio-dark text-gold-light shadow-md'
                      : 'bg-white border-warm-sand hover:border-luxury-gold text-studio-charcoal'
                  }`}
                  id={`booking-date-${item.iso}`}
                >
                  <span className="text-[8px] uppercase tracking-widest text-studio-muted font-semibold group-hover:text-studio-dark">
                    {item.dayName}
                  </span>
                  <span className="text-lg font-serif font-bold mt-1.5 leading-none">
                    {item.dateNum}
                  </span>
                  <span className="text-[8px] tracking-wider text-studio-charcoal font-light mt-1.5">
                    {item.monthName}
                  </span>
                </button>
              ))}
            </div>

            {/* Time Slots Selection columns */}
            <p className="text-[11px] uppercase tracking-wider font-bold text-studio-muted mb-3 font-sans">Pick A Time Slot</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
              {timeSlots.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedTimeSlot(slot)}
                  className={`py-3 px-2 border text-center text-xs font-sans tracking-wide transition-all duration-300 flex items-center justify-center gap-1.5 rounded-xl cursor-pointer ${
                    selectedTimeSlot === slot
                      ? 'bg-luxury-gold border-luxury-gold text-white font-bold'
                      : 'bg-white border-warm-sand hover:border-luxury-gold text-studio-charcoal'
                  }`}
                  id={`booking-time-${slot.replace(' ', '-')}`}
                >
                  <Clock className="w-3.5 h-3.5 opacity-70" />
                  <span>{slot}</span>
                </button>
              ))}
            </div>

            {/* Navigation back and further buttons */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-warm-sand/40 pt-6">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-full sm:w-auto border border-warm-sand hover:border-studio-dark py-3.5 px-6 text-xs uppercase tracking-widest font-sans font-bold text-studio-muted hover:text-studio-dark flex items-center justify-center gap-1.5 transition-colors rounded-full"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Modify Treatment</span>
              </button>
              
              <button
                type="button"
                onClick={() => setStep(3)}
                disabled={!isDateTimeValuable()}
                className="w-full sm:w-auto bg-studio-dark hover:bg-luxury-gold text-white disabled:bg-warm-sand disabled:text-studio-muted disabled:border-warm-sand disabled:cursor-not-allowed py-4 px-8 text-xs uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-2 rounded-full"
                id="booking-next-to-step-3"
              >
                <span>Continue to Guest Details</span>
                <ChevronRight className="w-4 h-4 text-gold-light" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: CLIENT GUEST DETAILS VIEW */}
        {step === 3 && (
          <form 
            onSubmit={handleBookingSubmit} 
            className="bg-cream/40 p-6 sm:p-10 border border-warm-sand/30 animate-fade-in rounded-2xl"
            id="booking-step-3"
          >
            <h3 className="font-serif text-2xl font-light text-studio-dark mb-6">
              Step 3: Secure Your <span className="italic">Personal Guest Card</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {/* Full Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-bold tracking-widest text-studio-muted flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-luxury-gold" />
                  <span>Your Full Name *</span>
                </label>
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Priya Sharma"
                  className="bg-white border border-warm-sand/80 focus:border-luxury-gold focus:outline-none py-3.5 px-4 text-sm font-sans placeholder-stone-400 font-light rounded-xl transition-all duration-300"
                  id="booking-input-name"
                />
              </div>

              {/* Phone Num */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-bold tracking-widest text-studio-muted flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-luxury-gold" />
                  <span>Hyderabad Contact Number *</span>
                </label>
                <input
                  type="text"
                  required
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  placeholder="e.g. 08374051174"
                  className="bg-white border border-warm-sand/80 focus:border-luxury-gold focus:outline-none py-3.5 px-4 text-sm font-sans placeholder-stone-400 font-light rounded-xl transition-all duration-300"
                  id="booking-input-phone"
                />
              </div>

              {/* Email Address */}
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-studio-muted flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-luxury-gold" />
                  <span>Your Email Address * (For Confirmation)</span>
                </label>
                <input
                  type="email"
                  required
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="e.g. guest@luxestudio.com"
                  className="bg-white border border-warm-sand/80 focus:border-luxury-gold focus:outline-none py-3.5 px-4 text-sm font-sans placeholder-stone-400 font-light rounded-xl transition-all duration-300"
                  id="booking-input-email"
                />
              </div>

              {/* Special Hair or Nail Notes */}
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-studio-muted flex items-center gap-1">
                  <FileText className="w-3.5 h-3.5 text-luxury-gold" />
                  <span>Special Stylist Instructions / Personal Care requests</span>
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Sensitive scalp, request natural oils | Request Rose Gold color accents..."
                  className="bg-white border border-warm-sand/80 focus:border-luxury-gold focus:outline-none py-3 px-4 text-sm font-sans placeholder-stone-400 font-light rounded-xl transition-all duration-300"
                />
              </div>
            </div>

            {/* Mini Summary Pane */}
            <div className="bg-cashmere p-5 border border-warm-sand/50 rounded-2xl mb-8 flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center">
              <div>
                <p className="text-[8px] uppercase tracking-widest text-luxury-gold-dark font-bold">Summary Confirmation</p>
                <h4 className="font-serif text-base font-bold text-studio-dark mt-1">{chosenService.name}</h4>
                <p className="font-sans text-[11px] text-studio-charcoal mt-1">
                  Reserved for <span className="font-semibold text-studio-dark">{selectedDate}</span> at <span className="font-semibold text-studio-dark">{selectedTimeSlot}</span>
                </p>
              </div>
              <div className="flex flex-col items-start sm:items-end shrink-0">
                <span className="font-serif text-lg font-light text-studio-dark flex items-center gap-1">
                  <CreditCard className="w-4 h-4 text-luxury-gold" />
                  <span>₹{chosenService.price.toLocaleString()}</span>
                </span>
                <span className="text-[9px] uppercase font-sans text-studio-muted font-semibold mt-0.5">Pay Post-Treatment</span>
              </div>
            </div>

            {/* Back or submit */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-full sm:w-auto border border-warm-sand hover:border-studio-dark py-3.5 px-6 text-xs uppercase tracking-widest font-sans font-bold text-studio-muted hover:text-studio-dark flex items-center justify-center gap-1.5 transition-colors rounded-full"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Adjust Schedule</span>
              </button>
              
              <button
                type="submit"
                disabled={!isClientInfoValuable()}
                className="w-full sm:w-auto bg-luxury-gold hover:bg-luxury-gold-dark text-white disabled:bg-warm-sand disabled:text-studio-muted disabled:border-warm-sand disabled:cursor-not-allowed py-4.5 px-10 text-xs uppercase tracking-widest font-bold transition-all shadow-lg flex items-center justify-center gap-2 rounded-full cursor-pointer"
                id="booking-submit-final"
              >
                <Sparkles className="w-4 h-4 text-white" />
                <span>Confirm Luxury Booking</span>
              </button>
            </div>
          </form>
        )}

      </div>

      {/* CONFIRMATION OVERLAY MODAL */}
      {showCelebration && (
        <div className="fixed inset-0 z-100 flex items-center justify-center bg-studio-dark/85 backdrop-blur-md p-4 animate-fade-in">
          <div className="bg-cream max-w-md w-full p-8 border border-warm-sand/30 shadow-2xl relative text-center flex flex-col items-center">
            
            <div className="w-16 h-16 bg-luxury-gold text-white rounded-full flex items-center justify-center mb-6 animate-bounce shadow-lg">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <span className="text-[10px] uppercase tracking-[0.25em] text-luxury-gold-dark font-sans font-bold">Reservation Completed</span>
            
            <h3 className="font-serif text-3xl font-light text-studio-dark mt-2 tracking-tight">
              Booking <span className="italic text-luxury-gold-dark">Confirmed</span>
            </h3>

            <p className="font-sans font-light text-studio-charcoal text-xs sm:text-sm leading-relaxed mt-4">
              Premium space reserved under identity <span className="font-semibold text-studio-dark">{clientName}</span>. Your unique studio beauty voucher ID is preserved.
            </p>

            {/* Ticket Card representation */}
            <div className="bg-white border border-dashed border-warm-sand p-4 w-full my-6 font-mono text-xs flex justify-between items-center text-studio-charcoal">
              <div className="text-left">
                <p className="uppercase tracking-widest text-[9px] font-sans font-bold text-stone-400">Treatment Ticket</p>
                <p className="font-sans font-bold text-stone-700 clamp-1 mt-0.5">{chosenService.name}</p>
                <p className="text-[10px] text-stone-500 mt-1">{selectedDate} • {selectedTimeSlot}</p>
              </div>
              <div className="text-right border-l border-warm-sand pl-4 shrink-0">
                <p className="text-[9px] uppercase tracking-widest font-sans font-bold text-stone-400">Pass-ID</p>
                <p className="font-bold text-luxury-gold-dark text-sm mt-0.5">{recentBookingId}</p>
              </div>
            </div>

            <p className="text-[10px] text-studio-muted max-w-xs leading-relaxed font-sans font-light">
              No deposit is required online. If your plans fluctuate, please call our studio desk directly at <a href="tel:08374051174" className="underline font-semibold text-studio-dark">08374051174</a>.
            </p>

            <button
              onClick={() => {
                setShowCelebration(false);
                setRecentBookingId('');
              }}
              className="w-full bg-studio-dark text-white hover:bg-luxury-gold font-sans text-xs uppercase tracking-widest font-bold py-3.5 mt-6 transition-all"
            >
              Back to Showroom
            </button>
          </div>
        </div>
      )}

    </section>
  );
}
