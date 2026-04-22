import React from 'react';
import { LayoutDashboard, Plus, Home, Settings, LogOut, Bell, MessageSquare, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Property } from '../types';
import { cn } from '../lib/utils';

export default function Dashboard() {
  const [activeTab, setActiveTab] = React.useState<'overview' | 'listings' | 'upload'>('overview');

  return (
    <div className="min-h-screen bg-slate-950 flex font-sans">
      {/* Premium Sidebar */}
      <aside className="w-80 bg-slate-900 border-r border-slate-800 flex-shrink-0 flex flex-col pt-16 px-8 relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-amber-500/5 to-transparent pointer-events-none"></div>
         
         <div className="mb-16 relative z-10">
            <div className="flex items-center gap-4 mb-8">
               <div className="w-12 h-12 bg-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/20">
                  <TrendingUp size={24} className="text-slate-950" />
               </div>
               <div>
                  <h2 className="text-white font-bold tracking-tight text-lg">Eldoret Stays</h2>
                  <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold">Owner Sanctuary</p>
               </div>
            </div>
         </div>

         <nav className="flex-grow space-y-3 relative z-10">
            {[
              { id: 'overview', name: 'Performance', icon: <LayoutDashboard size={18} /> },
              { id: 'listings', name: 'My Sanctuary', icon: <Home size={18} /> },
              { id: 'upload', name: 'New Listing', icon: <Plus size={18} /> },
              { id: 'inbox', name: 'Guest Inquiry', icon: <MessageSquare size={18} /> },
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => setActiveTab(link.id as any)}
                className={cn(
                  "w-full flex items-center space-x-4 px-6 py-4 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all",
                  activeTab === link.id 
                    ? "bg-amber-600 text-white shadow-xl shadow-amber-600/20" 
                    : "text-slate-500 hover:bg-slate-800 hover:text-white"
                )}
              >
                {link.icon}
                <span>{link.name}</span>
              </button>
            ))}
         </nav>

         <div className="pb-16 mt-auto relative z-10">
            <button className="w-full flex items-center space-x-4 px-6 py-4 text-slate-600 hover:text-red-400 transition-colors font-bold text-[10px] uppercase tracking-widest">
               <LogOut size={18} />
               <span>End Session</span>
            </button>
         </div>
      </aside>

      {/* Elegant Main content */}
      <main className="flex-grow p-16 overflow-y-auto selection:bg-amber-500 selection:text-slate-950">
         <header className="flex justify-between items-end mb-20">
            <div>
               <h1 className="text-5xl font-bold text-white tracking-tight italic-serif mb-4">
                 {activeTab === 'overview' && "Portal Overview"}
                 {activeTab === 'listings' && "Your Sanctuaries"}
                 {activeTab === 'upload' && "New Foundation"}
               </h1>
               <div className="flex items-center gap-4">
                  <div className="w-8 h-[1px] bg-amber-500/50"></div>
                  <p className="text-slate-500 text-[10px] uppercase font-bold tracking-[0.3em]">Management Suite : Eldoret City</p>
               </div>
            </div>
            <div className="flex items-center space-x-6">
               <button className="p-4 bg-slate-900 rounded-2xl border border-slate-800 text-slate-500 hover:text-white relative transition-colors">
                  <Bell size={20} />
                  <span className="absolute top-4 right-4 w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
               </button>
               <div className="flex items-center space-x-4 bg-slate-900 pl-4 pr-6 py-2 rounded-2xl border border-slate-800">
                  <div className="w-10 h-10 bg-amber-600 text-slate-950 rounded-xl flex items-center justify-center font-bold">K</div>
                  <div>
                    <span className="block text-white font-bold text-xs">Kevin Kahari</span>
                    <span className="block text-[8px] uppercase tracking-widest text-slate-500 font-bold">Verified Host</span>
                  </div>
               </div>
            </div>
         </header>

         {/* Content based on tab */}
         <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div 
                key="overview"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-10"
              >
                 {[
                   { label: "Yield (KES)", val: "142,500", sub: "+12.4% vs prev", icon: <TrendingUp size={20} /> },
                   { label: "Impression", val: "2,450", sub: "New reach 42+", icon: <TrendingUp size={20} /> },
                   { label: "Active Nodes", val: "4", sub: "2 Rental / 2 BnB", icon: <Home size={20} /> }
                 ].map((stat, i) => (
                   <div key={i} className="bg-slate-900 p-10 rounded-[2.5rem] border border-slate-800 shadow-2xl relative group overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 blur-[40px] pointer-events-none group-hover:bg-amber-500/10 transition-all"></div>
                      <div className="flex justify-between items-start mb-10">
                         <div className="text-amber-500">{stat.icon}</div>
                         <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{stat.label}</span>
                      </div>
                      <p className="text-4xl font-bold text-white mb-3 tracking-tighter italic-serif">{stat.val}</p>
                      <p className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">{stat.sub}</p>
                   </div>
                 ))}
              </motion.div>
            )}

            {activeTab === 'upload' && (
              <motion.div
                key="upload"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 30 }}
                className="bg-slate-900 p-16 rounded-[4rem] border border-slate-800 shadow-2xl max-w-4xl relative overflow-hidden"
              >
                 <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-600/5 to-amber-600 to-amber-600/5"></div>
                 
                 <form className="space-y-12" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                       <div className="space-y-4">
                          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-2">Listing Title</label>
                          <input type="text" placeholder="e.g. The Presidential Suite" className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-5 px-8 focus:border-amber-500/50 text-white transition-all font-bold placeholder:text-slate-700 outline-none" />
                       </div>
                       <div className="space-y-4">
                          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-2">Ask Price (KES)</label>
                          <input type="number" placeholder="45,000" className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-5 px-8 focus:border-amber-500/50 text-white transition-all font-bold placeholder:text-slate-700 outline-none" />
                       </div>
                    </div>

                    <div className="space-y-4">
                       <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-2">Sanctuary Narrative</label>
                       <textarea className="w-full bg-slate-950 border border-slate-800 rounded-[2rem] py-6 px-8 focus:border-amber-500/50 text-white transition-all min-h-[200px] font-medium placeholder:text-slate-700 outline-none resize-none" placeholder="Elaborate on the aesthetic, comfort, and locale..."></textarea>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                       <div className="space-y-4">
                          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-2">Inventory Category</label>
                          <select className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-5 px-8 focus:border-amber-500/50 text-white transition-all font-bold outline-none cursor-pointer">
                             <option className="bg-slate-950">Premium Rental</option>
                             <option className="bg-slate-950">Luxury BnB</option>
                             <option className="bg-slate-950">Safe Hostel</option>
                          </select>
                       </div>
                       <div className="space-y-4">
                          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-2">Suite Configuration</label>
                          <input type="number" className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-5 px-8 focus:border-amber-500/50 text-white transition-all font-bold outline-none" defaultValue={1} />
                       </div>
                       <div className="space-y-4">
                          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-2">Coordinates (Locale)</label>
                          <input type="text" placeholder="e.g. Elgon View" className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-5 px-8 focus:border-amber-500/50 text-white transition-all font-bold placeholder:text-slate-700 outline-none" />
                       </div>
                    </div>

                    <div className="space-y-4">
                       <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-2">Visual Assets</label>
                       <div className="border-2 border-dashed border-slate-800 rounded-[3rem] p-16 text-center hover:border-amber-500/30 transition-all cursor-pointer bg-slate-950/20 group">
                          <Plus className="mx-auto text-amber-500 mb-6 group-hover:scale-110 transition-transform" size={40} />
                          <p className="text-[10px] font-bold text-white uppercase tracking-widest">Architectural Media Upload</p>
                          <p className="text-[9px] text-slate-600 mt-4 uppercase tracking-[0.2em]">Lossless formats preferred. Under 8MB.</p>
                       </div>
                    </div>

                    <button className="w-full py-6 bg-amber-600 hover:bg-amber-500 text-slate-950 rounded-2xl font-bold border-b-4 border-amber-800 transition-all uppercase tracking-widest text-[11px] shadow-2xl shadow-amber-600/10">
                       Finalize & Publish Sanctuary
                    </button>
                 </form>
              </motion.div>
            )}
         </AnimatePresence>
      </main>
    </div>
  );
}
