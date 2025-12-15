import React, { useMemo, useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Layout } from '../../components/Layout';
import { PropertyCard, PropertyFilter, FilterState } from '../../components/PropertyComponents';
import { SEOHead, SectionHeading, Reveal } from '../../components/Common';
import { cms } from '../../services/cms';

const Properties: React.FC = () => {
  const allProperties = cms.getProperties();
  const [filters, setFilters] = useState<FilterState>({
    status: '',
    type: '',
    location: '',
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    bathrooms: '',
    minArea: '',
    maxArea: '',
  });
  
  // Parse URL search param
  const location = useLocation();
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const search = params.get('search');
    const type = params.get('type'); // Handle type from footer links
    
    if (search) {
      setFilters((prev) => ({ ...prev, location: search }));
    }
    if (type) {
      if(type.toLowerCase() === 'rent') {
          setFilters((prev) => ({ ...prev, status: 'For Rent' }));
      }
    }
  }, [location.search]);

  const filteredProperties = useMemo(() => {
    return allProperties.filter(p => {
      // 1. Status
      if (filters.status && p.status !== filters.status) return false;
      
      // 2. Type
      if (filters.type && p.type !== filters.type) return false;
      
      // 3. Location (Loose match against title, location, or city)
      if (filters.location) {
        const term = filters.location.toLowerCase();
        const combined = `${p.title} ${p.location} ${p.city}`.toLowerCase();
        if (!combined.includes(term)) return false;
      }

      // 4. Bedrooms (Minimum)
      if (filters.bedrooms && p.bedrooms < parseInt(filters.bedrooms)) return false;

      // 5. Bathrooms (Minimum)
      if (filters.bathrooms && p.bathrooms < parseInt(filters.bathrooms)) return false;

      // 6. Area (Range)
      if (filters.minArea && p.area < parseInt(filters.minArea)) return false;
      if (filters.maxArea && p.area > parseInt(filters.maxArea)) return false;

      // 7. Price (Range)
      if (filters.minPrice || filters.maxPrice) {
         if (filters.minPrice && p.price < parseFloat(filters.minPrice)) return false;
         if (filters.maxPrice && p.price > parseFloat(filters.maxPrice)) return false;
      }

      return true;
    });
  }, [allProperties, filters]);

  return (
    <Layout>
      <SEOHead title="Properties" description="Browse our extensive list of properties for sale and rent in Mumbai." />
      {/* Added top padding (pt-28) to prevent header overlap, bg is transparent/white-60 to show 3D background */}
      <div className="bg-white/60 backdrop-blur-sm min-h-screen pt-28 pb-20">
        <div className="container mx-auto px-4">
          <SectionHeading title="Property Collections" align="center" subtitle="Find your perfect space from our curated listings." />
          
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            {/* Sidebar Filters */}
            <div className="w-full lg:w-1/4 z-10">
               <PropertyFilter 
                  onFilter={(f) => setFilters(f)} 
                  initialLocation={filters.location}
               />
            </div>

            {/* Listings */}
            <div className="w-full lg:w-3/4">
              {filteredProperties.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
                  <div className="text-6xl mb-4">🏠</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">No properties found</h3>
                  <p className="text-gray-500">Try adjusting your search filters to find what you're looking for.</p>
                  <button 
                    onClick={() => setFilters({
                        status: '', type: '', location: '', minPrice: '', maxPrice: '',
                        bedrooms: '', bathrooms: '', minArea: '', maxArea: ''
                    })}
                    className="mt-6 px-6 py-2 bg-primary text-white rounded-lg hover:bg-blue-900 transition-colors"
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                <>
                  <p className="mb-4 text-gray-500 text-sm font-medium">Showing {filteredProperties.length} Properties</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {filteredProperties.map((p, i) => (
                      <Reveal key={p.id} delay={(i % 4) * 0.1}>
                        <PropertyCard property={p} />
                      </Reveal>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Properties;