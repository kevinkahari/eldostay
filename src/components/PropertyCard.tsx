import React from 'react';
import { Link } from 'react-router-dom';
import { Bed, Bath, MapPin, Star, Heart, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { Property } from '../types';
import { cn } from '../lib/utils';

interface PropertyCardProps {
  property: Property;
  compact?: boolean;
  key?: string;
}

export default function PropertyCard({ property, compact = false }: PropertyCardProps) {
  const [isLiked, setIsLiked] = React.useState(false);

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-slate-900 rounded-[2rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all border border-slate-800 group"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={property.images[0] || 'https://picsum.photos/seed/house/800/600'}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
        <div className="absolute top-4 right-4">
          <span className={cn(
            "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter shadow-lg backdrop-blur-md",
            property.type === 'bnb' ? "bg-amber-500 text-slate-950" : "bg-blue-600 text-white"
          )}>
            {property.type === 'bnb' ? 'Luxury BnB' : 'Premium Rental'}
          </span>
        </div>
        
        <div className="absolute bottom-4 left-4">
           <div className="text-xl font-bold text-white tracking-tight drop-shadow-md">{property.title}</div>
           <div className="text-xs text-slate-300 flex items-center gap-1 font-medium">
             <MapPin size={12} className="text-amber-500" />
             {property.location}
           </div>
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex gap-4">
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Beds</span>
              <span className="text-white font-bold text-sm tracking-tight">{property.bedrooms} BR</span>
            </div>
            <div className="flex flex-col border-l border-slate-800 pl-4">
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Bath</span>
              <span className="text-white font-bold text-sm tracking-tight">{property.bathrooms} BT</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-amber-500 text-lg font-bold">KSh {property.price.toLocaleString()}</div>
            <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">
              {property.type === 'bnb' ? 'per night' : 'per month'}
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <Link 
            to={`/property/${property.id}`}
            className="flex-1 text-center bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 rounded-xl transition-all text-sm uppercase tracking-widest"
          >
            Details
          </Link>
          <button className="bg-amber-600 hover:bg-amber-500 text-white p-3 rounded-xl transition-all shadow-lg shadow-amber-600/20">
            <Phone size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
