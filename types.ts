
export type PropertyType = 'Apartment' | 'Villa' | 'Commercial' | 'Plot' | 'Penthouse';
export type ListingStatus = 'For Sale' | 'For Rent';

export interface Agent {
  id: string;
  name: string;
  role: string;
  image: string;
  phone: string;
  email: string;
  bio: string;
}

export interface Property {
  id: string;
  title: string;
  slug: string;
  price: number;
  priceUnit: 'Cr' | 'Lakh' | 'K/mo';
  location: string;
  address: string;
  city: string;
  type: PropertyType;
  status: ListingStatus;
  bedrooms: number;
  bathrooms: number;
  area: number; // sqft
  description: string;
  amenities: string[];
  images: string[];
  featured: boolean;
  agentId: string;
  createdAt: string;
  coordinates: { lat: number; lng: number };
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  image: string;
  tags: string[];
}

export interface Lead {
  id: string;
  client: {
    name: string;
    email: string;
    phone: string;
  };
  property?: {
    id: string;
    title: string;
    formattedPrice: string;
    location: string;
  };
  message: string;
  status: 'New' | 'Contacted' | 'Closed';
  date: string;
}

export interface SiteConfig {
  name: string;
  phone: string;
  email: string;
  address: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
}
