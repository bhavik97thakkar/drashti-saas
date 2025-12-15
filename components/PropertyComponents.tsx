import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Bed, Bath, Square, MapPin, Heart, Search, Filter, X, ImageOff, ChevronDown } from 'lucide-react';
import { Property } from '../types';
import { Card, Button } from './Common';
import { cms } from '../services/cms';

interface PropertyCardProps {
  property: Property;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <Card className="group hover:shadow-xl transition-shadow duration-300 h-full flex flex-col bg-white">
      <div className="relative overflow-hidden h-64 bg-gray-100">
        <Link to={`/properties/${property.slug}`}>
          {!imgError ? (
            <img 
              src={property.images[0]} 
              alt={property.title} 
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
                <ImageOff size={32} className="mb-2 opacity-50" />
                <span className="text-xs font-medium">Image not available</span>
            </div>
          )}
        </Link>
        <div className={`absolute top-4 left-4 text-xs font-bold px-3 py-1.5 rounded shadow ${property.status === 'For Sale' ? 'bg-primary text-white' : 'bg-accent text-white'}`}>
          {property.status}
        </div>
        <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/70 to-transparent">
           <h3 className="text-xl font-bold text-white">
             ₹ {property.price} {property.priceUnit}
           </h3>
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="mb-4">
          <div className="flex justify-between items-start mb-1">
             <span className="text-xs font-semibold text-accent uppercase tracking-wider">{property.type}</span>
          </div>
          <Link to={`/properties/${property.slug}`} className="block">
            <h3 className="text-lg font-bold text-gray-900 line-clamp-1 group-hover:text-primary transition-colors">
              {property.title}
            </h3>
          </Link>
          <div className="flex items-center text-gray-500 text-sm mt-2">
            <MapPin size={14} className="mr-1 text-gray-400" />
            {property.location}, {property.city}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 border-t border-gray-100 pt-4 mt-auto">
          <div className="flex flex-col items-center justify-center text-center">
             <Bed size={18} className="text-gray-400 mb-1" />
             <span className="text-xs font-medium text-gray-600">{property.bedrooms} Beds</span>
          </div>
          <div className="flex flex-col items-center justify-center text-center border-l border-gray-100">
             <Bath size={18} className="text-gray-400 mb-1" />
             <span className="text-xs font-medium text-gray-600">{property.bathrooms} Baths</span>
          </div>
          <div className="flex flex-col items-center justify-center text-center border-l border-gray-100">
             <Square size={18} className="text-gray-400 mb-1" />
             <span className="text-xs font-medium text-gray-600">{property.area} sqft</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export interface FilterState {
  status: string;
  type: string;
  location: string;
  minPrice: string;
  maxPrice: string;
  bedrooms: string;
  bathrooms: string;
  minArea: string;
  maxArea: string;
}

export const PropertyFilter: React.FC<{ 
  onFilter: (filters: FilterState) => void,
  initialLocation?: string
}> = ({ onFilter, initialLocation = '' }) => {
  const [filters, setFilters] = useState<FilterState>({
    status: '',
    type: '',
    location: initialLocation,
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    bathrooms: '',
    minArea: '',
    maxArea: '',
  });

  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Debounce Location Search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (filters.location.length < 2) {
        setSuggestions([]);
        return;
      }
      const allProps = cms.getProperties();
      const term = filters.location.toLowerCase();
      const matches = new Set<string>();
      
      allProps.forEach(p => {
        if(p.location.toLowerCase().includes(term)) matches.add(p.location);
        if(p.city.toLowerCase().includes(term)) matches.add(p.city);
        if(p.title.toLowerCase().includes(term)) matches.add(p.title);
      });
      setSuggestions(Array.from(matches).slice(0, 5));
    }, 300);

    return () => clearTimeout(timer);
  }, [filters.location]);

  // Sync initial location
  useEffect(() => {
    if(initialLocation) {
        setFilters(prev => ({...prev, location: initialLocation}));
    }
  }, [initialLocation]);

  // Click Outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleChange = (field: keyof FilterState, value: string) => {
    const newFilters = { ...filters, [field]: value };
    setFilters(newFilters);
    onFilter(newFilters);
  };

  const handleReset = () => {
    const empty: FilterState = {
        status: '', type: '', location: '', minPrice: '', maxPrice: '',
        bedrooms: '', bathrooms: '', minArea: '', maxArea: ''
    };
    setFilters(empty);
    onFilter(empty);
  };

  const selectSuggestion = (val: string) => {
    handleChange('location', val);
    setShowSuggestions(false);
  };

  return (
    <Card className="p-6 bg-white shadow-lg border border-gray-100 sticky top-28">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-serif font-bold flex items-center gap-2"><Filter size={18} /> Filters</h3>
        <button onClick={handleReset} className="text-xs text-primary font-bold hover:underline">Reset All</button>
      </div>
      
      <div className="space-y-6">
        {/* Location Search */}
        <div className="relative" ref={wrapperRef}>
           <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5 block">Location</label>
           <div className="relative">
             <input 
                type="text" 
                placeholder="Search area, city..." 
                className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                value={filters.location}
                onChange={(e) => {
                    handleChange('location', e.target.value);
                    setShowSuggestions(true);
                }}
                onFocus={() => { if(suggestions.length > 0) setShowSuggestions(true); }}
             />
             <Search size={16} className="absolute left-3 top-3 text-gray-400" />
             {filters.location && (
                 <button 
                    onClick={() => { handleChange('location', ''); setSuggestions([]); }}
                    className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                 >
                    <X size={14} />
                 </button>
             )}
           </div>
           
           {showSuggestions && suggestions.length > 0 && (
               <div className="absolute z-50 top-full left-0 w-full mt-1 bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden">
                   {suggestions.map((s, i) => (
                       <div 
                         key={i} 
                         onClick={() => selectSuggestion(s)}
                         className="px-4 py-2 hover:bg-gray-50 cursor-pointer text-sm text-gray-700 border-b border-gray-50 last:border-0 flex items-center gap-2"
                       >
                         <MapPin size={12} className="text-gray-400" /> {s}
                       </div>
                   ))}
               </div>
           )}
        </div>

        {/* Status & Type */}
        <div className="grid grid-cols-2 gap-3">
           <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5 block">Status</label>
              <div className="relative">
                <select 
                    className="w-full px-3 py-2.5 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white text-sm appearance-none"
                    value={filters.status}
                    onChange={e => handleChange('status', e.target.value)}
                >
                    <option value="">Any</option>
                    <option value="For Sale">Buy</option>
                    <option value="For Rent">Rent</option>
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
           </div>
           <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5 block">Type</label>
              <div className="relative">
                <select 
                    className="w-full px-3 py-2.5 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white text-sm appearance-none"
                    value={filters.type}
                    onChange={e => handleChange('type', e.target.value)}
                >
                    <option value="">Any</option>
                    <option value="Apartment">Apartment</option>
                    <option value="Villa">Villa</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Penthouse">Penthouse</option>
                    <option value="Plot">Plot</option>
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
           </div>
        </div>

        {/* Bedrooms & Bathrooms */}
        <div>
           <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 block">Configuration</label>
           <div className="grid grid-cols-2 gap-3">
             <div className="relative">
                 <select 
                    className="w-full px-3 py-2.5 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white text-sm appearance-none"
                    value={filters.bedrooms}
                    onChange={e => handleChange('bedrooms', e.target.value)}
                 >
                    <option value="">Beds (Any)</option>
                    <option value="1">1+ Bed</option>
                    <option value="2">2+ Beds</option>
                    <option value="3">3+ Beds</option>
                    <option value="4">4+ Beds</option>
                 </select>
                 <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
             </div>
             <div className="relative">
                 <select 
                    className="w-full px-3 py-2.5 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white text-sm appearance-none"
                    value={filters.bathrooms}
                    onChange={e => handleChange('bathrooms', e.target.value)}
                 >
                    <option value="">Baths (Any)</option>
                    <option value="1">1+ Bath</option>
                    <option value="2">2+ Baths</option>
                    <option value="3">3+ Baths</option>
                 </select>
                 <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
             </div>
           </div>
        </div>

        {/* Price Range */}
        <div>
           <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5 block">Price Range</label>
           <div className="flex items-center gap-2">
              <input 
                type="number" 
                placeholder="Min" 
                className="w-full px-3 py-2.5 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white text-sm"
                value={filters.minPrice}
                onChange={e => handleChange('minPrice', e.target.value)}
              />
              <span className="text-gray-400">-</span>
              <input 
                type="number" 
                placeholder="Max" 
                className="w-full px-3 py-2.5 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white text-sm"
                value={filters.maxPrice}
                onChange={e => handleChange('maxPrice', e.target.value)}
              />
           </div>
        </div>

        {/* Area Range */}
        <div>
           <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5 block">Area (sqft)</label>
           <div className="flex items-center gap-2">
              <input 
                type="number" 
                placeholder="Min" 
                className="w-full px-3 py-2.5 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white text-sm"
                value={filters.minArea}
                onChange={e => handleChange('minArea', e.target.value)}
              />
              <span className="text-gray-400">-</span>
              <input 
                type="number" 
                placeholder="Max" 
                className="w-full px-3 py-2.5 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white text-sm"
                value={filters.maxArea}
                onChange={e => handleChange('maxArea', e.target.value)}
              />
           </div>
        </div>

        <Button className="w-full mt-2" onClick={() => onFilter(filters)}>Apply Filters</Button>
      </div>
    </Card>
  );
};