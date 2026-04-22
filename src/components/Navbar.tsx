import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Search, Heart, User, Menu, X, Hotel } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Rentals', href: '/rentals' },
    { name: 'BnB / Airbnbs', href: '/bnbs' },
    { name: 'Location Map', href: '/map' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full bg-slate-950/70 backdrop-blur-2xl border-b border-slate-900/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex justify-between h-24 items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-4 group">
            <div className="w-12 h-12 bg-amber-600 rounded-2xl flex items-center justify-center font-bold text-slate-950 shadow-2xl shadow-amber-600/20 group-hover:scale-110 transition-all duration-500">
               <Hotel size={24} />
            </div>
            <div className="flex flex-col">
               <span className="text-xl font-bold tracking-[0.15em] text-white leading-none">
                 ELDORET
               </span>
               <span className="text-[10px] font-bold tracking-[0.4em] text-amber-500 uppercase leading-none mt-1">
                 Portal Stays
               </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-12">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "text-[10px] font-bold uppercase tracking-[0.3em] transition-all relative group py-2",
                  isActive(link.href) ? "text-amber-500" : "text-slate-500 hover:text-white"
                )}
              >
                {link.name}
                <span className={cn(
                  "absolute bottom-0 left-0 h-[1px] bg-amber-500 transition-all duration-500",
                  isActive(link.href) ? "w-full" : "w-0 group-hover:w-full"
                )}></span>
              </Link>
            ))}
          </div>

          {/* Desktop Auth/Actions */}
          <div className="hidden lg:flex items-center space-x-8">
            <div className="w-[1px] h-8 bg-slate-800/50"></div>
            <Link to="/favorites" className="p-2 text-slate-500 hover:text-amber-500 transition-colors">
              <Heart size={18} />
            </Link>
            <Link to="/login" className="text-[10px] font-bold text-slate-500 hover:text-white transition-colors uppercase tracking-[0.2em]">
              Authorize
            </Link>
            <Link to="/dashboard" className="px-8 py-3.5 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded-2xl shadow-2xl shadow-amber-600/10 text-[10px] uppercase tracking-widest transition-all active:scale-95">
              Portal Manage
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-400 hover:text-amber-500 transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-900 border-b border-slate-800 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "block px-3 py-4 text-sm font-bold uppercase tracking-widest rounded-xl transition-all",
                    isActive(link.href) 
                      ? "bg-amber-500/10 text-amber-500" 
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 flex flex-col space-y-4">
                <Link 
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center py-4 bg-slate-800 text-white rounded-xl font-bold uppercase tracking-widest text-sm"
                >
                  Login
                </Link>
                <Link 
                  to="/dashboard"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center py-4 bg-amber-600 text-white rounded-xl font-bold uppercase tracking-widest text-sm shadow-lg shadow-amber-600/20"
                >
                  List Property
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
