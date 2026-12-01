import React from 'react';
import { Flame, Clock, Award, Sparkles, Droplets, Compass } from 'lucide-react';

export default function AboutExperience({ onOpenReservation }) {
  const pillars = [
    {
      icon: Clock,
      title: 'The 36-Hour Simmer',
      subtitle: 'Alchemy of Patience',
      desc: 'Our master broth is gently simmered for two continuous days with heritage duck, roasted aromatics, and imperial botanicals, unlocking unparalleled velvety depth without heavy fats.',
      tag: 'Heritage Broth'
    },
    {
      icon: Flame,
      title: 'Artisanal Wok Hei',
      subtitle: 'The Breath of the Dragon',
      desc: 'Blasted over ferocious 800°F cast iron woks, each noodle stir-fry captures ephemeral smokiness, sealing in moisture, charred aromatics, and stone-ground Sichuan peppercorn oil.',
      tag: 'Master Technique'
    },
    {
      icon: Compass,
      title: 'Imperial Dining Room',
      subtitle: 'Unhurried Hospitality',
      desc: 'An intimate lantern-lit dining room with hand-carved rosewood tables, bespoke Gongfu tea pairings, and front-row views of our noodle artisans at work.',
      tag: 'Fine Dining'
    }
  ];

  return (
    <section id="experience" className="relative py-24 sm:py-32 bg-[#14171A] text-[#EDE8DF] overflow-hidden">
      {/* Subtle wood texture & grain background */}
      <div 
        className="absolute inset-0 opacity-10 bg-repeat pointer-events-none"
        style={{ backgroundImage: `url('/assets/wood.png')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#121417] via-transparent to-[#121417] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded-full border border-amber-300/30 bg-amber-950/30 text-amber-300 text-xs tracking-[0.25em] uppercase font-sans">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Indomie Standard</span>
          </div>

          <h2 className="font-oriental text-4xl sm:text-5xl lg:text-6xl text-[#F5EFEB] tracking-wide mb-6">
            A HARMONY OF FIRE, BROTH & SERENITY
          </h2>

          <p className="text-base sm:text-lg text-[#C8BCAF] leading-relaxed font-serif-luxury text-xl">
            Born from century-old imperial recipes and refined for the modern epicurean, 
            <strong className="text-amber-200 font-semibold"> INDOMIE</strong> is a premier Chinese noodle restaurant where craft, fire, and hospitality converge.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div 
                key={pillar.title}
                className="relative group p-8 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-amber-300/40 backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
              >
                {/* Subtle top indicator */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-amber-300 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-sans tracking-widest text-[#D4AF37] uppercase px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 whitespace-nowrap shrink-0">
                    {pillar.tag}
                  </span>
                </div>

                <span className="text-xs uppercase tracking-[0.25em] text-[#C4AF9A] font-sans block mb-1">
                  {pillar.subtitle}
                </span>

                <h3 className="font-oriental text-2xl text-[#F5EFEB] mb-3 group-hover:text-amber-300 transition-colors">
                  {pillar.title}
                </h3>

                <p className="text-sm text-[#A89E92] leading-relaxed font-sans">
                  {pillar.desc}
                </p>

                {/* Decorative corner accent */}
                <div className="absolute bottom-4 right-4 text-white/5 font-oriental text-3xl font-bold select-none group-hover:text-amber-300/10 transition-colors">
                  0{idx + 1}
                </div>
              </div>
            );
          })}
        </div>

        {/* Highlight Feature: The Artisanal Sauce & Condiment Craft */}
        <div className="relative rounded-3xl overflow-hidden border border-amber-300/20 bg-gradient-to-r from-amber-950/40 via-black/60 to-black/80 backdrop-blur-xl p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-sans tracking-[0.25em] text-amber-300 uppercase">
                <Droplets className="w-4 h-4" />
                <span>The Sacred Alchemy</span>
              </div>

              <h3 className="font-oriental text-3xl sm:text-4xl text-[#F5EFEB] leading-tight">
                HOUSE-FERMENTED TARE & CHILI OIL INFUSIONS
              </h3>

              <p className="text-sm sm:text-base text-[#C4AF9A] leading-relaxed font-sans">
                Every bowl at Indomie is accompanied by our signature condiment flights: ten-year barrel-aged Zhenjiang black vinegar, roasted Sichuan lantern chili crisps, cold-pressed scallion ginger oil, and sweet tamari glaze.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-3.5 rounded-xl bg-black/40 border border-white/10">
                  <span className="text-xs text-amber-300/80 font-sans block">Aging Time</span>
                  <span className="font-oriental text-xl text-white">10 Years</span>
                </div>
                <div className="p-3.5 rounded-xl bg-black/40 border border-white/10">
                  <span className="text-xs text-amber-300/80 font-sans block">Botanicals</span>
                  <span className="font-oriental text-xl text-white">28 Spices</span>
                </div>
                <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 col-span-2 sm:col-span-1">
                  <span className="text-xs text-amber-300/80 font-sans block">Origin</span>
                  <span className="font-oriental text-xl text-white">Kyoto-Sichuan</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onOpenReservation()}
                  className="px-8 py-3 rounded-full text-xs font-semibold tracking-widest uppercase btn-gold inline-flex items-center gap-2"
                >
                  <Award className="w-4 h-4" />
                  <span>Experience The Chef's Table</span>
                </button>
              </div>
            </div>

            {/* Sauce Dish Image Showcase */}
            <div className="relative flex items-center justify-center">
              <div className="absolute w-72 h-72 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
              <img
                src="/assets/sause.png"
                alt="Artisanal Sauce Presentation"
                className="relative z-10 w-full max-w-[480px] object-contain bowl-shadow transition-transform duration-700 hover:scale-105"
              />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
