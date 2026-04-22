import React from 'react';
import { Mail, Lock, LogIn, Github, Chrome, ArrowRight, Hotel } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Login() {
  const [isLogin, setIsLogin] = React.useState(true);

  return (
    <div className="min-h-[95vh] flex items-center justify-center bg-slate-950 py-32 px-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-amber-500/5 to-transparent pointer-events-none"></div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full relative z-10"
      >
        <div className="text-center mb-12">
          <Link to="/" className="inline-flex items-center space-x-4 mb-10">
            <div className="w-16 h-16 bg-amber-600 rounded-[1.5rem] flex items-center justify-center shadow-2xl shadow-amber-600/20">
              <Hotel size={32} className="text-slate-950" />
            </div>
          </Link>
          <h2 className="text-4xl font-bold text-white tracking-tight italic-serif mb-3">
            {isLogin ? "Gate Access" : "Create Identity"}
          </h2>
          <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.3em]">
            {isLogin ? "Secure Credentials Required" : "Join the Portal Heritage"}
          </p>
        </div>

        <div className="bg-slate-900 p-12 rounded-[3.5rem] shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-slate-800">
           <div className="space-y-8">
              <div className="space-y-4">
                 <button className="w-full py-5 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-center space-x-4 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-white hover:border-amber-500/30 transition-all">
                    <Chrome size={20} className="text-amber-500" />
                    <span>Authorize with Google</span>
                 </button>
              </div>

              <div className="relative flex items-center justify-center py-4">
                 <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-800"></div>
                 </div>
                 <span className="relative bg-slate-900 px-6 text-[8px] font-bold text-slate-600 uppercase tracking-[0.4em] leading-none">Protocol Divide</span>
              </div>

              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                 <div className="space-y-3">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-2">Identifier</label>
                    <div className="relative">
                       <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-700" size={18} />
                       <input type="email" className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-5 pl-16 pr-8 focus:border-amber-500/50 text-white transition-all text-xs font-bold placeholder:text-slate-800 outline-none" placeholder="curator@domain.com" />
                    </div>
                 </div>

                 <div className="space-y-3">
                    <div className="flex justify-between items-center px-2">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">SecretKey</label>
                      {isLogin && <a href="#" className="text-[9px] font-bold text-amber-500 uppercase tracking-widest hover:underline">Reset?</a>}
                    </div>
                    <div className="relative">
                       <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-700" size={18} />
                       <input type="password" name="password" className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-5 pl-16 pr-8 focus:border-amber-500/50 text-white transition-all text-xs font-bold placeholder:text-slate-800 outline-none" placeholder="••••••••" />
                    </div>
                 </div>

                 <button className="w-full py-6 bg-amber-600 hover:bg-amber-500 text-slate-950 rounded-2xl font-bold shadow-2xl shadow-amber-600/10 flex items-center justify-center transition-all group uppercase tracking-[0.2em] text-[11px] mt-10">
                    <span>{isLogin ? "Authorize Entry" : "Establish Identity"}</span>
                    <ArrowRight size={18} className="ml-3 group-hover:translate-x-2 transition-transform duration-500" />
                 </button>
              </form>
           </div>
        </div>

        <p className="text-center mt-12 text-[10px] font-bold text-slate-600 uppercase tracking-widest font-sans">
          {isLogin ? "No identity established?" : "Already within the portal?"}
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="ml-3 text-amber-500 font-bold hover:text-white transition-colors border-b border-amber-500/20"
          >
            {isLogin ? "Establish New" : "Authorize"}
          </button>
        </p>
      </motion.div>
    </div>
  );
}
