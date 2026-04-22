import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  MapPin, Bed, Bath, Share2, Heart, Shield, 
  MessageCircle, Phone, Info, Star, ChevronLeft, 
  Wifi, Car, Tv, Droplets, Zap
} from 'lucide-react';
import { motion } from 'motion/react';
import { Property } from '../types';
import { cn } from '../lib/utils';

// Helper to get mock property since we don't have a backend yet
const getPropertyById = (id: string): Property | undefined => {
  // Combine all mock data
  return [
    {
      id: '1',
      title: 'Luxury 2 Bedroom Apartment in Elgon View',
      description: 'Experience luxury living in one of Eldoret most prestigious neighborhoods. This beautifully finished 2-bedroom apartment features master ensuite bedrooms, a spacious balcony with panoramic views of the city, and a modern open-plan kitchen. The building is equipped with 24/7 CCTV surveillance, a backup borehole, and ample parking space. Located just 10 minutes from the town centre, it offers both convenience and serenity.',
      price: 45000,
      location: 'Elgon View, Eldoret',
      type: 'rental' as const,
      bedrooms: 2,
      bathrooms: 2,
      amenities: ['CCTV', 'Parking', 'Borehole', 'Balcony', 'Master Ensuite'],
      images: [
        'https://picsum.photos/seed/apt1/1200/800',
        'https://picsum.photos/seed/apt1-2/1200/800',
        'https://picsum.photos/seed/apt1-3/1200/800'
      ],
      hostId: 'host1',
      hostName: 'Kevin Kahari',
      hostPhone: '0700000000',
      coordinates: { lat: 0.5143, lng: 35.2698 }
    }
  ].find(p => p.id === id);
};

export default function PropertyDetails() {
  const { id } = useParams();
  const property = getPropertyById(id || '1');
  const [activeImage, setActiveImage] = React.useState(0);

  if (!property) return <div className="py-20 text-center">Property not found</div>;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 pb-32">
      {/* Navigation & Actions Bar */}
      <div className="bg-slate-900 border-b border-slate-800 sticky top-20 z-40 backdrop-blur-md bg-slate-900/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link to={property.type === 'bnb' ? '/bnbs' : '/rentals'} className="flex items-center text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-amber-500 transition-colors">
            <ChevronLeft size={16} className="mr-2" />
            Return to Search
          </Link>
          <div className="flex items-center space-x-6 uppercase tracking-widest text-[10px] font-bold">
            <button className="flex items-center text-slate-400 hover:text-white transition-colors">
              <Share2 size={14} className="mr-2" />
              Share
            </button>
            <button className="flex items-center text-slate-400 hover:text-red-500 transition-colors">
              <Heart size={14} className="mr-2" />
              Save
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-20">
            {/* Image Gallery */}
            <section className="space-y-4">
              <div className="aspect-[16/9] rounded-[3rem] overflow-hidden shadow-2xl border border-slate-800 bg-slate-900">
                <img 
                  src={property.images[activeImage]} 
                  alt={property.title} 
                  className="w-full h-full object-cover opacity-80"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex space-x-4 overflow-x-auto pb-4 no-scrollbar">
                {property.images.map((img, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={cn(
                      "w-24 h-24 rounded-2xl overflow-hidden border-2 transition-all flex-shrink-0 bg-slate-900",
                      activeImage === idx ? "border-amber-500" : "border-slate-800 opacity-50 hover:opacity-100"
                    )}
                  >
                    <img src={img} className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            </section>

            {/* Title and Stats */}
            <section className="bg-slate-900/50 p-12 rounded-[3.5rem] border border-slate-900">
               <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-12">
                  <div>
                    <span className="text-amber-500 font-bold tracking-[0.2em] text-[10px] uppercase mb-4 block">Official Listing</span>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight italic-serif">{property.title}</h1>
                    <div className="flex items-center text-slate-400 font-bold uppercase tracking-widest text-xs">
                      <MapPin size={14} className="mr-2 text-amber-500" />
                      {property.location}
                    </div>
                  </div>
                  <div className="text-left md:text-right">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Price Index</p>
                    <p className="text-5xl font-bold text-white tracking-tighter italic-serif">
                      KSh {property.price.toLocaleString()}
                      <span className="text-[10px] font-bold text-slate-500 ml-4 uppercase tracking-widest">
                        {property.type === 'bnb' ? '/ night' : '/ month'}
                      </span>
                    </p>
                  </div>
               </div>

               <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-12 border-t border-slate-800/50">
                  {[
                    { icon: <Bed size={20} />, label: "Bedrooms", val: `${property.bedrooms} BR` },
                    { icon: <Bath size={20} />, label: "Bathrooms", val: `${property.bathrooms} BT` },
                    { icon: <Shield size={20} />, label: "Security", val: "24/7 Verified" },
                    { icon: <Star size={20} className="fill-amber-500 text-amber-500" />, label: "User Rating", val: property.rating || "New" }
                  ].map((stat, i) => (
                    <div key={i} className="flex flex-col items-center justify-center p-8 bg-slate-900 rounded-[2rem] text-center border border-slate-800/50">
                       <span className="text-amber-500 mb-4">{stat.icon}</span>
                       <p className="text-[9px] font-bold text-slate-500 uppercase tracking-tighter mb-2">{stat.label}</p>
                       <p className="text-lg font-bold text-white tracking-tight">{stat.val}</p>
                    </div>
                  ))}
               </div>
            </section>

            {/* Description */}
            <section className="bg-slate-900/30 p-12 rounded-[3.5rem] border border-slate-900">
               <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500 mb-10 border-l-2 border-amber-500 pl-4">Property Narrative</h3>
               <p className="text-lg text-slate-400 leading-relaxed font-medium italic-serif">
                 {property.description}
               </p>
            </section>

            {/* Amenities */}
            <section className="bg-slate-900/30 p-12 rounded-[3.5rem] border border-slate-900">
               <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500 mb-10">Premium Amenities</h3>
               <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {property.amenities.map((amenity) => (
                    <div key={amenity} className="flex items-center space-x-4 p-6 bg-slate-900 rounded-2xl border border-slate-850">
                       <div className="bg-slate-800 p-2 rounded-xl text-amber-500">
                          <Zap size={14} />
                       </div>
                       <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{amenity}</span>
                    </div>
                  ))}
               </div>
            </section>
          </div>

          {/* Sidebar / Actions */}
          <div className="space-y-8">
             {/* Contact Host Card */}
             <div className="bg-slate-900 p-10 rounded-[3rem] shadow-2xl border border-slate-800 sticky top-40 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 blur-[40px] pointer-events-none"></div>
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-8">Direct Booking</h3>
                
                <div className="flex items-center space-x-6 mb-12 p-6 bg-slate-950 rounded-[2rem] border border-slate-800">
                   <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center text-white font-bold text-2xl border border-slate-700 shadow-sm">
                      {property.hostName.charAt(0)}
                   </div>
                   <div>
                      <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">Official Host</p>
                      <h4 className="font-bold text-white tracking-tight">{property.hostName}</h4>
                      <p className="text-[9px] font-bold text-green-500 flex items-center mt-1 uppercase tracking-widest">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                        Active
                      </p>
                   </div>
                </div>

                <div className="space-y-4">
                   <button className="w-full py-5 bg-amber-600 hover:bg-amber-500 text-slate-950 rounded-2xl font-bold flex items-center justify-center transition-all shadow-xl shadow-amber-600/20 active:scale-95 uppercase tracking-widest text-[10px]">
                      {property.type === 'bnb' ? 'Instant Reserve' : 'Book Viewing'}
                   </button>
                   <button className="w-full py-5 bg-slate-800 hover:bg-slate-700 text-white rounded-2xl font-bold flex items-center justify-center transition-all active:scale-95 uppercase tracking-widest text-[10px] space-x-2">
                      <MessageCircle size={16} className="text-amber-500" />
                      <span>WhatsApp Agent</span>
                   </button>
                </div>

                <div className="mt-10 pt-10 border-t border-slate-800/50 text-center">
                  <div className="text-[9px] font-bold uppercase tracking-[0.4em] text-slate-700 inline-block border border-slate-800 px-4 py-2 rounded-full mb-4">
                    ELDOSTAYS SECURE
                  </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
