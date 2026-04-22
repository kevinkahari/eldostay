import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Property } from '../types';
import { Link } from 'react-router-dom';
import { Home, MapPin, Navigation } from 'lucide-react';

// Fix for default marker icons in Leaflet with React
// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const ALL_PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'Luxury 2 Bedroom Apartment',
    price: 45000,
    location: 'Elgon View, Eldoret',
    type: 'rental',
    bedrooms: 2,
    bathrooms: 2,
    amenities: [],
    images: ['https://picsum.photos/seed/apt1/800/600'],
    hostId: 'h1', hostName: 'Kevin', hostPhone: '0700',
    coordinates: { lat: 0.5143, lng: 35.2698 }
  },
  {
    id: '2',
    title: 'Modern Studio BnB',
    price: 3500,
    location: 'Town Centre, Eldoret',
    type: 'bnb',
    bedrooms: 1, bathrooms: 1, amenities: [],
    images: ['https://picsum.photos/seed/bnb1/800/600'],
    hostId: 'h2', hostName: 'Sarah', hostPhone: '0711',
    coordinates: { lat: 0.5100, lng: 35.2800 }
  },
  {
    id: '3',
    title: 'Student Hostel',
    price: 8000,
    location: 'Talai, Eldoret',
    type: 'hostel',
    bedrooms: 1, bathrooms: 1, amenities: [],
    images: ['https://picsum.photos/seed/hostel1/800/600'],
    hostId: 'h3', hostName: 'Hostel Mgr', hostPhone: '0722',
    coordinates: { lat: 0.5200, lng: 35.2500 }
  }
] as Property[];

export default function MapView() {
  const eldoretCenter: [number, number] = [0.5143, 35.2698];

  return (
    <div className="h-[calc(100vh-80px)] w-full relative bg-slate-950">
      <div className="absolute top-10 left-10 z-[1000] max-w-sm w-full space-y-6">
        <div className="bg-slate-900/90 backdrop-blur-xl p-10 rounded-[2.5rem] shadow-2xl border border-slate-800">
          <div className="flex items-center gap-3 mb-6">
             <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse"></div>
             <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em]">Live Node Map</span>
          </div>
          <h2 className="text-3xl font-bold text-white mb-4 tracking-tight italic-serif">Explore Eldoret</h2>
          <p className="text-xs text-slate-400 font-medium leading-relaxed">
            Navigate through premium rentals and short-stays geographically. Intersect markers for deep property insights.
          </p>
          <div className="mt-8 flex space-x-2 overflow-x-auto pb-4 no-scrollbar">
            {['All Node', 'Rentals', 'BnB Stays'].map(tag => (
              <button key={tag} className="px-6 py-2.5 bg-slate-950 text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-white rounded-full transition-all border border-slate-800 hover:border-amber-500/50">
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      <MapContainer 
        center={eldoretCenter} 
        zoom={13} 
        className="h-full w-full z-0 grayscale hue-rotate-[200deg] invert-[0.9] opacity-80"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        {ALL_PROPERTIES.map((property) => (
          <Marker 
            key={property.id} 
            position={[property.coordinates.lat, property.coordinates.lng]}
          >
            <Popup className="property-popup">
              <div className="w-72 p-1 bg-slate-900 rounded-[2rem] border border-slate-800 shadow-2xl overflow-hidden">
                 <div className="aspect-video rounded-[1.5rem] overflow-hidden mb-4">
                    <img src={property.images[0]} alt="" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                 </div>
                 <div className="px-5 pb-6">
                    <h3 className="font-bold text-white mb-2 italic-serif text-lg">{property.title}</h3>
                    <div className="flex items-center text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-6">
                      <MapPin size={12} className="mr-2 text-amber-500" />
                      {property.location}
                    </div>
                    <div className="flex items-center justify-between">
                       <p className="font-bold text-white text-lg tracking-tighter">
                         KES {property.price.toLocaleString()}
                       </p>
                       <Link 
                         to={`/property/${property.id}`} 
                         className="text-[10px] font-bold text-slate-950 bg-amber-500 px-6 py-2.5 rounded-full hover:bg-amber-400 transition-all uppercase tracking-widest"
                       >
                         Inquire
                       </Link>
                    </div>
                 </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
