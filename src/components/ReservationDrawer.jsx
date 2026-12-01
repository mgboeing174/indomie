import React, { useState } from 'react';
import { X, Sparkles, ShieldCheck, Check } from 'lucide-react';
import { DISHES } from '../data/dishes';
import confetti from 'canvas-confetti';

export default function ReservationDrawer({ isOpen, onClose, preselectedDish }) {
  if (!isOpen) return null;

  const [selectedDish, setSelectedDish] = useState(preselectedDish || DISHES[0]);
  const [guests, setGuests] = useState('2 Guests');
  const [date, setDate] = useState('2026-12-15');
  const [time, setTime] = useState('19:30');
  const [isSuccess, setIsSuccess] = useState(false);
  const [notes, setNotes] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#D4AF37', '#8C2318', '#EDE8DF', '#4CA4BA']
    });
    setIsSuccess(true);
  };

  const handleReset = () => {
    setIsSuccess(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
      
      {/* Backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Slide-over Drawer */}
      <div className="relative z-10 w-full max-w-xl h-full bg-[#14171A] border-l border-white/10 shadow-2xl flex flex-col justify-between overflow-y-auto p-6 sm:p-10">
        
        {/* Top Header */}
        <div>
          <div className="flex items-center justify-between pb-6 border-b border-white/10">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-amber-300 font-sans block mb-1">
                Table Reservations
              </span>
              <h3 className="font-oriental text-2xl sm:text-3xl text-[#F5EFEB]">
                RESERVE YOUR TABLE
              </h3>
            </div>

            <button
              onClick={onClose}
              aria-label="Close Reservation Drawer"
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {!isSuccess ? (
            <form onSubmit={handleSubmit} className="mt-6 space-y-6">
              
              {/* Signature Dish Selection */}
              <div>
                <label className="text-xs uppercase tracking-wider text-[#C4AF9A] block mb-2 font-sans">
                  Preferred Signature Dish Tasting
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {DISHES.map((d) => (
                    <div
                      key={d.id}
                      onClick={() => setSelectedDish(d)}
                      className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center gap-3 ${
                        selectedDish.id === d.id
                          ? 'border-amber-300 bg-amber-400/10 shadow-sm'
                          : 'border-white/10 bg-white/[0.02] hover:border-white/30'
                      }`}
                    >
                      <img src={d.image} alt={d.name} className="w-10 h-10 object-contain" />
                      <div>
                        <div className="font-oriental text-sm text-white">
                          {d.name}
                        </div>
                        <div className="text-[10px] text-amber-300/80 font-sans">
                          {d.price} · {d.subtitle}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Date & Seating Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs uppercase tracking-wider text-[#C4AF9A] block mb-2 font-sans">
                    Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-xs font-sans focus:outline-none focus:border-amber-300"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider text-[#C4AF9A] block mb-2 font-sans">
                    Seating Time
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-xs font-sans focus:outline-none focus:border-amber-300"
                  >
                    <option value="18:00">18:00 Sunset Twilight</option>
                    <option value="19:30">19:30 Prime Banquet</option>
                    <option value="21:00">21:00 Late Night Seating</option>
                  </select>
                </div>
              </div>

              {/* Guests */}
              <div>
                <label className="text-xs uppercase tracking-wider text-[#C4AF9A] block mb-2 font-sans">
                  Party Size
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {['1 Guest', '2 Guests', '4 Guests', '6+ Guests'].map((g) => (
                    <button
                      type="button"
                      key={g}
                      onClick={() => setGuests(g)}
                      className={`py-2 rounded-xl text-xs font-medium border font-sans transition-all ${
                        guests === g
                          ? 'border-amber-300 bg-amber-400/20 text-white'
                          : 'border-white/10 bg-black/30 text-[#A89E92] hover:border-white/30'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <label className="text-xs uppercase tracking-wider text-[#C4AF9A] block mb-2 font-sans">
                  Dietary Accommodations & Special Requests
                </label>
                <textarea
                  rows="2"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="E.g., Anniversary celebration, no shellfish, tea pairing preference..."
                  className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-xs font-sans focus:outline-none focus:border-amber-300 placeholder:text-white/20"
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full text-xs font-semibold tracking-widest uppercase btn-gold flex items-center justify-center gap-2 shadow-xl"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Confirm Reservation</span>
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-[11px] text-[#A89E92] font-sans">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
                <span>Complimentary cancellation up to 24 hours prior.</span>
              </div>
            </form>
          ) : (
            /* Confirmation Screen */
            <div className="py-12 flex flex-col items-center text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-amber-400/20 border border-amber-300 flex items-center justify-center text-amber-300">
                <Check className="w-8 h-8" />
              </div>

              <div>
                <span className="text-xs font-sans tracking-[0.25em] text-amber-300 uppercase block mb-1">
                  Reservation Confirmed
                </span>
                <h3 className="font-oriental text-3xl text-white">
                  WE AWAIT YOUR ARRIVAL
                </h3>
                <p className="text-xs sm:text-sm text-[#C4AF9A] mt-2 font-sans max-w-sm">
                  Your table and signature dish tasting have been reserved.
                </p>
              </div>

              <div className="w-full p-4 rounded-2xl bg-black/40 border border-white/10 text-left space-y-2 text-xs font-sans">
                <div className="flex justify-between text-[#EDE8DF]">
                  <span className="text-[#A89E92]">Signature Tasting:</span>
                  <span className="font-medium">{selectedDish.subtitle} {selectedDish.name}</span>
                </div>
                <div className="flex justify-between text-[#EDE8DF]">
                  <span className="text-[#A89E92]">Date & Time:</span>
                  <span>{date} at {time}</span>
                </div>
                <div className="flex justify-between text-[#EDE8DF]">
                  <span className="text-[#A89E92]">Party:</span>
                  <span>{guests}</span>
                </div>
              </div>

              <button
                onClick={handleReset}
                className="px-8 py-3 rounded-full text-xs font-semibold tracking-widest uppercase btn-gold"
              >
                Return to Restaurant
              </button>
            </div>
          )}
        </div>

        {/* Footer Note */}
        <div className="pt-6 border-t border-white/10 text-center text-[10px] text-[#A89E92] font-sans">
          INDOMIE CHINESE RESTAURANT · 88 MIST PAVILION ROAD
        </div>

      </div>
    </div>
  );
}
