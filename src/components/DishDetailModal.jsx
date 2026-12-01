import React from 'react';
import { X, Sparkles, Flame, Clock, Wine, Check, ArrowRight, Heart } from 'lucide-react';

export default function DishDetailModal({ dish, onClose, onOpenReservation }) {
  if (!dish) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl animate-in fade-in duration-300">
      
      {/* Backdrop click */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Card */}
      <div 
        className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/10 bg-[#16191D] shadow-[0_25px_60px_rgba(0,0,0,0.9)] p-6 sm:p-10 flex flex-col justify-between"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close Dish Details"
          className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 transition-all z-20"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          {/* Left: Dish Visual with Aura */}
          <div className="relative flex flex-col items-center justify-center py-6">
            <div 
              className="absolute w-72 h-72 rounded-full blur-3xl opacity-30"
              style={{ backgroundColor: dish.accentColor }}
            />
            <img
              src={dish.image}
              alt={dish.name}
              className="relative z-10 w-72 sm:w-80 object-contain bowl-shadow"
            />
            <div className="mt-4 flex items-center gap-2">
              <span className="font-oriental text-3xl text-amber-300 font-bold">
                {dish.price}
              </span>
              <span className="text-xs text-[#A89E92] font-sans">
                / Imperial Tasting Serving
              </span>
            </div>
          </div>

          {/* Right: Story, Ingredients & Pairing */}
          <div className="space-y-6">
            <div>
              <span className="text-xs font-sans tracking-[0.25em] text-amber-300 uppercase block mb-1">
                {dish.subtitle} CULINARY CREATION
              </span>
              <h3 className="font-oriental text-3xl sm:text-4xl text-[#F5EFEB]">
                {dish.name}
              </h3>
              <p className="text-sm text-[#C8BCAF] font-sans mt-2 leading-relaxed">
                {dish.tagline}
              </p>
            </div>

            {/* Chef Quote */}
            <div className="p-4 rounded-xl bg-black/40 border-l-2 border-amber-400">
              <p className="text-xs sm:text-sm font-serif-luxury italic text-[#E5DACE]">
                "{dish.chefQuote}"
              </p>
              <span className="text-[10px] text-amber-300/80 font-sans uppercase tracking-widest block mt-2">
                — Master Chef Lin Chen
              </span>
            </div>

            {/* Artisanal Ingredients */}
            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] text-white/60 font-sans mb-3 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Components & Preparation</span>
              </h4>
              <ul className="space-y-2">
                {dish.ingredients.map((ing, i) => (
                  <li key={i} className="text-xs text-[#EDE8DF]/90 font-sans flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-amber-300 shrink-0 mt-0.5" />
                    <span>{ing}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pairing */}
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
              <Wine className="w-5 h-5 text-amber-300 shrink-0" />
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#A89E92] font-sans block">
                  Sommelier Pairing Suggestion
                </span>
                <span className="text-xs font-medium text-white font-sans">
                  {dish.pairing}
                </span>
              </div>
            </div>

            {/* Action */}
            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={() => {
                  onClose();
                  onOpenReservation(dish);
                }}
                className="flex-1 py-3 rounded-full text-xs font-semibold tracking-widest uppercase btn-gold flex items-center justify-center gap-2"
              >
                <span>Reserve Table for this Dish</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
