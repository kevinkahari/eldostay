export type PropertyType = 'rental' | 'bnb' | 'hostel' | 'apartment';

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  type: PropertyType;
  bedrooms: number;
  bathrooms: number;
  amenities: string[];
  images: string[];
  hostId: string;
  hostName: string;
  hostAvatar?: string;
  hostPhone: string;
  hostWhatsApp?: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  rating?: number;
  reviewsCount?: number;
  availabilityStatus?: 'available' | 'booked' | 'maintenance';
}

export interface Review {
  id: string;
  propertyId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Booking {
  id: string;
  propertyId: string;
  userId: string;
  startDate: string;
  endDate: string;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}
