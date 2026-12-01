import React, { useState } from 'react';
import { DISHES } from '../data/dishes';
import { Flame, Sparkles, Plus, Check, ArrowRight, Eye } from 'lucide-react';

export default function ProductsMenu({ onSelectDish, onOpenReservation }) {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [hoveredDish, setHoveredDish] = useState(null);

  const categories = [
    { key: 'ALL', label: 'All Creations' },
    { key: 'RAMEN', label: 'Imperial Ramen' },
    { key: 'DIMSUM', label: 'Dim Sum' },
    { key: 'CRISP', label: 'Crispy Bites' },
  ];

  const filteredDishes = DISHES.filter(dish => {
    if (activeCategory === 'ALL') return true;
    if (activeCategory === 'RAMEN') return dish.id.includes('soupy') || dish.id.includes('spicy') || dish.id.includes('freshy');
    if (activeCategory === 'DIMSUM') return dish.id.includes('momos');
    if (activeCategory === 'CRISP') return dish.id.includes('fries');
    return true;
  });

  return (
    <section id="menu" className="relative py-28 sm:py-36 bg-[#0E1012] text-[#EDE8DF] overflow-hidden">
      
      {/* Decorative ambient gradients */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-red-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-white/10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded-full border border-amber-300/30 bg-black/40 text-amber-300 text-xs tracking-[0.25em] uppercase font-sans">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Curated Epicurean Menu</span>
            </div>
            <h2 className="font-oriental text-4xl sm:text-5xl lg:text-6xl text-[#F5EFEB] tracking-wide">
              THE IMPERIAL COLLECTION
            </h2>
            <p className="text-[#A89E92] font-serif-luxury text-xl mt-2 max-w-xl">
              Five signature culinary creations, hand-crafted to order in limited daily batches.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap lg:flex-nowrap gap-2 shrink-0">
            {categories.map(cat => (
              <button
                key={cat.key}
                onClick={() => {
                  setActiveCategory(cat.key);
                }}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 whitespace-nowrap ${
                  activeCategory === cat.key
                    ? 'btn-gold shadow-lg'
                    : 'bg-white/5 hover:bg-white/10 text-[#C4AF9A] border border-white/10'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dish Showcase Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDishes.map((dish) => {
            return (
              <div
                key={dish.id}
                onMouseEnter={() => setHoveredDish(dish.id)}
                onMouseLeave={() => setHoveredDish(null)}
                className="group relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 border border-white/10 hover:border-amber-400/40 bg-gradient-to-b from-[#181B1F] to-[#121417] shadow-xl hover:shadow-[0_20px_40px_rgba(0,0,0,0.8)] overflow-hidden"
              >
                {/* Background Color Glow */}
                <div 
                  className="absolute -top-20 -right-20 w-52 h-52 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity"
                  style={{ backgroundColor: dish.accentColor }}
                />

                {/* Top Card Info */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-sans tracking-[0.2em] uppercase text-amber-300/80 px-2.5 py-1 rounded-full bg-white/5 border border-white/10">
                      {dish.category}
                    </span>
                    <span className="font-oriental text-2xl text-amber-200">
                      {dish.price}
                    </span>
                  </div>

                  <h3 className="font-oriental text-3xl text-[#F5EFEB] group-hover:text-amber-300 transition-colors">
                    {dish.subtitle} {dish.name}
                  </h3>

                  {/* Spice Rating */}
                  <div className="flex items-center gap-1.5 mt-2 h-5">
                    <span className="text-[11px] font-sans uppercase tracking-wider text-[#9E9283] mr-1">
                      Spice Level:
                    </span>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Flame
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < dish.spiceLevel 
                            ? 'text-red-500 fill-red-500' 
                            : 'text-white/20'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Center Bowl Showcase with 3D floating animation on hover */}
                <div className="relative py-8 flex items-center justify-center">
                  <div 
                    className="absolute inset-0 m-auto w-48 h-48 rounded-full blur-2xl opacity-20 transition-all duration-500 group-hover:opacity-60 pointer-events-none"
                    style={{ backgroundColor: dish.accentColor }}
                  />
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="relative z-10 w-56 sm:w-64 h-56 sm:h-64 object-contain mx-auto bowl-shadow transition-transform duration-700 ease-out group-hover:scale-110 group-hover:-rotate-3"
                  />
                </div>

                {/* Description & Tasting Tags */}
                <div>
                  <p className="text-xs sm:text-sm text-[#A89E92] leading-relaxed mb-4 font-sans line-clamp-2">
                    {dish.tagline}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {dish.tastingNotes.slice(0, 3).map((note) => (
                      <span
                        key={note}
                        className="text-[10px] tracking-wider uppercase font-sans px-2.5 py-1 rounded-md bg-white/5 text-[#D4AF37] border border-amber-400/20"
                      >
                        {note}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/10">
                    <button
                      onClick={() => onSelectDish(dish)}
                      className="px-3 py-2 rounded-xl text-xs uppercase font-semibold tracking-wider border border-white/10 hover:border-amber-300 bg-white/5 hover:bg-white/10 text-[#EDE8DF] transition-all flex items-center justify-center gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Details</span>
                    </button>

                    <button
                      onClick={() => onOpenReservation(dish)}
                      className="px-3 py-2 rounded-xl text-xs uppercase font-semibold tracking-wider btn-gold flex items-center justify-center gap-1.5"
                    >
                      <span>Reserve</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
