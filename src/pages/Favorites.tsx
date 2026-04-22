import React from 'react';
import { Heart, Search, Home } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import { Property } from '../types';
import { Link } from 'react-router-dom';

export default function Favorites() {
  // Normally this would come from local storage or context
  const [favorites, setFavorites] = React.useState<Property[]>([]);

  return (
    <div className="bg-slate-950 min-h-screen pb-32">
      <section className="bg-slate-900 py-32 px-4 relative overflow-hidden border-b border-slate-800">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-amber-500/5 to-transparent pointer-events-none"></div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-slate-950 text-amber-500 rounded-[2rem] mb-10 shadow-2xl border border-slate-800 group transition-all duration-700">
             <Heart size={32} className="fill-amber-500 group-hover:scale-110 transition-transform" />
          </div>
          <h1 className="text-5xl font-bold text-white mb-6 tracking-tight italic-serif">Saved Sanctuaries</h1>
          <p className="text-slate-500 font-bold uppercase tracking-[0.3em] text-[10px] max-w-xl mx-auto">Your curated selection of architectural gems in Eldoret.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-24">
        {favorites.length === 0 ? (
          <div className="text-center py-40 bg-slate-900/30 rounded-[4rem] border border-dashed border-slate-800 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/[0.02] to-transparent pointer-events-none"></div>
            <h3 className="text-3xl font-bold text-white mb-6 italic-serif">The collection is void.</h3>
            <p className="text-slate-500 mb-16 max-w-md mx-auto font-medium italic-serif text-lg leading-relaxed">
              Embark on a journey through Eldoret's finest properties and intersect the heart icon to persist them here.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 relative z-10">
              <Link to="/rentals" className="flex items-center px-12 py-5 bg-amber-600 text-slate-950 rounded-2xl font-bold transition-all shadow-2xl shadow-amber-600/10 active:scale-95 space-x-3 uppercase tracking-widest text-[11px]">
                <Search size={18} />
                <span>Rentals Domain</span>
              </Link>
              <Link to="/bnbs" className="flex items-center px-12 py-5 bg-slate-950 border border-slate-800 text-slate-400 hover:text-white hover:border-amber-500/30 rounded-2xl font-bold transition-all active:scale-95 space-x-3 uppercase tracking-widest text-[11px]">
                <Home size={18} />
                <span>BnB Sanctuaries</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {favorites.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
