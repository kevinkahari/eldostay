import React from 'react';
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter, MessageSquare, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export default function Contact() {
  return (
    <div className="bg-slate-950 min-h-screen">
      {/* Hero */}
      <section className="bg-slate-900 py-32 text-center relative overflow-hidden border-b border-slate-800">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 blur-[120px] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight italic-serif">Establishing Connection</h1>
          <p className="text-xl text-slate-400 font-light max-w-2xl mx-auto italic-serif">
            Navigate your inquiry through our specialized channels. We prioritize architectural dialogue and guest sanctuaries.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-8 py-24 -mt-16 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          
          {/* Contact Methods */}
          <div className="lg:col-span-1 space-y-6">
            {[
              { 
                icon: <Phone size={20} />, 
                title: "Voice Direct", 
                detail: "+254 700 000 000",
                color: "bg-amber-600"
              },
              { 
                icon: <Mail size={20} />, 
                title: "Digital Letter", 
                detail: "curator@eldoportal.ke",
                color: "bg-slate-800"
              },
              { 
                icon: <MapPin size={20} />, 
                title: "Physical Hub", 
                detail: "CBD Plaza, Level IV, Eldoret Town",
                color: "bg-slate-800"
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ x: 10 }}
                className="bg-slate-900 p-8 rounded-[2.5rem] border border-slate-800 flex items-center space-x-6 group"
              >
                <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border border-slate-700 text-white", item.color)}>
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{item.title}</h3>
                  <p className="text-sm font-bold text-white italic-serif">{item.detail}</p>
                </div>
              </motion.div>
            ))}

            <div className="p-10 bg-slate-900 rounded-[3rem] border border-slate-800 space-y-10 group overflow-hidden relative">
               <div className="absolute bottom-0 right-0 w-32 h-32 bg-amber-500/5 blur-[40px] pointer-events-none"></div>
               <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em]">Social Resilience</h4>
               <div className="flex space-x-4">
                  {[Instagram, Facebook, Twitter].map((Icon, idx) => (
                    <a key={idx} href="#" className="p-4 bg-slate-950 rounded-2xl border border-slate-800 text-slate-500 hover:text-amber-500 hover:border-amber-500/30 transition-all">
                      <Icon size={18} />
                    </a>
                  ))}
               </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-slate-900 p-16 rounded-[4rem] border border-slate-800 shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-amber-500/20 to-transparent"></div>
               <h2 className="text-3xl font-bold text-white mb-12 italic-serif flex items-center">
                 <MessageSquare className="mr-6 text-amber-500" size={32} />
                 Initiate Correspondence
               </h2>
 
               <form className="space-y-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                     <div className="space-y-4">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] pl-2">Full Identity</label>
                        <input type="text" className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-5 px-8 focus:border-amber-500/50 text-white transition-all font-bold placeholder:text-slate-800 outline-none" placeholder="John Doe" />
                     </div>
                     <div className="space-y-4">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] pl-2">Digital Address</label>
                        <input type="email" className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-5 px-8 focus:border-amber-500/50 text-white transition-all font-bold placeholder:text-slate-800 outline-none" placeholder="john@domain.com" />
                     </div>
                  </div>
 
                  <div className="space-y-4">
                     <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] pl-2">Inquiry Intent</label>
                     <select className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-5 px-8 focus:border-amber-500/50 text-white transition-all font-bold outline-none cursor-pointer">
                        <option className="bg-slate-950">General Professional Inquiry</option>
                        <option className="bg-slate-950">Curating a Property</option>
                        <option className="bg-slate-950">Booking Resolution</option>
                        <option className="bg-slate-950">Strategic Partnership</option>
                     </select>
                  </div>
 
                  <div className="space-y-4">
                     <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] pl-2">Narrative</label>
                     <textarea className="w-full bg-slate-950 border border-slate-800 rounded-[2rem] py-6 px-8 focus:border-amber-500/50 text-white transition-all min-h-[220px] font-medium placeholder:text-slate-800 outline-none resize-none" placeholder="Elaborate on your requirement..."></textarea>
                  </div>
 
                  <button className="w-full md:w-auto px-16 py-6 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded-2xl transition-all shadow-2xl shadow-amber-600/10 active:scale-95 uppercase tracking-[0.2em] text-[11px] flex items-center justify-center group overflow-hidden relative">
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-amber-800/50"></div>
                    <Send size={16} className="mr-4 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-500" />
                    Dispatch Message
                  </button>
               </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
