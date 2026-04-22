import React from 'react';
import { Search, Map as MapIcon, Calendar, Users, Star, Filter } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import { Property } from '../types';
import { cn } from '../lib/utils';

const MOCK_BNBS: Property[] = [
  {
    id: 'b1',
    title: 'Cozy Town Centre Studio',
    description: 'Perfect for business travelers. Fast WiFi and central location.',
    price: 3000,
    location: 'Town Centre, Eldoret',
    type: 'bnb',
    bedrooms: 1,
    bathrooms: 1,
    amenities: ['High Speed WiFi', 'Breakfast', 'Secure Parking'],
    images: ['https://picsum.photos/seed/bnb1/800/600'],
    hostId: 'h1',
    hostName: 'Mercy',
    hostPhone: '0744444444',
    coordinates: { lat: 0.5100, lng: 35.2800 },
    rating: 4.8,
    reviewsCount: 24
  },
  {
    id: 'b2',
    title: 'Luxury Elgon View Loft',
    description: 'Breathtaking views and premium finishes.',
    price: 8500,
    location: 'Elgon View, Eldoret',
    type: 'bnb',
    bedrooms: 2,
    bathrooms: 2,
    amenities: ['Bathtub', 'Balcony', 'Gym Access'],
    images: ['https://picsum.photos/seed/bnb2/800/600'],
    hostId: 'h2',
    hostName: 'David',
    hostPhone: '0755555555',
    coordinates: { lat: 0.5143, lng: 35.2698 },
    rating: 5.0,
    reviewsCount: 8
  },
  {
    id: 'b3',
    title: 'Affordable Annex Airbnb',
    description: 'Clean, quiet, and perfect for university visits.',
    price: 2500,
    location: 'Annex, Eldoret',
    type: 'bnb',
    bedrooms: 1,
    bathrooms: 1,
    amenities: ['Hot Water', 'Security'],
    images: ['https://picsum.photos/seed/bnb3/800/600'],
    hostId: 'h3',
    hostName: 'Paul',
    hostPhone: '0766666666',
    coordinates: { lat: 0.5300, lng: 35.3000 },
    rating: 4.5,
    reviewsCount: 15
  },
  {
    id: 'b4',
    title: 'Furnished 3BR for Groups',
    description: 'Large house perfect for families or project teams.',
    price: 15000,
    location: 'Kapsoya, Eldoret',
    type: 'bnb',
    bedrooms: 3,
    bathrooms: 2,
    amenities: ['Full Kitchen', 'Washing Machine', 'Private Yard'],
    images: ['https://picsum.photos/seed/bnb4/800/600'],
    hostId: 'h4',
    hostName: 'Eldoret Stays',
    hostPhone: '0777777777',
    coordinates: { lat: 0.5200, lng: 35.3200 },
    rating: 4.7,
    reviewsCount: 30
  }
] as Property[];

export default function BnBs() {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Search Header */}
      <div className="bg-slate-900 pt-16 pb-24 relative overflow-hidden border-b border-slate-800">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 blur-[100px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
           <h1 className="text-4xl md:text-6xl font-extralight text-white mb-8 tracking-tight">
             Luxury <span className="text-amber-500 font-bold italic-serif">BnB Stays</span>
           </h1>
           
           <div className="bg-slate-950 p-2 rounded-3xl border border-slate-800 shadow-2xl flex flex-col md:flex-row items-center gap-2 max-w-2xl mx-auto">
              <div className="flex-1 flex items-center px-6 space-x-3 border-r border-slate-800">
                <Calendar className="text-amber-500" size={18} />
                <input type="text" placeholder="Check-in — Check-out" className="w-full py-4 bg-transparent focus:outline-none text-xs font-bold text-white uppercase tracking-widest placeholder:text-slate-700" />
              </div>
              <div className="flex-1 flex items-center px-6 space-x-3">
                <Users className="text-amber-500" size={18} />
                <input type="text" placeholder="Guests" className="w-full py-4 bg-transparent focus:outline-none text-xs font-bold text-white uppercase tracking-widest placeholder:text-slate-700" />
              </div>
              <button className="w-full md:w-auto bg-amber-600 hover:bg-amber-500 text-white px-10 py-4 rounded-2xl font-bold transition-all shadow-lg shadow-amber-600/20 active:scale-95 uppercase tracking-widest text-[10px]">
                Search Stays
              </button>
           </div>
        </div>
      </div>

      {/* Categories / Tags */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 mb-20 relative z-20">
         <div className="bg-slate-900 p-4 rounded-[2rem] shadow-2xl border border-slate-800 flex items-center space-x-3 overflow-x-auto no-scrollbar">
            {['All Stays', 'Luxury Lofts', 'Budget Friendly', 'Entire Homes', 'Studio', 'Town Centre'].map((cat, i) => (
              <button 
                key={cat}
                className={cn(
                  "whitespace-nowrap px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all",
                  i === 0 ? "bg-amber-500 text-slate-950 shadow-lg" : "bg-slate-800 text-slate-500 hover:bg-slate-700 hover:text-white"
                )}
              >
                {cat}
              </button>
            ))}
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <div className="flex items-center justify-between mb-12 border-b border-slate-900 pb-6">
           <div>
              <h2 className="text-3xl font-bold text-white tracking-tight">Top Rated Stays</h2>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-2">Verified sanctuary listings</p>
           </div>
           <button className="flex items-center text-[10px] uppercase tracking-[0.2em] font-bold text-slate-500 hover:text-amber-500 transition-colors">
              <Filter size={14} className="mr-2" />
              Filter Stays
           </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {MOCK_BNBS.map((bnb) => (
            <PropertyCard key={bnb.id} property={bnb} />
          ))}
        </div>

        {/* Empty state mock hint */}
        {MOCK_BNBS.length === 0 && (
          <div className="text-center py-40 bg-slate-900/50 rounded-[4rem] border border-dashed border-slate-800">
             <Star size={48} className="mx-auto text-slate-800 mb-6" />
             <h3 className="text-xl font-bold text-white mb-2">No active stays match</h3>
             <p className="text-slate-500 font-medium">Try broadening your search or choosing another category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
