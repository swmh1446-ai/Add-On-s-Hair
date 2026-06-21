/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Star, MessageSquareCode, Check, Send, Sparkles } from 'lucide-react';
import { Review } from '../types';

interface ReviewsProps {
  reviews: Review[];
  onNewReviewCreated: (review: Review) => void;
}

export default function Reviews({ reviews, onNewReviewCreated }: ReviewsProps) {
  const [clientName, setClientName] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState('');
  const [serviceCategory, setServiceCategory] = useState<'Hair' | 'Nails' | 'Makeup' | 'All-in-One'>('Hair');
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !comment.trim()) return;

    const newReview: Review = {
      id: `r-user-${Math.floor(Math.random() * 10000)}`,
      clientName: clientName.trim(),
      rating,
      comment: comment.trim(),
      serviceCategory,
      date: new Date().toISOString().split('T')[0],
      approved: true // Auto approved for frontend simulation!
    };

    onNewReviewCreated(newReview);
    setClientName('');
    setRating(5);
    setComment('');
    setServiceCategory('Hair');
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
    }, 4000);
  };

  // Compute stats on fly
  const totalReviewsCount = 222 + (reviews.length - 4); // base 222 reviews plus new ones!
  
  // Custom smart calculation
  const totalSumOfRatings = (222 * 4.90) + reviews.slice(4).reduce((acc, curr) => acc + curr.rating, 0);
  const averageRating = (totalSumOfRatings / totalReviewsCount).toFixed(2);

  return (
    <section 
      id="reviews-section" 
      className="py-20 sm:py-28 bg-white border-b border-warm-sand/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="font-sans text-[11px] uppercase tracking-[0.25em] text-luxury-gold font-semibold flex items-center gap-1">
            <MessageSquareCode className="w-3.5 h-3.5" />
            <span>Salon Appreciations</span>
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-studio-dark tracking-tight">
            Client <span className="font-serif italic font-normal text-luxury-gold-dark">Feedback & Love</span>
          </h2>
          <div className="w-20 h-[1px] bg-luxury-gold mt-2" />
          <p className="font-sans font-light text-studio-muted text-sm sm:text-base max-w-2xl mt-2 leading-relaxed">
            Discover why our clients award us a glowing near-flawless rating. We strive to provide a relaxed, upscale environment of absolute trust first.
          </p>
        </div>

        {/* Breakdown dashboard stats & Submission Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          
          {/* Left Column Stats Box (4.9 rating summary) */}
          <div className="lg:col-span-4 bg-cream/40 border border-warm-sand/40 p-6 sm:p-8 flex flex-col items-center text-center rounded-2xl">
            <span className="text-[10px] uppercase font-sans tracking-[0.2em] font-semibold text-studio-muted mb-2">Google Verified Salon</span>
            
            <div className="flex items-baseline gap-1 mt-1 justify-center">
              <span className="font-serif text-6xl font-light text-studio-dark">{averageRating}</span>
              <span className="text-xl text-luxury-gold font-sans font-normal">/ 5</span>
            </div>

            {/* Stars rendering */}
            <div className="flex gap-1 my-3 justify-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-5 h-5 fill-luxury-gold text-luxury-gold" />
              ))}
            </div>

            <p className="text-xs uppercase font-semibold font-sans tracking-widest text-studio-charcoal mt-1">
              Based on {totalReviewsCount} Client Ratings
            </p>

            <div className="w-full border-t border-warm-sand/50 my-6" />

            {/* Simulated Star Percentage Bars */}
            <div className="w-full flex flex-col gap-2 font-sans text-[11px] text-studio-charcoal">
              <div className="flex justify-between items-center">
                <span className="font-medium shrink-0 w-12 text-left">5 Stars</span>
                <div className="flex-1 bg-warm-sand/40 h-2 mx-3 rounded-full overflow-hidden">
                  <div className="bg-luxury-gold h-full w-[94%]" />
                </div>
                <span className="text-studio-muted font-light w-8 text-right">94%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-medium shrink-0 w-12 text-left">4 Stars</span>
                <div className="flex-1 bg-warm-sand/40 h-2 mx-3 rounded-full overflow-hidden">
                  <div className="bg-luxury-gold h-full w-[5%]" />
                </div>
                <span className="text-studio-muted font-light w-8 text-right">5%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-medium shrink-0 w-12 text-left">3 Stars</span>
                <div className="flex-1 bg-warm-sand/40 h-2 mx-3 rounded-full overflow-hidden">
                  <div className="bg-luxury-gold h-full w-[1%]" />
                </div>
                <span className="text-studio-muted font-light w-8 text-right">1%</span>
              </div>
              <div className="flex items-center text-[10px] text-studio-muted font-light py-2 justify-center italic mt-1">
                <Check className="w-3.5 h-3.5 text-luxury-gold mr-1" />
                <span>100% genuine customer reviews</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Review Submission Form */}
          <div className="lg:col-span-8 bg-cream/40 border border-warm-sand/40 p-6 sm:p-8 relative rounded-2xl">
            <h3 className="font-serif text-xl sm:text-2xl font-light text-studio-dark mb-4">
              Share Your <span className="italic">Cosmetic Journey</span>
            </h3>
            
            <form onSubmit={handleSubmitReview} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Full Name */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] uppercase font-bold tracking-widest text-studio-muted">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Shalini Reddy"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="bg-white border border-warm-sand focus:border-luxury-gold focus:outline-none py-3 px-4 text-xs font-sans placeholder-stone-400 font-light rounded-xl transition-all"
                  id="review-input-name"
                />
              </div>

              {/* Service Cat Selector */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] uppercase font-bold tracking-widest text-studio-muted">Service Division</label>
                <select
                  value={serviceCategory}
                  onChange={(e) => setServiceCategory(e.target.value as any)}
                  className="bg-white border border-warm-sand focus:border-luxury-gold focus:outline-none py-3 px-4 text-xs font-sans text-studio-charcoal rounded-xl transition-all"
                  id="review-input-category"
                >
                  <option value="Hair">Hair Styling / Color</option>
                  <option value="Nails">Nail Extensions / Mani-Pedi</option>
                  <option value="Makeup">Makeup Art / HD Airbrush</option>
                  <option value="All-in-One">All-in-One Package</option>
                </select>
              </div>

              {/* Interactive Star Picker */}
              <div className="sm:col-span-2 flex flex-row items-center gap-4 py-2 border-y border-warm-sand/30 my-1 justify-between">
                <span className="text-[10px] uppercase font-bold tracking-widest text-studio-muted">Rate Your Studio Experience:</span>
                <div className="flex gap-1.5" id="interactive-star-picker">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(null)}
                      className="p-1 cursor-pointer transition-transform hover:scale-115 focus:outline-none"
                    >
                      <Star 
                        className={`w-6 h-6 transition-colors ${
                          (hoverRating !== null ? star <= hoverRating : star <= rating)
                            ? 'fill-luxury-gold text-luxury-gold'
                            : 'text-stone-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Comments Textarea */}
              <div className="sm:col-span-2 flex flex-col gap-1">
                <label className="text-[10px] uppercase font-bold tracking-widest text-studio-muted">Your Review Comment</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Honest words regarding hygiene, styling expertise, and client care..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="bg-white border border-warm-sand focus:border-luxury-gold focus:outline-none py-3 px-4 text-xs font-sans placeholder-stone-400 font-light rounded-xl transition-all"
                  id="review-input-comment"
                />
              </div>

              {/* Success Notification Alert */}
              {showSuccess && (
                <div className="sm:col-span-2 bg-studio-dark border-l-4 border-luxury-gold p-4 text-white flex items-center justify-between animate-fade-in">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-luxury-gold animate-bounce" />
                    <span className="text-xs font-sans font-semibold">Your luxury review has been published directly below!</span>
                  </div>
                  <Check className="w-4 h-4 text-luxury-gold" />
                </div>
              )}

              {/* Submit CTA */}
              <div className="sm:col-span-2 flex justify-end">
                <button
                  type="submit"
                  className="bg-studio-dark text-white hover:bg-luxury-gold text-xs font-sans uppercase tracking-widest font-semibold py-3.5 px-8 transition-all flex items-center gap-2 justify-center w-full sm:w-auto rounded-full cursor-pointer"
                  id="review-submit-btn"
                >
                  <Send className="w-3.5 h-3.5 text-gold-light" />
                  <span>Submit Salon Review</span>
                </button>
              </div>

            </form>
          </div>

        </div>

        {/* Grid showing reviews list */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="testimonials-list-grid">
          {reviews.filter(r => r.approved).map((rev) => (
            <div 
              key={rev.id}
              className="border border-warm-sand/40 p-6 bg-cream/20 flex flex-col justify-between hover:shadow-lg transition-shadow rounded-2xl"
            >
              <div>
                {/* Meta details */}
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-serif text-base font-bold text-studio-dark">{rev.clientName}</h4>
                    <span className="text-[9px] uppercase tracking-wide text-luxury-gold-dark font-sans font-semibold font-bold">
                      Category: {rev.serviceCategory}
                    </span>
                  </div>
                  
                  <span className="text-[10px] text-studio-muted font-sans font-light">
                    {rev.date}
                  </span>
                </div>

                {/* Stars bar */}
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-luxury-gold text-luxury-gold' : 'text-stone-300'}`} 
                    />
                  ))}
                </div>

                {/* Comment text */}
                <p className="font-sans font-light italic text-studio-charcoal text-xs leading-relaxed">
                  "{rev.comment}"
                </p>
              </div>

              {/* Studio Desk Response if exists */}
              {rev.reply && (
                <div className="mt-6 bg-cream border-l-2 border-luxury-gold p-3 shrink-0 rounded-xl">
                  <span className="text-[8px] uppercase tracking-widest text-studio-muted font-bold block">
                    Response from Studio Desk
                  </span>
                  <p className="font-sans font-normal text-studio-charcoal text-[11px] leading-relaxed mt-1">
                    {rev.reply}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
