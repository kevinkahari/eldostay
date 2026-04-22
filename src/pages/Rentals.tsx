import React from 'react';
import { Search, Filter, SlidersHorizontal, Map as MapIcon, Grid, List as ListIcon } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import { Property } from '../types';
import { cn } from '../lib/utils';

const MOCK_RENTALS: Property[] = [
  {
    id: '1',
    title: 'Modern 1 Bedroom Apartment',
    description: 'Beautifully finished apartment in Elgon View.',
    price: 25000,
    location: 'Elgon View, Eldoret',
    type: 'rental',
    bedrooms: 1,
    bathrooms: 1,
    amenities: ['CCTV', 'Parking', 'Borehole'],
    images: ['https://picsum.photos/seed/rent1/800/600'],
    hostId: 'host1',
    hostName: 'Admin',
    hostPhone: '0700000000',
    coordinates: { lat: 0.5143, lng: 35.2698 }
  },
  {
    id: '2',
    title: 'Spacious 2 Bedroom in Annex',
    description: 'Perfect for students or small families.',
    price: 35000,
    location: 'Annex, Eldoret',
    type: 'rental',
    bedrooms: 2,
    bathrooms: 2,
    amenities: ['Water Tank', 'Secure Gate'],
    images: ['https://picsum.photos/seed/rent2/800/600'],
    hostId: 'host2',
    hostName: 'Sarah',
    hostPhone: '0711111111',
    coordinates: { lat: 0.5300, lng: 35.3000 }
  },
  {
    id: '3',
    title: 'Bedsitter near Moi University',
    description: 'Clean and affordable bedsitter for students.',
    price: 8500,
    location: 'Main Campus, Talai',
    type: 'rental',
    bedrooms: 1,
    bathrooms: 1,
    amenities: ['Close to University', 'Wired Internet'],
    images: ['https://picsum.photos/seed/rent3/800/600'],
    hostId: 'host3',
    hostName: 'Hostel Manager',
    hostPhone: '0722222222',
    coordinates: { lat: 0.5200, lng: 35.2500 }
  },
  {
    id: '4',
    title: '3 Bedroom Townhouse',
    description: 'New townhouse in a gated community.',
    price: 65000,
    location: 'Kapseret, Eldoret',
    type: 'rental',
    bedrooms: 3,
    bathrooms: 3,
    amenities: ['Gated Community', 'Backyard'],
    images: ['https://picsum.photos/seed/rent4/800/600'],
    hostId: 'host4',
    hostName: 'Elite Realty',
    hostPhone: '0733333333',
    coordinates: { lat: 0.4500, lng: 35.2000 }
  }
] as Property[];

export default function Rentals() {
  const [viewMode, setViewMode] = React.useState<'grid' | 'list'>('grid');

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Page Header */}
      <section className="bg-slate-900 border-b border-slate-800 pt-16 pb-12 px-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2 tracking-tight italic-serif">Premium Rentals</h1>
            <p className="text-slate-400 font-medium">Long-term housing in Eldoret's finest neighborhoods</p>
          </div>
          <div className="flex bg-slate-800 p-1 rounded-full border border-slate-700">
            <button
              onClick={() => setViewMode('grid')}
              className={cn(
                "p-3 rounded-full transition-all",
                viewMode === 'grid' ? "bg-amber-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
              )}
            >
              <Grid size={18} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={cn(
                "p-3 rounded-full transition-all",
                viewMode === 'list' ? "bg-amber-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
              )}
            >
              <ListIcon size={18} />
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="w-full lg:w-72 flex-shrink-0 space-y-8">
            <div className="bg-slate-900 p-8 rounded-[2rem] border border-slate-800 shadow-xl">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-bold text-white uppercase tracking-[0.2em] text-[10px]">Filter Results</h3>
                <SlidersHorizontal size={14} className="text-amber-500" />
              </div>

              <div className="space-y-10">
                {/* Search */}
                <div className="space-y-4">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Search Keywords</label>
                  <div className="relative font-bold">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                    <input 
                      type="text" 
                      placeholder="e.g. Studio"
                      className="w-full bg-slate-800 border-transparent rounded-xl py-3 pl-12 pr-4 text-sm text-white focus:bg-slate-950 focus:border-amber-500/30 transition-all font-bold placeholder:text-slate-700"
                    />
                  </div>
                </div>

                {/* Price Range */}
                <div className="space-y-4">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Monthly Budget</label>
                  <select className="w-full bg-slate-800 border-transparent rounded-xl py-3 px-4 text-sm text-white focus:bg-slate-950 transition-all font-bold cursor-pointer">
                    <option className="bg-slate-900">Any Price</option>
                    <option className="bg-slate-900">Under 10k</option>
                    <option className="bg-slate-900">10k - 25k</option>
                    <option className="bg-slate-900">25k - 50k</option>
                    <option className="bg-slate-900">Over 50k</option>
                  </select>
                </div>

                {/* Property Type */}
                <div className="space-y-4">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Stay Type</label>
                  <div className="space-y-2">
                    {['Bedsitter', '1 Bedroom', '2 Bedroom', '3+ Bedroom', 'Hostel'].map((type) => (
                      <label key={type} className="flex items-center space-x-3 cursor-pointer group">
                        <div className="w-5 h-5 rounded border border-slate-700 flex items-center justify-center group-hover:border-amber-500/50 transition-colors bg-slate-800">
                        </div>
                        <span className="text-sm font-medium text-slate-400 group-hover:text-white transition-colors uppercase tracking-widest text-[11px] font-bold">{type}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
              
              <button className="w-full mt-10 py-5 bg-amber-600 hover:bg-amber-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-amber-600/20 text-xs uppercase tracking-widest">
                 Apply Filters
              </button>
            </div>
          </aside>

          {/* Main Listings Area */}
          <div className="flex-grow">
            <div className={cn(
              "grid gap-8",
              viewMode === 'grid' ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-2" : "grid-cols-1"
            )}>
              {MOCK_RENTALS.map((property) => (
                <PropertyCard 
                  key={property.id} 
                  property={property} 
                  compact={viewMode === 'list'} 
                />
              ))}
            </div>
            
            {/* Pagination Placeholder */}
            <div className="mt-20 flex justify-center space-x-2">
               {[1, 2, 3].map(n => (
                 <button key={n} className={cn(
                   "w-12 h-12 rounded-xl font-bold text-xs transition-all",
                   n === 1 ? "bg-amber-600 text-white shadow-lg shadow-amber-600/20" : "bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
                 )}>
                   {n}
                 </button>
               ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
