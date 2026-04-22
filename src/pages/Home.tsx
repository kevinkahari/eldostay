import React from 'react';
import { Search, Home as HomeIcon, Map as MapIcon, Shield, Zap, Filter, Hotel } from 'lucide-react';
import { motion } from 'motion/react';
import PropertyCard from '../components/PropertyCard';
import { Property } from '../types';
import { cn } from '../lib/utils';

// Mock data for featured properties
const FEATURED_PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'Luxury 2 Bedroom Apartment',
    description: 'Beautifully finished apartment in Elgon View.',
    price: 45000,
    location: 'Elgon View, Eldoret',
    type: 'rental',
    bedrooms: 2,
    bathrooms: 2,
    amenities: ['CCTV', 'Parking', 'Borehole'],
    images: ['https://picsum.photos/seed/apt1/800/600'],
    hostId: 'host1',
    hostName: 'Admin',
    hostPhone: '0700000000',
    coordinates: { lat: 0.5143, lng: 35.2698 }
  },
  {
    id: '2',
    title: 'Modern Studio BnB',
    description: 'Fully furnished studio perfect for short stays.',
    price: 3500,
    location: 'Town Centre, Eldoret',
    type: 'bnb' as const,
    bedrooms: 1,
    bathrooms: 1,
    amenities: ['WiFi', 'Smart TV', 'Hot Shower'],
    images: ['https://picsum.photos/seed/bnb1/800/600'],
    hostId: 'host2',
    hostName: 'Sarah',
    hostPhone: '0711111111',
    coordinates: { lat: 0.5100, lng: 35.2800 },
    rating: 4.9,
    reviewsCount: 12
  },
  {
    id: '3',
    title: 'Affordable Student Hostel',
    description: 'Safe and convenient hostels near Moi University.',
    price: 8000,
    location: 'Talai, Eldoret',
    type: 'hostel' as const,
    bedrooms: 1,
    bathrooms: 1,
    amenities: ['Security', 'Water'],
    images: ['https://picsum.photos/seed/hostel1/800/600'],
    hostId: 'host3',
    hostName: 'Management',
    hostPhone: '0722222222',
    coordinates: { lat: 0.5200, lng: 35.2500 }
  },
  {
    id: '4',
    title: 'Serene Family Villa',
    description: 'Spacious 4 bedroom villa with a garden.',
    price: 120000,
    location: 'Annex, Eldoret',
    type: 'rental',
    bedrooms: 4,
    bathrooms: 3,
    amenities: ['Garden', 'Garage', 'Fence'],
    images: ['https://picsum.photos/seed/villa1/800/600'],
    hostId: 'host4',
    hostName: 'John Doe',
    hostPhone: '0733333333',
    coordinates: { lat: 0.5300, lng: 35.3000 }
  }
] as Property[];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero Background"
            className="w-full h-full object-cover opacity-20 grayscale"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-slate-950/60 to-slate-950"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <span className="text-amber-500 font-bold tracking-[0.2em] text-xs uppercase mb-6 block">Premium Living in Eldoret</span>
            <h1 className="text-6xl md:text-8xl font-extralight text-white leading-tight mb-8 tracking-tight">
              Find Your Perfect <br/>
              <span className="font-bold italic-serif text-amber-500">Home & Stay</span>
            </h1>
            <p className="text-slate-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
              Discover the finest rentals, luxury apartments, and cozy Airbnb stays across Eldoret city. From Elgon View to Kapseret.
            </p>
          </motion.div>

          {/* Search Bar - Elegant Dark Style */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 p-2 rounded-3xl flex flex-col md:flex-row items-center gap-2 shadow-2xl w-full max-w-4xl"
          >
            <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-2 px-6 py-2 w-full">
              <div className="flex flex-col text-left">
                <label className="text-[10px] uppercase font-bold text-slate-500 mb-1 tracking-widest">Location</label>
                <select className="bg-transparent text-white text-sm outline-none cursor-pointer border-none p-0 focus:ring-0 font-bold tracking-tight">
                  <option className="bg-slate-900">Elgon View</option>
                  <option className="bg-slate-900">Annex</option>
                  <option className="bg-slate-900">Town Centre</option>
                </select>
              </div>
              <div className="flex flex-col text-left border-l border-slate-800 pl-6">
                <label className="text-[10px] uppercase font-bold text-slate-500 mb-1 tracking-widest">Type</label>
                <select className="bg-transparent text-white text-sm outline-none cursor-pointer border-none p-0 focus:ring-0 font-bold tracking-tight">
                  <option className="bg-slate-900">Apartment</option>
                  <option className="bg-slate-900">Hostel</option>
                  <option className="bg-slate-900">Luxury BnB</option>
                </select>
              </div>
              <div className="flex flex-col text-left border-l border-slate-800 pl-6">
                <label className="text-[10px] uppercase font-bold text-slate-500 mb-1 tracking-widest">Price Range</label>
                <input type="text" placeholder="20k - 100k" className="bg-transparent text-white text-sm outline-none border-none p-0 focus:ring-0 font-bold placeholder:text-slate-700"/>
              </div>
            </div>
            <button className="bg-amber-600 hover:bg-amber-500 p-5 rounded-2xl transition-all shadow-lg shadow-amber-600/20 w-full md:w-auto flex items-center justify-center">
              <Search className="w-6 h-6 text-white" />
            </button>
          </motion.div>

          {/* Quick Stats */}
          <div className="flex flex-wrap justify-center gap-12 mt-16 pb-12">
            {[
              { label: "Active Listings", val: "1,200+" },
              { label: "User Rating", val: "4.9" },
              { label: "Agent Support", val: "24/7" }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-bold text-white mb-2">{stat.val}</div>
                <div className="text-[10px] text-slate-500 uppercase font-bold tracking-[0.2em]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-32 bg-slate-950 border-t border-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div className="max-w-xl">
              <span className="text-amber-500 font-bold tracking-[0.2em] text-[10px] uppercase mb-4 block">Handpicked for You</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">Featured Collections</h2>
              <p className="text-slate-400 font-medium leading-relaxed italic-serif text-lg opacity-80">Refined stays in Eldoret's most exclusive neighborhoods.</p>
            </div>
            <div className="flex items-center gap-3 bg-slate-900 p-1.5 rounded-full border border-slate-800">
               <button className="px-8 py-3 bg-amber-600 text-white rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg shadow-amber-600/20">
                 Rentals
               </button>
               <button className="px-8 py-3 text-slate-400 hover:text-white transition-colors rounded-full text-[10px] font-bold uppercase tracking-widest">
                 BnBs
               </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURED_PROPERTIES.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us - Dark Grid Style */}
      <section className="py-32 bg-slate-900 border-y border-slate-800 relative z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <span className="text-amber-500 font-bold tracking-[0.2em] text-[10px] uppercase mb-6 block">Our Distinction</span>
            <h2 className="text-4xl font-bold text-white tracking-tight">The Eldostays Advantage</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-1px bg-slate-800 border border-slate-800 rounded-[3rem] overflow-hidden shadow-2xl">
            {[
              {
                icon: <Shield className="text-amber-500" size={24} />,
                title: "Certified Safety",
                desc: "Every property undergoes a rigorous 50-point inspection before listing."
              },
              {
                icon: <Zap className="text-amber-500" size={24} />,
                title: "Instant Booking",
                desc: "Real-time calendar updates and direct confirmation for all BnB stays."
              },
              {
                icon: <MapIcon className="text-amber-500" size={24} />,
                title: "Local Precision",
                desc: "Curated locational data including nearby utilities, shops, and security posts."
              }
            ].map((feature, i) => (
              <div 
                key={i}
                className="p-16 bg-slate-900 flex flex-col items-center text-center group hover:bg-slate-950 transition-all duration-500"
              >
                <div className="bg-slate-800 w-16 h-16 rounded-2xl flex items-center justify-center mb-10 shadow-lg group-hover:scale-110 group-hover:bg-amber-500/10 transition-all">
                  {feature.icon}
                </div>
                <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-[0.2em]">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed font-medium text-sm">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-slate-950">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-gradient-to-r from-slate-900 to-indigo-950 p-20 rounded-[4rem] text-center border border-slate-800 relative shadow-2xl overflow-hidden">
             <div className="absolute top-0 right-0 p-10 opacity-10">
               <Hotel size={200} className="text-amber-500" />
             </div>
             
             <div className="relative z-10">
               <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 tracking-tight italic-serif leading-tight">Host Your Property in <br/> the City of Champions</h2>
               <p className="text-slate-400 mb-12 text-lg font-medium leading-relaxed max-w-xl mx-auto">
                 Join Eldoret's elite hosting community. List your rental or BnB today and connect with premium tenants.
               </p>
               <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                 <button className="w-full sm:w-auto bg-amber-600 hover:bg-amber-500 text-white font-bold py-5 px-12 rounded-full transition-all shadow-xl shadow-amber-600/30 active:scale-95 uppercase tracking-widest text-xs">
                   Get Started Now
                 </button>
                 <button className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 text-white font-bold py-5 px-12 rounded-full transition-all active:scale-95 uppercase tracking-widest text-xs">
                   Agent Support
                 </button>
               </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
