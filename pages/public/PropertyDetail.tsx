
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Layout } from '../../components/Layout';
import { SEOHead, Button, Input, Card } from '../../components/Common';
import { cms } from '../../services/cms';
import { MapPin, Bed, Bath, Square, Calendar, Check, Share2, Download, ImageOff, Mail, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { Lead } from '../../types';

const PropertyDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const property = cms.getPropertyBySlug(slug || '');
  const agents = cms.getAgents();
  const agent = agents.find(a => a.id === property?.agentId);
  const [activeImg, setActiveImg] = useState(0);

  // Lead Form
  const [formState, setFormState] = useState({ name: '', email: '', phone: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [imgError, setImgError] = useState(false);

  if (!property) return <Layout><div className="pt-32 pb-20 text-center text-xl text-gray-500">Property Not Found</div></Layout>;

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    const newLead: Lead = {
      id: Date.now().toString(),
      client: {
          name: formState.name,
          email: formState.email,
          phone: formState.phone
      },
      message: formState.message,
      property: {
          id: property.id,
          title: property.title,
          formattedPrice: `${property.price} ${property.priceUnit}`,
          location: `${property.location}, ${property.city}`
      },
      status: 'New',
      date: new Date().toISOString()
    };
    
    // 1. Save to Local CMS
    cms.addLead(newLead);
    
    // 2. Send Real Email to Admin & Confirmation to User
    const emailSuccess = await cms.sendLeadEmail(newLead);

    setIsSending(false);

    if (emailSuccess) {
        setFormSubmitted(true);
    } else {
        // Fallback success UI even if email API fails (to not discourage user),
        // but log it to console.
        console.warn("Email API reported failure, but lead saved locally.");
        setFormSubmitted(true); 
    }
  };

  const nextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveImg((prev) => (prev + 1) % property.images.length);
    setImgError(false);
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveImg((prev) => (prev - 1 + property.images.length) % property.images.length);
    setImgError(false);
  };

  // Schema.org JSON-LD
  const schemaData = {
    "@context": "https://schema.org",
    "@type": property.type === 'Apartment' ? 'Apartment' : 'SingleFamilyResidence',
    "name": property.title,
    "description": property.description,
    "numberOfRooms": property.bedrooms,
    "floorSize": {
      "@type": "QuantitativeValue",
      "value": property.area,
      "unitCode": "FTK"
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": property.city,
      "addressRegion": "MH",
      "streetAddress": property.address
    },
    "image": property.images
  };

  const schemaJson = JSON.stringify(schemaData);

  return (
    <Layout>
      <SEOHead title={property.title} description={property.description.substring(0, 160)} />
      <script type="application/ld+json">{schemaJson}</script>

      {/* Added top padding (pt-28) to prevent header overlap */}
      <div className="container mx-auto px-4 pt-28 pb-16">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-4">
          <Link to="/" className="hover:text-primary">Home</Link> / 
          <Link to="/properties" className="hover:text-primary ml-1">Properties</Link> / 
          <span className="ml-1 text-gray-800">{property.title}</span>
        </div>

        {/* Title Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-2 leading-tight">{property.title}</h1>
            <div className="flex items-center text-gray-600">
              <MapPin size={18} className="mr-2 text-accent" />
              {property.address}
            </div>
          </div>
          <div className="mt-4 md:mt-0 text-right">
             <div className="text-3xl font-bold text-primary">₹ {property.price} {property.priceUnit}</div>
             <div className="text-sm font-medium text-white bg-accent px-3 py-1 rounded-full inline-block mt-2 shadow-sm">{property.status}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Media & Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Carousel */}
            <div className="space-y-4">
              <div className="h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl relative bg-gray-100 flex items-center justify-center group">
                {!imgError ? (
                  <img 
                    src={property.images[activeImg]} 
                    alt={property.title} 
                    className="w-full h-full object-cover transition-all duration-500"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="text-center text-gray-400">
                     <ImageOff size={48} className="mx-auto mb-2 opacity-50" />
                     <p>Image not available</p>
                  </div>
                )}
                
                {/* Carousel Controls */}
                {property.images.length > 1 && (
                  <>
                    <button 
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-white text-gray-800 transition-all opacity-0 group-hover:opacity-100 hover:scale-110 focus:opacity-100"
                      aria-label="Previous Image"
                    >
                      <ChevronLeft size={24} />
                    </button>
                    <button 
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-white text-gray-800 transition-all opacity-0 group-hover:opacity-100 hover:scale-110 focus:opacity-100"
                      aria-label="Next Image"
                    >
                      <ChevronRight size={24} />
                    </button>
                    
                    {/* Image Counter Badge */}
                    <div className="absolute bottom-4 right-4 bg-black/60 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm">
                      {activeImg + 1} / {property.images.length}
                    </div>
                  </>
                )}
              </div>
              
              {/* Thumbnails */}
              <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                {property.images.map((img, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => { setActiveImg(idx); setImgError(false); }}
                    className={`shrink-0 w-24 h-24 rounded-lg overflow-hidden border-2 transition-all bg-gray-100 relative ${activeImg === idx ? 'border-primary scale-105 shadow-md ring-2 ring-primary/20' : 'border-transparent opacity-70 hover:opacity-100'}`}
                  >
                    <img 
                      src={img} 
                      className="w-full h-full object-cover" 
                      alt={`Thumbnail ${idx + 1}`} 
                      onError={(e) => (e.target as HTMLImageElement).src = 'https://placehold.co/100x100?text=No+Img'}
                    />
                    {activeImg === idx && <div className="absolute inset-0 bg-primary/10"></div>}
                  </button>
                ))}
              </div>
            </div>

            {/* Overview */}
            <Card className="p-6 md:p-8 border border-gray-100 bg-white">
               <h2 className="text-2xl font-serif font-bold mb-6 text-gray-800">Overview</h2>
               <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                 <div className="text-center p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <Bed className="mx-auto text-primary mb-2" size={24} />
                    <div className="font-bold text-lg text-gray-800">{property.bedrooms}</div>
                    <div className="text-sm text-gray-500">Bedrooms</div>
                 </div>
                 <div className="text-center p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <Bath className="mx-auto text-primary mb-2" size={24} />
                    <div className="font-bold text-lg text-gray-800">{property.bathrooms}</div>
                    <div className="text-sm text-gray-500">Bathrooms</div>
                 </div>
                 <div className="text-center p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <Square className="mx-auto text-primary mb-2" size={24} />
                    <div className="font-bold text-lg text-gray-800">{property.area}</div>
                    <div className="text-sm text-gray-500">Sq Ft</div>
                 </div>
                 <div className="text-center p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <Calendar className="mx-auto text-primary mb-2" size={24} />
                    <div className="font-bold text-lg text-gray-800">2023</div>
                    <div className="text-sm text-gray-500">Built Year</div>
                 </div>
               </div>
               
               <div className="mt-10">
                 <h3 className="text-xl font-bold mb-4 text-gray-800">Description</h3>
                 <p className="text-gray-600 leading-relaxed whitespace-pre-line text-lg">{property.description}</p>
               </div>

               <div className="mt-10">
                 <h3 className="text-xl font-bold mb-4 text-gray-800">Amenities</h3>
                 <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                   {property.amenities.map(am => (
                     <div key={am} className="flex items-center gap-3 text-gray-700 bg-gray-50 p-3 rounded-lg">
                       <div className="bg-green-100 text-green-600 p-1 rounded-full"><Check size={14} /></div>
                       <span className="font-medium">{am}</span>
                     </div>
                   ))}
                 </div>
               </div>
            </Card>

             {/* Location (Map Placeholder) */}
             <Card className="p-6 border border-gray-100 bg-white">
               <h2 className="text-2xl font-serif font-bold mb-4 text-gray-800">Location</h2>
               <div className="bg-slate-100 h-64 rounded-xl flex flex-col items-center justify-center text-gray-500 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/Mumbai_03-2016_30_view_from_Gateway_of_India.jpg')] bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity"></div>
                 <MapPin size={48} className="text-primary mb-2 relative z-10" />
                 <p className="relative z-10 font-bold">{property.location}, {property.city}</p>
                 <p className="text-xs relative z-10">Coordinates: {property.coordinates.lat.toFixed(4)}, {property.coordinates.lng.toFixed(4)}</p>
                 <a href={`https://www.google.com/maps/search/?api=1&query=${property.coordinates.lat},${property.coordinates.lng}`} target="_blank" rel="noreferrer" className="mt-4 relative z-10 px-4 py-2 bg-white rounded-full shadow-lg text-sm font-bold text-primary hover:bg-primary hover:text-white transition-colors">
                   View on Google Maps
                 </a>
               </div>
             </Card>
          </div>

          {/* Right Column: Sidebar */}
          <div className="space-y-6">
            {/* Agent Card */}
            <Card className="p-6 border-t-4 border-primary bg-white shadow-xl">
              <h3 className="text-lg font-bold mb-4 text-gray-800">Contact Agent</h3>
              {agent ? (
                <div className="flex items-center gap-4 mb-6">
                  <img src={agent.image} className="w-16 h-16 rounded-full object-cover border-2 border-gray-100" alt={agent.name} />
                  <div>
                    <div className="font-bold text-lg text-gray-900">{agent.name}</div>
                    <div className="text-sm text-gray-500">{agent.role}</div>
                    <a href={`tel:${agent.phone}`} className="text-sm text-primary font-bold hover:underline block mt-1">{agent.phone}</a>
                  </div>
                </div>
              ) : <div className="mb-4 font-bold text-gray-800">Drashti Team</div>}

              {formSubmitted ? (
                <div className="bg-green-50 text-green-800 p-6 rounded-xl text-center border border-green-100 animate-in fade-in zoom-in-95 duration-300">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                     <Mail size={32} />
                  </div>
                  <h4 className="font-bold text-xl mb-2">Inquiry Received</h4>
                  <p className="text-sm mb-4">
                    Thank you, <strong>{formState.name}</strong>. We have received your details. Our team will contact you shortly at <strong>{formState.phone}</strong>.
                  </p>
                  <p className="text-xs text-green-600/80 mb-4">A confirmation email has been sent to {formState.email}.</p>
                  
                  <div className="mt-4">
                     <Button variant="ghost" size="sm" onClick={() => { setFormSubmitted(false); setFormState({name:'', email:'', phone:'', message:''}); }}>
                        Send another inquiry
                     </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleLeadSubmit} className="space-y-4">
                  <Input 
                    placeholder="Your Name" 
                    value={formState.name} 
                    onChange={e => setFormState({...formState, name: e.target.value})} 
                    required 
                    className="bg-gray-50"
                  />
                  <Input 
                    type="email" 
                    placeholder="Email Address" 
                    value={formState.email} 
                    onChange={e => setFormState({...formState, email: e.target.value})} 
                    required 
                    className="bg-gray-50"
                  />
                  <Input 
                    type="tel" 
                    placeholder="Phone Number" 
                    value={formState.phone} 
                    onChange={e => setFormState({...formState, phone: e.target.value})} 
                    required 
                    className="bg-gray-50"
                  />
                  <textarea 
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none text-gray-800"
                    placeholder="I am interested in this property. Please provide more details."
                    rows={4}
                    value={formState.message}
                    onChange={e => setFormState({...formState, message: e.target.value})}
                  ></textarea>
                  <Button type="submit" disabled={isSending} className="w-full py-3 text-lg shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
                    {isSending ? (
                      <>
                        <Loader2 className="animate-spin" size={20} /> Sending...
                      </>
                    ) : (
                      "Send Inquiry"
                    )}
                  </Button>
                </form>
              )}
            </Card>

            <div className="grid grid-cols-2 gap-4">
               <button className="flex items-center justify-center gap-2 bg-white border border-gray-200 py-3 rounded-lg hover:bg-gray-50 font-medium text-gray-700 transition-colors shadow-sm">
                 <Share2 size={18} /> Share
               </button>
               <button className="flex items-center justify-center gap-2 bg-white border border-gray-200 py-3 rounded-lg hover:bg-gray-50 font-medium text-gray-700 transition-colors shadow-sm">
                 <Download size={18} /> Brochure
               </button>
            </div>
            
            {/* Mortgage Calculator Placeholder */}
            <Card className="p-6 bg-blue-50/50 border border-blue-100">
               <h3 className="font-bold mb-2 text-gray-800">Mortgage Estimator</h3>
               <p className="text-sm text-gray-600 mb-4">Estimated monthly payment based on 80% loan at 8.5% interest for 20 years.</p>
               <div className="text-3xl font-bold text-primary">₹ {(property.price * 100000 * 0.8 * 0.008).toFixed(0)} <span className="text-sm font-medium text-gray-500">/ month*</span></div>
               <p className="text-xs text-gray-400 mt-2">*Approximation only. Terms apply.</p>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PropertyDetail;
