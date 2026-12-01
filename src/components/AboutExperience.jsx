import React, { useState } from 'react';
import { Award, ArrowUpRight } from 'lucide-react';

const CHAPTERS = [
  {
    num: '01',
    title: 'THE 36-HOUR SIMMER',
    subtitle: 'Alchemy of Patience',
    metric: '87°C · 36 Hours',
    image: '/assets/noodle blue.png',
    accent: '#4CA4BA',
    desc: 'Our master broth is gently simmered for two continuous days with heritage duck, roasted aromatics, and imperial botanicals, yielding a clarity and velvet mouthfeel that honors dynastic culinary manuscripts.',
  },
  {
    num: '02',
    title: 'ARTISANAL WOK HEI',
    subtitle: 'The Breath of the Dragon',
    metric: '800°F · Cast Iron',
    image: '/assets/noodle red.png',
    accent: '#D95345',
    desc: 'Blasted over ferocious 800°F cast iron woks, each noodle stir-fry captures ephemeral smokiness, sealing in moisture, charred aromatics, and stone-ground Sichuan peppercorn oil.',
  },
  {
    num: '03',
    title: 'IMPERIAL DINING ROOM',
    subtitle: 'Unhurried Hospitality',
    metric: '24 Pleats · Hand-Folded',
    image: '/assets/momo 5.png',
    accent: '#E5B258',
    desc: 'An intimate lantern-lit dining room with hand-carved rosewood tables, bespoke Gongfu tea pairings, and front-row views of our noodle and dim sum artisans at work.',
  },
];

export default function AboutExperience({ onOpenReservation }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = CHAPTERS[activeIdx];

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
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/10 mb-14">
          <div className="max-w-2xl">
            <span className="text-xs tracking-[0.28em] text-amber-300/90 uppercase font-sans block mb-3">
              The Indomie Standard
            </span>
            <h2 className="font-oriental text-4xl sm:text-5xl lg:text-6xl text-[#F5EFEB] tracking-wide leading-tight">
              A HARMONY OF FIRE, BROTH & SERENITY
            </h2>
          </div>
          <p className="text-base sm:text-lg text-[#C8BCAF] font-serif-luxury max-w-md leading-relaxed">
            Born from century-old imperial recipes and refined for the modern epicurean,{' '}
            <strong className="text-amber-200 font-semibold">INDOMIE</strong> is where craft, fire, and hospitality converge.
          </p>
        </div>

        {/* Editorial Split-Screen Craft Ledger (replaces 3-card grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-24">
          {/* Left: Interactive Chapter List */}
          <div className="lg:col-span-6 divide-y divide-white/10 border-y border-white/10">
            {CHAPTERS.map((ch, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={ch.num}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`w-full text-left py-7 px-3 sm:px-5 transition-all duration-300 group relative ${
                    isActive ? 'bg-white/[0.03]' : 'hover:bg-white/[0.015]'
                  }`}
                >
                  {/* Active left gold bar */}
                  <span
                    className={`absolute left-0 top-0 bottom-0 w-[2px] transition-all duration-300 ${
                      isActive ? 'bg-amber-300 opacity-100' : 'opacity-0'
                    }`}
                  />

                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-oriental text-sm tracking-widest transition-colors ${
                          isActive ? 'text-amber-300' : 'text-white/30 group-hover:text-white/60'
                        }`}
                      >
                        {ch.num}
                      </span>
                      <div>
                        <span className="text-[11px] uppercase tracking-[0.22em] text-[#A89E92] font-sans block mb-1">
                          {ch.subtitle}
                        </span>
                        <h3
                          className={`font-oriental text-2xl sm:text-3xl tracking-wide transition-colors ${
                            isActive ? 'text-[#F5EFEB]' : 'text-[#A89E92] group-hover:text-[#EDE8DF]'
                          }`}
                        >
                          {ch.title}
                        </h3>
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`w-5 h-5 shrink-0 transition-all duration-300 ${
                        isActive
                          ? 'text-amber-300 translate-x-0 translate-y-0'
                          : 'text-white/20 -translate-x-1 translate-y-1 group-hover:text-white/50'
                      }`}
                    />
                  </div>

                  {/* Smoothly revealed description */}
                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      isActive ? 'max-h-40 opacity-100 mt-4' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="text-sm text-[#C4AF9A] leading-relaxed font-sans pl-9">
                      {ch.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Live Tactile Visual Stage */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center py-8 px-6 rounded-3xl border border-white/10 bg-black/35 backdrop-blur-md overflow-hidden min-h-[380px] sm:min-h-[430px]">
            <div
              className="absolute w-72 h-72 rounded-full blur-3xl opacity-25 transition-colors duration-700 pointer-events-none"
              style={{ backgroundColor: current.accent }}
            />

            <div className="relative z-10 flex flex-col items-center text-center">
              <span className="text-[11px] font-sans tracking-[0.28em] uppercase text-amber-300/90 mb-4">
                {current.metric}
              </span>

              <img
                key={current.image}
                src={current.image}
                alt={current.title}
                className="w-60 sm:w-72 h-60 sm:h-72 object-contain bowl-shadow transition-transform duration-700 hover:scale-105"
              />

              <p className="font-oriental text-xl text-[#F5EFEB] tracking-wider mt-4">
                {current.title}
              </p>
            </div>
          </div>
        </div>

        {/* Highlight Feature: The Artisanal Sauce & Condiment Craft */}
        <div className="relative rounded-3xl overflow-hidden border border-amber-300/20 bg-gradient-to-r from-amber-950/40 via-black/60 to-black/80 backdrop-blur-xl p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <span className="text-xs font-sans tracking-[0.25em] text-amber-300 uppercase block">
                The Sacred Alchemy
              </span>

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
