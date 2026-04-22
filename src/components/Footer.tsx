import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin, Hotel } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800/50 text-slate-500 py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-24 relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 blur-[80px] pointer-events-none"></div>
          
          {/* Brand */}
          <div className="space-y-10 flex flex-col items-center md:items-start relative z-10">
            <Link to="/" className="flex items-center space-x-4 group">
               <div className="w-10 h-10 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-center font-bold text-amber-500 shadow-2xl group-hover:scale-110 transition-all duration-500">
                  <Hotel size={20} />
               </div>
               <div className="flex flex-col">
                  <span className="text-lg font-bold tracking-[0.1em] text-white leading-none">
                    ELDORET
                  </span>
                  <span className="text-[10px] font-bold tracking-[0.3em] text-amber-500 uppercase leading-none mt-1">
                    Portal
                  </span>
               </div>
            </Link>
            <p className="text-[10px] leading-relaxed font-bold uppercase tracking-[0.2em] text-slate-600 max-w-xs text-center md:text-left">
              Curating architectural excellence and verified sanctuaries in the City of Champions. Since 2018.
            </p>
            <div className="flex space-x-6">
              {[Facebook, Twitter, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-center hover:text-amber-500 hover:border-amber-500/30 transition-all"><Icon size={16} /></a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="relative z-10">
            <h3 className="text-white text-[10px] uppercase font-bold tracking-[0.4em] mb-12">Directory</h3>
            <ul className="space-y-6 text-[10px] font-bold uppercase tracking-[0.25em]">
              <li><Link to="/" className="hover:text-amber-500 transition-all">Portal Alpha</Link></li>
              <li><Link to="/rentals" className="hover:text-amber-500 transition-all">Rentals Node</Link></li>
              <li><Link to="/bnbs" className="hover:text-amber-500 transition-all">BnB Stays</Link></li>
              <li><Link to="/map" className="hover:text-amber-500 transition-all">Coordinate Map</Link></li>
            </ul>
          </div>

          {/* Support Info */}
          <div className="relative z-10">
            <h3 className="text-white text-[10px] uppercase font-bold tracking-[0.4em] mb-12">Assistance</h3>
            <ul className="space-y-6 text-[10px] font-bold uppercase tracking-[0.25em]">
              <li className="flex items-center space-x-4 justify-center md:justify-start group">
                <div className="w-8 h-8 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center text-amber-500">
                  <Phone size={12} />
                </div>
                <span>+254 700 000 000</span>
              </li>
              <li className="flex items-center space-x-4 justify-center md:justify-start group">
                <div className="w-8 h-8 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center text-amber-500">
                  <Mail size={12} />
                </div>
                <span>Curator@eldoportal.com</span>
              </li>
              <li className="flex items-center space-x-4 justify-center md:justify-start pt-4">
                <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></div>
                <span className="text-slate-600 italic">Live Coordination</span>
              </li>
            </ul>
          </div>

          {/* Identity */}
          <div className="flex flex-col items-center md:items-end justify-between py-1 relative z-10">
            <div className="text-[9px] text-amber-500 font-bold uppercase tracking-[0.4em] border border-amber-500/20 px-8 py-3 rounded-full bg-amber-500/5">
              Verified Heritage
            </div>
            <div className="mt-12 md:mt-0 text-right">
               <p className="text-[10px] text-slate-700 font-bold uppercase tracking-[0.4em]">
                 &copy; {new Date().getFullYear()} PORTAL STAYS.
               </p>
               <p className="text-[8px] text-slate-800 font-bold uppercase tracking-[0.5em] mt-2 italic-serif">
                 Architected for Champions
               </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
