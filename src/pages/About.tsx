import React from 'react';
import { ShieldCheck, Users, Target, Heart, Hotel, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="bg-slate-950 min-h-screen">
      {/* Narrative Section */}
      <section className="py-32 max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
           <div>
              <span className="text-amber-500 font-bold uppercase tracking-[0.4em] text-[10px] mb-8 block">Cultural Narrative</span>
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-10 leading-tight italic-serif">
                Sanctuary in the <br /> 
                <span className="text-slate-700 italic">Champions' </span>
                City
              </h1>
              <div className="space-y-8 text-slate-400 font-medium leading-relaxed italic-serif text-lg">
                <p>
                  Emerging from the soul of Eldoret, <span className="text-white">The Eldoret Portal</span> was born out of a necessity for architectural integrity and verified sanctuary. 
                </p>
                <p>
                  We navigated the city's neighborhoods—from the quiet elegance of Elgon View to the vibrant energy of Annex—seeking out properties that do more than house; they inspire. 
                </p>
                <p>
                  Our ethos is built on <span className="text-amber-500 font-bold">Uncompromising Trust</span>. We curate each listing to ensure that your transition into the Rift Valley is seamless, secure, and sophisticated.
                </p>
              </div>
           </div>
           
           <div className="relative group">
              <div className="aspect-[4/5] rounded-[5rem] overflow-hidden shadow-[0_0_80px_rgba(245,158,11,0.05)] relative z-10 border border-slate-900 group-hover:border-amber-500/30 transition-all duration-1000">
                 <img 
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1000" 
                  alt="Minimalist Architecture" 
                  className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                 />
              </div>
              <div className="absolute -bottom-10 -right-10 w-72 h-72 bg-amber-600 rounded-[4rem] -z-0 flex items-center justify-center p-12 text-slate-950 hidden md:flex shadow-2xl">
                 <div className="text-center">
                    <p className="text-6xl font-bold mb-2 italic-serif">10Y+ </p>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] leading-tight">Heritage in the <br/> Rift Valley Basin</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-32 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
           <div className="text-center mb-24">
              <h2 className="text-4xl font-bold text-white mb-6 italic-serif tracking-tight">Our Core Ethos</h2>
              <p className="text-slate-500 font-medium max-w-2xl mx-auto uppercase tracking-widest text-[10px]">The architected principles of our operations.</p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              {[
                {
                  icon: <ShieldCheck size={32} />,
                  title: "Absolute Integrity",
                  desc: "Every image is verified. Every owner is vetted. We maintain a zero-tolerance policy for misinformation."
                },
                {
                  icon: <Users size={32} />,
                  title: "Local Heritage",
                  desc: "We are deeply rooted in Eldoret, supporting the city's expansion through sustainable property growth."
                },
                {
                  icon: <Target size={32} />,
                  title: "Technological Precision",
                  desc: "A bespoke viewing experience powered by intelligent categorization and real-time node mapping."
                }
              ].map((value, i) => (
                <div key={i} className="bg-slate-950 p-12 rounded-[4rem] border border-slate-900 text-center hover:border-amber-500/20 transition-all group overflow-hidden relative">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 blur-[40px] pointer-events-none group-hover:bg-amber-500/10 transition-all"></div>
                   <div className="w-20 h-20 bg-slate-900 border border-slate-800 text-amber-500 rounded-3xl flex items-center justify-center mx-auto mb-10 group-hover:scale-110 transition-transform">
                      {value.icon}
                   </div>
                   <h3 className="text-2xl font-bold text-white mb-6 italic-serif">{value.title}</h3>
                   <p className="text-slate-500 font-medium leading-relaxed italic-serif">{value.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Team/Impact CTA */}
      <section className="py-40 text-center">
         <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-10 tracking-tight italic-serif leading-relaxed">
               "Designing the housing future of the Rift Valley, one sanctuary at a time."
            </h2>
            <div className="w-16 h-[1px] bg-amber-500/40 mx-auto mb-10"></div>
            <p className="text-slate-500 mb-16 text-lg font-medium italic-serif">
               Join our network of elite hosts and discerning tenants in the most sought-after neighborhoods of Eldoret.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
               <div className="flex -space-x-4">
                  {[1,2,3,4].map(idx => (
                    <div key={idx} className="w-14 h-14 rounded-2xl border-4 border-slate-950 bg-slate-800 overflow-hidden shadow-2xl">
                       <img src={`https://i.pravatar.cc/150?u=${idx + 10}`} alt="Curator" className="grayscale" />
                    </div>
                  ))}
                  <div className="w-14 h-14 rounded-2xl border-4 border-slate-950 bg-amber-600 flex items-center justify-center text-slate-950 text-[10px] font-bold uppercase tracking-widest shadow-2xl">
                    +12
                  </div>
               </div>
               <span className="text-slate-600 font-bold uppercase tracking-[0.3em] text-[9px]">Become a Curator of Stays</span>
            </div>
         </div>
      </section>
    </div>
  );
}
