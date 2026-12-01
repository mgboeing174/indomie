import React, { useState, useEffect, useRef } from 'react';
import { X, Calendar, MapPin, Phone } from 'lucide-react';

const NAV_LINKS = [
  { id: 'experience', label: 'The Craft', href: '#experience' },
  { id: 'menu', label: 'Signature Dishes', href: '#menu' },
  { id: 'reviews', label: 'Accolades', href: '#reviews' },
];

export default function Navbar({ onOpenReservation, activeDish }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [pillStyle, setPillStyle] = useState({ left: 4, width: 0, opacity: 0 });
  const [isDraggingPill, setIsDraggingPill] = useState(false);

  const navContainerRef = useRef(null);
  const navRefs = useRef([]);
  const scrollLockUntilRef = useRef(0);
  const dragState = useRef({
    active: false,
    moved: false,
    startX: 0,
    startLeft: 0,
    pillWidth: 0,
    maxLeft: 0,
    currentLeft: 4,
  });
  const drawerTouchStartX = useRef(null);

  // Always-visible navbar + active section tracking on scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 40);

      if (dragState.current.active || Date.now() < scrollLockUntilRef.current) return;

      const scrollMid = currentY + window.innerHeight * 0.35;
      NAV_LINKS.forEach((link, idx) => {
        const el = document.querySelector(link.href);
        if (el) {
          const top = el.offsetTop;
          const bottom = top + el.offsetHeight;
          if (scrollMid >= top && scrollMid < bottom) {
            setActiveIndex(idx);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Measure active pill position when not dragging
  useEffect(() => {
    if (isDraggingPill) return;
    const updatePill = () => {
      const activeEl = navRefs.current[activeIndex];
      if (activeEl) {
        setPillStyle({
          left: activeEl.offsetLeft,
          width: activeEl.offsetWidth,
          opacity: 1,
        });
      }
    };
    updatePill();
    window.addEventListener('resize', updatePill);
    return () => window.removeEventListener('resize', updatePill);
  }, [activeIndex, isDraggingPill]);

  const handleNavClick = (href, idx) => {
    scrollLockUntilRef.current = Date.now() + 950;
    setActiveIndex(idx);
    setIsMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Find which nav item center is closest to a given pill center X
  const findClosestIndex = (pillLeft, pillWidth) => {
    const pillCenter = pillLeft + pillWidth / 2;
    let closestIdx = activeIndex;
    let minDist = Infinity;

    navRefs.current.forEach((el, idx) => {
      if (!el) return;
      const elCenter = el.offsetLeft + el.offsetWidth / 2;
      const dist = Math.abs(pillCenter - elCenter);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = idx;
      }
    });

    return closestIdx;
  };

  // iPhone-style drag handlers for the segmented pill bar
  const handlePillPointerDown = (e) => {
    const container = navContainerRef.current;
    const activeEl = navRefs.current[activeIndex];
    if (!container || !activeEl) return;

    const containerRect = container.getBoundingClientRect();
    const pointerX = e.clientX - containerRect.left;

    // If user starts dragging anywhere on the pill bar, anchor pill to current active or pointer
    const pillWidth = activeEl.offsetWidth;
    const maxLeft = container.clientWidth - pillWidth - 4;
    const isInsideActive =
      pointerX >= activeEl.offsetLeft && pointerX <= activeEl.offsetLeft + pillWidth;
    const startLeft = isInsideActive
      ? activeEl.offsetLeft
      : Math.max(4, Math.min(maxLeft, pointerX - pillWidth / 2));

    dragState.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startLeft,
      pillWidth,
      maxLeft,
      currentLeft: startLeft,
    };

    container.setPointerCapture?.(e.pointerId);
  };

  const handlePillPointerMove = (e) => {
    if (!dragState.current.active) return;

    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 5 && !dragState.current.moved) {
      dragState.current.moved = true;
      setIsDraggingPill(true);
    }

    if (!dragState.current.moved) return;

    const clampedLeft = Math.max(
      4,
      Math.min(dragState.current.maxLeft, dragState.current.startLeft + dx)
    );
    dragState.current.currentLeft = clampedLeft;

    const hoveredIdx = findClosestIndex(clampedLeft, dragState.current.pillWidth);
    const hoveredEl = navRefs.current[hoveredIdx];
    const targetWidth = hoveredEl ? hoveredEl.offsetWidth : dragState.current.pillWidth;

    setActiveIndex(hoveredIdx);
    setPillStyle({
      left: clampedLeft,
      width: targetWidth,
      opacity: 1,
    });
  };

  const handlePillPointerUp = (e) => {
    if (!dragState.current.active) return;
    const wasDragged = dragState.current.moved;
    const finalIdx = findClosestIndex(
      dragState.current.currentLeft,
      dragState.current.pillWidth
    );

    dragState.current.active = false;
    setIsDraggingPill(false);

    try {
      navContainerRef.current?.releasePointerCapture?.(e.pointerId);
    } catch (_) {}

    if (wasDragged) {
      const target = NAV_LINKS[finalIdx];
      if (target) {
        handleNavClick(target.href, finalIdx);
      }
    }
  };

  // Swipe right to close the slide-over drawer (iPhone gesture)
  const handleDrawerTouchStart = (e) => {
    drawerTouchStartX.current = e.touches[0].clientX;
  };
  const handleDrawerTouchEnd = (e) => {
    if (drawerTouchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - drawerTouchStartX.current;
    if (diff > 60) setIsMenuOpen(false);
    drawerTouchStartX.current = null;
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#121417]/85 backdrop-blur-2xl py-3 border-b border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
            : 'bg-gradient-to-b from-black/55 via-black/20 to-transparent py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          
          {/* Brand Seal & Moniker */}
          <a
            href="#"
            className="flex items-center gap-3 group focus:outline-none shrink-0"
          >
            <div className="w-10 h-10 rounded-sm bg-[#8C2318] border border-[#B3392D] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-105 group-hover:rotate-1">
              <span className="font-oriental text-white text-base tracking-widest">
                印
              </span>
            </div>

            <div className="flex flex-col text-left">
              <span className="font-oriental text-xl sm:text-2xl text-[#F5EFEB] tracking-widest font-bold leading-none">
                INDOMIE
              </span>
              <span className="text-[9px] tracking-[0.25em] text-[#C4AF9A] uppercase font-sans mt-0.5">
                Chinese Noodle House
              </span>
            </div>
          </a>

          {/* iPhone-style Draggable & Clickable Segmented Pill Navigation */}
          <nav
            ref={navContainerRef}
            aria-label="Primary Navigation"
            onPointerDown={handlePillPointerDown}
            onPointerMove={handlePillPointerMove}
            onPointerUp={handlePillPointerUp}
            onPointerCancel={handlePillPointerUp}
            className={`hidden md:flex items-center relative p-1 rounded-full bg-black/40 backdrop-blur-2xl border border-white/15 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)] select-none touch-none ${
              isDraggingPill ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            {/* Sliding Liquid-Glass Active Pill */}
            <div
              aria-hidden="true"
              style={{
                transform: `translateX(${pillStyle.left - 4}px)`,
                width: `${pillStyle.width}px`,
                opacity: pillStyle.opacity,
                transitionTimingFunction: 'cubic-bezier(0.32, 0.72, 0, 1)',
              }}
              className={`absolute top-1 bottom-1 left-1 rounded-full bg-gradient-to-b from-amber-300/30 to-amber-500/15 border border-amber-300/50 shadow-[0_2px_14px_rgba(212,175,55,0.3)] pointer-events-none ${
                isDraggingPill ? 'transition-none scale-[1.03]' : 'transition-all duration-500'
              }`}
            />

            {NAV_LINKS.map((link, idx) => {
              const isActive = activeIndex === idx;
              return (
                <a
                  key={link.id}
                  ref={(el) => (navRefs.current[idx] = el)}
                  href={link.href}
                  draggable={false}
                  onClick={(e) => {
                    e.preventDefault();
                    if (!dragState.current.moved) {
                      handleNavClick(link.href, idx);
                    }
                  }}
                  className={`relative z-10 px-5 py-1.5 rounded-full text-[11px] tracking-[0.16em] uppercase font-medium whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? 'text-amber-200'
                      : 'text-[#DCD4C7]/85 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Reserve CTA & Slide-Over Menu */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => onOpenReservation(activeDish)}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs uppercase tracking-wider font-semibold btn-gold"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Reserve</span>
            </button>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle Navigation Menu"
              className="p-2.5 rounded-full border border-white/15 hover:border-amber-300/40 bg-black/35 hover:bg-black/60 text-[#EDE8DF] backdrop-blur-xl transition-all active:scale-95 group"
            >
              {isMenuOpen ? (
                <X className="w-5 h-5 text-amber-300" />
              ) : (
                <div className="w-5 h-4 flex flex-col justify-between py-0.5">
                  <span className="w-full h-0.5 bg-white group-hover:bg-amber-300 transition-colors rounded-full" />
                  <span className="w-3.5 h-0.5 bg-white group-hover:bg-amber-300 transition-colors ml-auto rounded-full" />
                  <span className="w-full h-0.5 bg-white group-hover:bg-amber-300 transition-colors rounded-full" />
                </div>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Horizontal Swipeable iPhone Pill Strip */}
        <div className="md:hidden mt-2.5 px-4">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar snap-x snap-mandatory p-1 rounded-full bg-black/45 backdrop-blur-2xl border border-white/10">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href, idx);
                }}
                className={`snap-center shrink-0 px-3.5 py-1.5 rounded-full text-[11px] tracking-[0.14em] uppercase font-medium whitespace-nowrap transition-all duration-300 ${
                  activeIndex === idx
                    ? 'bg-amber-300/20 text-amber-200 border border-amber-300/40'
                    : 'text-[#DCD4C7]/80'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </header>

      {/* iPhone-style Spring Slide-Over Sheet Menu */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-500 ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-md"
          onClick={() => setIsMenuOpen(false)}
        />

        <aside
          onTouchStart={handleDrawerTouchStart}
          onTouchEnd={handleDrawerTouchEnd}
          style={{
            transitionTimingFunction: 'cubic-bezier(0.32, 0.72, 0, 1)',
          }}
          className={`absolute top-0 right-0 bottom-0 w-full max-w-md bg-[#121417]/90 backdrop-blur-2xl border-l border-white/15 shadow-2xl p-6 sm:p-10 flex flex-col justify-between transition-transform duration-500 ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="hidden sm:block absolute left-2.5 top-1/2 -translate-y-1/2 w-1 h-12 rounded-full bg-white/20" />

          <div>
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <span className="text-xs uppercase tracking-[0.28em] text-amber-300/90 font-sans">
                Navigation
              </span>
              <button
                onClick={() => setIsMenuOpen(false)}
                aria-label="Close Menu"
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/80 hover:text-white transition-all active:scale-95"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-8 space-y-3">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href, idx);
                  }}
                  className={`flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all group ${
                    activeIndex === idx
                      ? 'bg-amber-300/15 border border-amber-300/35 text-amber-200'
                      : 'hover:bg-white/5 text-[#EDE8DF]'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-sans tracking-widest text-amber-300/50 group-hover:text-amber-300">
                      0{idx + 1}
                    </span>
                    <span className="font-oriental text-2xl tracking-wide">
                      {link.label}
                    </span>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 space-y-5">
              <div>
                <h4 className="font-oriental text-lg text-amber-300 mb-1.5">
                  Imperial Chinese Gastronomy
                </h4>
                <p className="text-xs text-[#C4AF9A] leading-relaxed font-sans">
                  Where ancient imperial Chinese noodle traditions converge with warm, attentive modern dining.
                </p>
              </div>

              <div className="space-y-2 text-xs text-[#EDE8DF]/80 font-sans">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>88 Mist Pavilion Road, Culinary District</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>+1 (800) 888-INDOMIE · Reservations Desk</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  onOpenReservation(activeDish);
                }}
                className="w-full py-3.5 rounded-full text-xs font-semibold tracking-widest uppercase btn-gold flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve Dining Table</span>
              </button>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex items-center justify-between text-[11px] text-white/40 font-sans">
            <span className="font-oriental tracking-widest text-[#EDE8DF]/60">INDOMIE · EST. 1898</span>
            <span>Open Daily 12PM – 12AM</span>
          </div>
        </aside>
      </div>
    </>
  );
}
