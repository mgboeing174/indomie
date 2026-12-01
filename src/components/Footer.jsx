import React, { useState } from 'react';
import { Mail, MapPin, Phone, ArrowRight, Sparkles, Check, Globe, Share2 } from 'lucide-react';

export default function Footer({ onOpenReservation }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 5000);
      setEmail('');
    }
  };

  return (
    <footer className="relative bg-[#0A0C0E] text-[#EDE8DF] border-t border-amber-900/30 overflow-hidden">
      
      {/* Background Wood Accent Strip */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none bg-cover bg-center"
        style={{ backgroundImage: `url('/assets/wood.png')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-[#0A0C0E]/90 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-sm bg-[#8C2318] border border-[#B3392D] flex items-center justify-center shadow-md">
                <span className="font-oriental text-white text-base">印</span>
              </div>
              <div>
                <h3 className="font-oriental text-2xl text-[#F5EFEB] tracking-widest leading-none">
                  INDOMIE
                </h3>
                <span className="text-[10px] tracking-[0.25em] text-[#C4AF9A] uppercase font-sans mt-0.5 block">
                  Imperial Chinese Restaurant
                </span>
              </div>
            </div>

            <p className="text-sm text-[#A89E92] font-serif-luxury text-lg leading-relaxed max-w-md">
              A peerless convergence of dynastic Chinese noodle mastery and warm, refined hospitality. Where every bowl tells a story of patience, fire, and harmony.
            </p>

            <div className="pt-2">
              <button
                onClick={() => onOpenReservation()}
                className="px-6 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold btn-gold"
              >
                Inquire With Concierge
              </button>
            </div>
          </div>

          {/* Dining Experiences */}
          <div className="space-y-4">
            <h4 className="font-oriental text-lg text-amber-300 tracking-wider">
              Gastronomy
            </h4>
            <ul className="space-y-2.5 text-xs text-[#C4AF9A] font-sans">
              <li><a href="#menu" className="hover:text-amber-300 transition-colors">The 36-Hour Duck Ramen</a></li>
              <li><a href="#menu" className="hover:text-amber-300 transition-colors">Sichuan Wok Hei Spicy Noodles</a></li>
              <li><a href="#menu" className="hover:text-amber-300 transition-colors">Hand-Pleated Berkshire Momos</a></li>
              <li><a href="#menu" className="hover:text-amber-300 transition-colors">Five-Spice Crispy Chicken Bites</a></li>
              <li><a href="#menu" className="hover:text-amber-300 transition-colors">Spinach Jade Ribbon Noodles</a></li>
              <li><a href="#menu" className="hover:text-amber-300 transition-colors">Private Chef Kaiseki Table</a></li>
            </ul>
          </div>

          {/* Dining & Hours */}
          <div className="space-y-4">
            <h4 className="font-oriental text-lg text-amber-300 tracking-wider">
              Dining & Hours
            </h4>
            <ul className="space-y-2.5 text-xs text-[#C4AF9A] font-sans">
              <li><a href="#experience" className="hover:text-amber-300 transition-colors">The 36-Hour Broth</a></li>
              <li><a href="#experience" className="hover:text-amber-300 transition-colors">Artisanal Wok Hei</a></li>
              <li><a href="#menu" className="hover:text-amber-300 transition-colors">Signature Noodle Menu</a></li>
              <li><a href="#reviews" className="hover:text-amber-300 transition-colors">Michelin Accolades</a></li>
              <li className="text-[#8A7E72] pt-1">Open Daily: 12:00 PM – 12:00 AM</li>
            </ul>
          </div>

          {/* Newsletter Folio */}
          <div className="space-y-4">
            <h4 className="font-oriental text-lg text-amber-300 tracking-wider">
              The Folio Journal
            </h4>
            <p className="text-xs text-[#A89E92] font-sans leading-relaxed">
              Receive seasonal menu announcements, private guest releases, and tea harvest invitations.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-white text-xs font-sans focus:outline-none focus:border-amber-300 placeholder:text-white/20"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl text-xs uppercase tracking-wider font-semibold btn-gold flex items-center justify-center gap-2"
              >
                <span>Subscribe</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              {subscribed && (
                <div className="flex items-center gap-1.5 text-[11px] text-green-400 font-sans mt-1">
                  <Check className="w-3 h-3" />
                  <span>Welcome to the Indomie Circle.</span>
                </div>
              )}
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-[#8A7E72] font-sans gap-4">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-2">
            <span className="whitespace-nowrap">© 2026 INDOMIE CHINESE RESTAURANT. All Rights Reserved.</span>
            <span className="hidden sm:inline">·</span>
            <span className="whitespace-nowrap">Michelin Guide Heritage Honor</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <a href="#" className="hover:text-amber-300 transition-colors whitespace-nowrap">Privacy Policy</a>
            <a href="#" className="hover:text-amber-300 transition-colors whitespace-nowrap">Terms of Sanctuary</a>
            <a href="#" className="hover:text-amber-300 transition-colors whitespace-nowrap">Concierge Folio</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
