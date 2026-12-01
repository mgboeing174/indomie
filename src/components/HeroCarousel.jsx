import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { DISHES } from '../data/dishes';

export default function HeroCarousel({ onSelectDish, onOpenReservation }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);
  const containerRef = useRef(null);

  const activeDish = DISHES[activeIndex];
  const isLightBg = Boolean(activeDish.isLightBg);

  const goToDish = (index) => {
    if (index === activeIndex) return;
    const newIdx = (index + DISHES.length) % DISHES.length;
    setActiveIndex(newIdx);
  };

  const nextDish = () => goToDish(activeIndex + 1);
  const prevDish = () => goToDish(activeIndex - 1);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') nextDish();
      if (e.key === 'ArrowLeft') prevDish();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (diff > 50) nextDish();
    else if (diff < -50) prevDish();
    setTouchStartX(null);
  };

  // Figma-proportioned wheel geometry:
  // Wooden U-arc hangs from top center so all 5 bowls sit cleanly along the ring
  // and the bottom center bowl sits clearly above "SHOYU <NAME>" and chopsticks.
  const ANGLE_STEP = 38;
  const WHEEL_RADIUS = 365;
  const RING_SIZE = 940;
  const RING_CENTER_TOP = -240; // Center of the circle relative to the wheel stage top

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen flex flex-col items-center justify-between overflow-hidden select-none pt-16 sm:pt-20 pb-6 sm:pb-8"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Dynamic Backgrounds with Smooth Crossfade */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {DISHES.map((dish, idx) => (
          <div
            key={dish.id}
            className="absolute inset-0 bg-cover bg-center transition-opacity duration-700 ease-in-out"
            style={{
              backgroundImage: `url('${dish.background}')`,
              opacity: idx === activeIndex ? 1 : 0,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/35 mix-blend-multiply" />
            <div className="absolute inset-0 bg-grain opacity-35" />
          </div>
        ))}
      </div>

      {/* Top Header Branding: INDOMIE CHINESE (inside top center of the wooden U-arc) */}
      <div className="relative z-20 pt-2 sm:pt-4 flex flex-col items-center text-center transition-colors duration-500">
        <h1
          className={`font-oriental text-4xl sm:text-5xl md:text-6xl lg:text-[64px] tracking-wide leading-none transition-colors duration-500 ${
            isLightBg
              ? 'text-[#1A1410] drop-shadow-[0_2px_10px_rgba(255,255,255,0.35)]'
              : 'text-[#F5EFEB] drop-shadow-[0_4px_16px_rgba(0,0,0,0.55)]'
          }`}
        >
          INDOMIE
        </h1>
        <p
          className={`font-oriental text-base sm:text-lg md:text-xl tracking-[0.35em] mt-0.5 transition-colors duration-500 ${
            isLightBg
              ? 'text-[#2B2118] drop-shadow-[0_1px_6px_rgba(255,255,255,0.3)]'
              : 'text-[#E8DCC8]/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]'
          }`}
        >
          CHINESE
        </p>
      </div>

      {/* Central 3D Interactive Wooden Wheel & 5 Bowls */}
      <div className="relative z-10 w-full flex-1 flex items-center justify-center">
        <div className="relative w-full max-w-[1280px] h-[320px] sm:h-[360px] md:h-[385px] flex items-center justify-center">

          {/* SVG Rotating Wooden Ring / Track */}
          <div
            className="absolute pointer-events-none transition-transform duration-700 ease-out"
            style={{
              width: `${RING_SIZE}px`,
              height: `${RING_SIZE}px`,
              top: `${RING_CENTER_TOP - RING_SIZE / 2 + 120}px`,
              transform: `rotate(${-(activeIndex * ANGLE_STEP)}deg)`,
            }}
          >
            <svg
              className="w-full h-full wood-shadow"
              viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern id="woodPattern" patternUnits="userSpaceOnUse" width="500" height="340">
                  <image href="/assets/wood.png" width="500" height="340" preserveAspectRatio="none" />
                </pattern>
                <linearGradient id="woodBevel" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8A4A28" stopOpacity="0.7" />
                  <stop offset="50%" stopColor="#2A140A" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#140A05" stopOpacity="0.85" />
                </linearGradient>
              </defs>

              {/* Wooden Annulus Ring */}
              <circle
                cx={RING_SIZE / 2}
                cy={RING_SIZE / 2}
                r={WHEEL_RADIUS}
                stroke="url(#woodPattern)"
                strokeWidth="122"
                fill="none"
              />
              {/* Outer bevel ring */}
              <circle
                cx={RING_SIZE / 2}
                cy={RING_SIZE / 2}
                r={WHEEL_RADIUS + 61}
                stroke="#C68A4C"
                strokeOpacity="0.28"
                strokeWidth="2"
                fill="none"
              />
              {/* Inner bevel ring */}
              <circle
                cx={RING_SIZE / 2}
                cy={RING_SIZE / 2}
                r={WHEEL_RADIUS - 61}
                stroke="#1B0C06"
                strokeOpacity="0.6"
                strokeWidth="2.5"
                fill="none"
              />
              {/* Depth shading */}
              <circle
                cx={RING_SIZE / 2}
                cy={RING_SIZE / 2}
                r={WHEEL_RADIUS}
                stroke="url(#woodBevel)"
                strokeWidth="122"
                fill="none"
                opacity="0.45"
              />
            </svg>
          </div>

          {/* 5 Bowls positioned mathematically along the exact wooden ring */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {DISHES.map((dish, idx) => {
              let offset = idx - activeIndex;
              if (offset > 2) offset -= DISHES.length;
              if (offset < -2) offset += DISHES.length;

              const angleRad = ((90 + offset * ANGLE_STEP) * Math.PI) / 180;
              const posX = Math.cos(angleRad) * WHEEL_RADIUS;
              // Match the ring center's Y coordinate inside the stage
              const posY = Math.sin(angleRad) * WHEEL_RADIUS + (RING_CENTER_TOP + 120) - 185;

              const isActive = offset === 0;
              const isAdjacent = Math.abs(offset) === 1;

              const scale = isActive ? 1 : isAdjacent ? 0.54 : 0.36;
              const opacity = isActive ? 1 : isAdjacent ? 0.94 : 0.72;
              const zIndex = isActive ? 30 : isAdjacent ? 20 : 10;

              return (
                <div
                  key={dish.id}
                  onClick={() => goToDish(idx)}
                  className={`absolute transition-all duration-700 ease-out cursor-pointer pointer-events-auto group ${
                    isActive ? '' : 'hover:opacity-100'
                  }`}
                  style={{
                    transform: `translate(${posX}px, ${posY}px) scale(${scale})`,
                    opacity,
                    zIndex,
                    transformOrigin: 'center center',
                  }}
                  title={dish.name}
                >
                  <div className="relative flex items-center justify-center">
                    {isActive && (
                      <div className="absolute -inset-8 pointer-events-none flex items-center justify-center">
                        <div
                          className="w-56 h-56 rounded-full blur-3xl opacity-35 transition-colors duration-700"
                          style={{ backgroundColor: dish.accentColor }}
                        />
                        <div className="absolute top-6 flex gap-3">
                          <span className="w-7 h-16 bg-gradient-to-t from-white/30 to-transparent rounded-full blur-md steam-particle" style={{ animationDelay: '0s' }} />
                          <span className="w-9 h-20 bg-gradient-to-t from-white/35 to-transparent rounded-full blur-md steam-particle" style={{ animationDelay: '1.2s' }} />
                          <span className="w-6 h-14 bg-gradient-to-t from-white/25 to-transparent rounded-full blur-md steam-particle" style={{ animationDelay: '2.4s' }} />
                        </div>
                      </div>
                    )}

                    <img
                      src={dish.image}
                      alt={dish.name}
                      className={`w-[220px] sm:w-[250px] md:w-[270px] object-contain bowl-shadow transition-transform duration-500 ${
                        isActive ? 'group-hover:scale-105' : 'brightness-95 group-hover:brightness-105 group-hover:scale-105'
                      }`}
                    />

                    {!isActive && (
                      <div className="absolute inset-0 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/35 backdrop-blur-[2px]">
                        <span className="font-oriental text-base text-[#F5EFEB] px-4 py-1.5 rounded-full bg-black/70 border border-amber-300/40">
                          {dish.name}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Left / Right Carousel Arrows */}
          <button
            onClick={prevDish}
            aria-label="Previous Dish"
            className="absolute left-4 sm:left-8 z-40 p-3 sm:p-3.5 rounded-full bg-black/40 hover:bg-black/70 text-[#EDE8DF] border border-white/15 hover:border-amber-300/50 transition-all backdrop-blur-md hover:scale-110 active:scale-95 group"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 group-hover:-translate-x-0.5 transition-transform" />
          </button>

          <button
            onClick={nextDish}
            aria-label="Next Dish"
            className="absolute right-4 sm:right-8 z-40 p-3 sm:p-3.5 rounded-full bg-black/40 hover:bg-black/70 text-[#EDE8DF] border border-white/15 hover:border-amber-300/50 transition-all backdrop-blur-md hover:scale-110 active:scale-95 group"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>

      {/* Bottom Center: SHOYU <NAME>, Chopsticks Accent, CTAs & Dots */}
      <div className="relative z-20 flex flex-col items-center text-center mt-2">
        <div className="relative flex flex-col items-center">
          <span
            className={`font-oriental text-lg sm:text-xl tracking-[0.3em] uppercase transition-colors duration-500 ${
              isLightBg
                ? 'text-[#2B2118]'
                : 'text-[#E8DCC8]/90 drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]'
            }`}
          >
            {activeDish.subtitle}
          </span>
          <h2
            className={`font-oriental text-3xl sm:text-4xl md:text-5xl tracking-[0.2em] uppercase mt-[-2px] transition-colors duration-500 ${
              isLightBg
                ? 'text-[#1A1410]'
                : 'text-[#F5EFEB] drop-shadow-[0_4px_12px_rgba(0,0,0,0.7)]'
            }`}
          >
            {activeDish.name}
          </h2>

          {/* Chopsticks accent cleanly below the title */}
          <div className="relative w-36 sm:w-44 h-9 mt-1 flex items-center justify-center">
            <img
              src="/assets/chopstick.png"
              alt="Chopsticks Accent"
              className="w-full h-full object-contain filter drop-shadow-[0_4px_6px_rgba(0,0,0,0.45)] opacity-90"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-3 px-4">
          <button
            onClick={() => onSelectDish(activeDish)}
            className="px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase border border-amber-300/40 bg-[#121417]/80 hover:bg-[#121417] text-[#F5EFEB] hover:text-amber-200 backdrop-blur-md transition-all hover:border-amber-300 shadow-lg flex items-center gap-2 group"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300 group-hover:rotate-12 transition-transform" />
            <span>Tasting Notes & Story</span>
          </button>

          <button
            onClick={() => onOpenReservation(activeDish)}
            className="px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase btn-gold flex items-center gap-2"
          >
            <span>Reserve Table · {activeDish.price}</span>
          </button>
        </div>

        {/* 5-Dot Dish Selector */}
        <div className="flex items-center gap-2.5 mt-4">
          {DISHES.map((d, i) => (
            <button
              key={d.id}
              onClick={() => goToDish(i)}
              aria-label={`Go to ${d.name}`}
              className={`h-2 rounded-full transition-all duration-500 ${
                i === activeIndex
                  ? isLightBg
                    ? 'w-8 bg-[#1A1410] shadow-md'
                    : 'w-8 bg-amber-300 shadow-[0_0_10px_rgba(251,191,36,0.6)]'
                  : isLightBg
                  ? 'w-2 bg-[#1A1410]/30 hover:bg-[#1A1410]/60'
                  : 'w-2 bg-white/35 hover:bg-white/65'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
