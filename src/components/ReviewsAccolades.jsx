import React from 'react';
import { REVIEWS } from '../data/dishes';
import { Star, Award, Quote } from 'lucide-react';

export default function ReviewsAccolades() {
  return (
    <section id="reviews" className="relative py-28 sm:py-36 bg-[#0E1012] text-[#EDE8DF] overflow-hidden">
      
      {/* Decorative center ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-amber-500/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded-full border border-amber-300/30 bg-black/40 text-amber-300 text-xs tracking-[0.25em] uppercase font-sans">
            <Award className="w-3.5 h-3.5" />
            <span>Critically Acclaimed</span>
          </div>
          <h2 className="font-oriental text-4xl sm:text-5xl lg:text-6xl text-[#F5EFEB] tracking-wide mb-4">
            ECHOES FROM THE WORLD'S PALATES
          </h2>
          <p className="text-[#A89E92] font-serif-luxury text-xl">
            Honored with worldwide recognition for preserving ancient culinary heritage with five-star sanctuary hospitality.
          </p>
        </div>

        {/* Reviews Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review, i) => (
            <div
              key={i}
              className="relative p-8 rounded-3xl bg-gradient-to-b from-[#181B1F] to-[#121417] border border-white/10 hover:border-amber-400/30 transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between shadow-xl"
            >
              <div>
                {/* 5 Stars */}
                <div className="flex items-center gap-1 mb-6 text-amber-400">
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <Quote className="w-8 h-8 text-amber-300/20 mb-4" />

                <p className="text-sm sm:text-base text-[#D4C8B8] font-serif-luxury text-lg leading-relaxed italic mb-8">
                  "{review.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-white/10">
                <h4 className="font-oriental text-lg text-[#F5EFEB]">
                  {review.author}
                </h4>
                <span className="text-xs text-amber-300/80 font-sans tracking-wider uppercase block mt-0.5">
                  {review.location}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Brand Seals row */}
        <div className="mt-16 pt-12 border-t border-white/10 flex flex-wrap items-center justify-around gap-8 opacity-60 filter grayscale hover:grayscale-0 transition-all">
          <div className="flex items-center gap-2 font-oriental text-lg tracking-widest text-white/80">
            ★ MICHELIN GUIDE 2026
          </div>
          <div className="flex items-center gap-2 font-oriental text-lg tracking-widest text-white/80">
            ★ RELAIS & CHÂTEAUX
          </div>
          <div className="flex items-center gap-2 font-oriental text-lg tracking-widest text-white/80">
            ★ WORLD'S 50 BEST RESTAURANTS
          </div>
          <div className="flex items-center gap-2 font-oriental text-lg tracking-widest text-white/80">
            ★ ARCHITECTURAL DIGEST SANCTUARY
          </div>
        </div>

      </div>
    </section>
  );
}
