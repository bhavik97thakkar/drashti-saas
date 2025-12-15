import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import * as THREE from 'three';
import gsap from 'gsap';
import { Layout } from '../../components/Layout';
import { PropertyCard } from '../../components/PropertyComponents';
import { SEOHead, SectionHeading, Button, Card, Reveal } from '../../components/Common';
import { cms } from '../../services/cms';
import { ArrowRight, CheckCircle, Search, Home as HomeIcon, TrendingUp, Users, MapPin, Building2, ChevronDown } from 'lucide-react';

// HeroBackground remains here for the specific dark hero section
const HeroBackground: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    // CRITICAL FIX: Ensure canvas is absolutely positioned to fill the container
    renderer.domElement.style.position = 'absolute';
    renderer.domElement.style.top = '0';
    renderer.domElement.style.left = '0';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.zIndex = '1'; // Ensure it sits above the gradient but below text

    // Clean up existing children to prevent duplicates in Strict Mode
    while (mountRef.current.firstChild) {
      mountRef.current.removeChild(mountRef.current.firstChild);
    }
    mountRef.current.appendChild(renderer.domElement);

    // Particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 1200; // Increased count for better visibility
    const posArray = new Float32Array(particlesCount * 3);

    for(let i = 0; i < particlesCount * 3; i++) {
        // Spread particles wider
        posArray[i] = (Math.random() - 0.5) * 35; 
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    // Enhanced Material for better visibility
    const material = new THREE.PointsMaterial({
        size: 0.08, // Increased size
        color: 0xffffff,
        transparent: true,
        opacity: 0.6, // Increased opacity
        blending: THREE.AdditiveBlending
    });

    const particlesMesh = new THREE.Points(particlesGeometry, material);
    scene.add(particlesMesh);

    camera.position.z = 6;

    // GSAP Entrance Animation
    particlesMesh.scale.set(0.1, 0.1, 0.1);
    particlesMesh.material.opacity = 0;
    
    gsap.to(particlesMesh.scale, {
      x: 1,
      y: 1,
      z: 1,
      duration: 3,
      ease: "power3.out"
    });
    
    gsap.to(particlesMesh.material, {
      opacity: 0.6,
      duration: 2,
      ease: "power2.inOut"
    });

    // Animation Loop
    let mouseX = 0;
    let mouseY = 0;
    let animationId: number;

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      
      // Increased rotation speed slightly for better feedback
      particlesMesh.rotation.y += 0.001;
      particlesMesh.rotation.x += 0.0005;
      
      // Mouse interaction
      particlesMesh.rotation.x += mouseY * 0.00005;
      particlesMesh.rotation.y += mouseX * 0.00005;

      renderer.render(scene, camera);
    };

    animate();

    // Handle Resize
    const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    };

    // Handle Mouse Move
    const handleMouseMove = (event: MouseEvent) => {
        mouseX = event.clientX - window.innerWidth / 2;
        mouseY = event.clientY - window.innerHeight / 2;
    }

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('mousemove', handleMouseMove);
        cancelAnimationFrame(animationId);
        
        // Safety check before removing
        if (mountRef.current && renderer.domElement && mountRef.current.contains(renderer.domElement)) {
            mountRef.current.removeChild(renderer.domElement);
        }
        
        // Dispose Three.js resources
        renderer.dispose();
        particlesGeometry.dispose();
        material.dispose();
    };
  }, []);

  // Removed 'z-0' and added explicit style to ensure gradient acts as backdrop
  return <div ref={mountRef} className="absolute inset-0 bg-gradient-to-br from-primary via-blue-900 to-black pointer-events-none" />;
};

const Home: React.FC = () => {
  const navigate = useNavigate();
  const properties = cms.getProperties().filter(p => p.featured).slice(0, 6);
  const blogs = cms.getBlogs().slice(0, 3);
  
  // Search State
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Handle Search Submit
  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!searchTerm.trim()) return;
    navigate(`/properties?search=${encodeURIComponent(searchTerm)}`);
    setShowSuggestions(false);
  };

  // Debounced Search Suggestions
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchTerm.length < 2) {
        setSuggestions([]);
        return;
      }

      const allProps = cms.getProperties();
      const lowerTerm = searchTerm.toLowerCase();
      const matches = new Set<string>();

      allProps.forEach(p => {
        // Prioritize Location matches
        if (p.location.toLowerCase().includes(lowerTerm)) matches.add(p.location);
        if (p.city.toLowerCase().includes(lowerTerm)) matches.add(p.city);
        // Then Titles
        if (p.title.toLowerCase().includes(lowerTerm)) matches.add(p.title);
      });

      setSuggestions(Array.from(matches).slice(0, 6)); // Top 6 suggestions
      setShowSuggestions(true);
    }, 300); // 300ms debounce

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Click Outside Handler
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <Layout>
      <SEOHead 
        title="Home" 
        description="Drashti Real Estate - Your trusted real estate partner in Navi Mumbai. Buy, Sell, and Rent premium properties." 
      />

      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-gray-900">
        <HeroBackground />
        
        <div className="relative z-10 text-center container mx-auto px-4 mt-16">
          <Reveal>
            <h1 className="text-4xl md:text-7xl font-serif font-bold mb-6 text-white drop-shadow-xl leading-tight">
              Reimagine <span className="text-accent italic">Living</span> in Navi Mumbai
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-xl md:text-2xl mb-10 font-light text-gray-200 max-w-2xl mx-auto drop-shadow-md">
              Buy • Sell • Rent — Curating premium lifestyles across Palm Beach, Kharghar & Vashi.
            </p>
          </Reveal>
          
          <Reveal delay={0.4}>
            <div className="glass-card p-3 rounded-2xl shadow-2xl max-w-4xl mx-auto transform hover:scale-[1.01] transition-transform duration-300 relative" ref={searchContainerRef}>
               <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-2 relative z-20">
                 <div className="flex-grow relative">
                   <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
                   <input 
                     type="text" 
                     placeholder="Search location, project, or landmark..." 
                     className="w-full h-full pl-12 pr-4 py-4 rounded-xl border-none bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all outline-none text-gray-800"
                     value={searchTerm}
                     onChange={(e) => setSearchTerm(e.target.value)}
                     onFocus={() => { if(suggestions.length > 0) setShowSuggestions(true); }}
                     autoComplete="off"
                   />
                   
                   {/* Search Suggestions Dropdown */}
                   {showSuggestions && suggestions.length > 0 && (
                     <div className="absolute top-full left-0 w-full mt-2 bg-white rounded-xl shadow-xl overflow-hidden z-50 border border-gray-100 animate-in fade-in slide-in-from-top-2 duration-200 text-left">
                       {suggestions.map((suggestion, index) => (
                         <div 
                           key={index}
                           onClick={() => {
                             setSearchTerm(suggestion);
                             setShowSuggestions(false);
                             navigate(`/properties?search=${encodeURIComponent(suggestion)}`);
                           }}
                           className="px-5 py-3 hover:bg-gray-50 cursor-pointer text-gray-700 flex items-center gap-3 transition-colors border-b border-gray-50 last:border-0"
                         >
                            <MapPin size={16} className="text-accent" />
                            <span className="font-medium">{suggestion}</span>
                         </div>
                       ))}
                     </div>
                   )}
                 </div>
                 <div className="flex gap-2">
                   <div className="relative">
                       <select className="appearance-none h-full px-6 py-4 pr-10 rounded-xl border-none bg-gray-50 focus:bg-white outline-none text-gray-700 font-medium cursor-pointer hover:bg-gray-100 transition-colors">
                          <option>Buy</option>
                          <option>Rent</option>
                          <option>Commercial</option>
                       </select>
                       <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                   </div>
                   <Button type="submit" size="lg" className="w-full md:w-auto rounded-xl">
                      Search
                   </Button>
                 </div>
               </form>
            </div>
          </Reveal>

          <Reveal delay={0.6}>
             <div className="flex justify-center gap-12 mt-12 text-white/80">
                <div className="text-center">
                   <div className="text-3xl font-bold text-white">40+</div>
                   <div className="text-sm uppercase tracking-wider">Years</div>
                </div>
                <div className="text-center">
                   <div className="text-3xl font-bold text-white">2k+</div>
                   <div className="text-sm uppercase tracking-wider">Happy Families</div>
                </div>
                <div className="text-center">
                   <div className="text-3xl font-bold text-white">500+</div>
                   <div className="text-sm uppercase tracking-wider">Premium Listings</div>
                </div>
             </div>
          </Reveal>
        </div>
      </section>

      {/* Featured Properties - Transparent Background */}
      <section className="py-24 relative bg-white/40 backdrop-blur-sm">
        {/* Decorative blob */}
        <div className="absolute top-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />

        <div className="container mx-auto px-4">
          <SectionHeading 
            title="Featured Collections" 
            subtitle="Explore our handpicked selection of premium properties across Navi Mumbai."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.1}>
                <PropertyCard property={p} />
              </Reveal>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/properties">
              <Button variant="outline" size="lg" className="rounded-full px-10">View All Collections</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white/70 relative overflow-hidden backdrop-blur-md">
        <div className="absolute left-0 bottom-0 w-full h-1/2 bg-slate-50/50 skew-y-3 transform origin-bottom-left -z-10" />
        
        <div className="container mx-auto px-4">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
             <Reveal>
               <div className="relative">
                  <div className="absolute -top-4 -left-4 w-24 h-24 bg-accent/20 rounded-full blur-xl" />
                  <img 
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80" 
                    alt="Modern Office" 
                    className="rounded-2xl shadow-2xl relative z-10"
                    onError={(e) => {
                         (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1577412647305-991150c7d163?auto=format&fit=crop&w=800&q=80';
                    }}
                  />
                  <div className="absolute -bottom-6 -right-6 glass-card p-6 rounded-xl z-20 max-w-xs animate-float">
                     <div className="flex items-center gap-4">
                        <div className="bg-green-100 p-3 rounded-full text-green-600">
                          <CheckCircle size={24} />
                        </div>
                        <div>
                          <p className="font-bold text-gray-800">RERA Registered</p>
                          <p className="text-xs text-gray-500">100% Compliant Listings</p>
                        </div>
                     </div>
                  </div>
               </div>
             </Reveal>
             
             <Reveal delay={0.2}>
               <div>
                 <h2 className="text-4xl font-serif font-bold text-gray-900 mb-6">Why Choose <span className="text-primary">Drashti?</span></h2>
                 <p className="text-gray-600 mb-8 leading-relaxed">
                   We believe in building relationships, not just transactions. Our legacy in Navi Mumbai's real estate market is built on trust, transparency, and an unyielding commitment to our clients.
                 </p>
                 
                 <div className="space-y-6">
                   <div className="flex gap-4 p-4 rounded-xl hover:bg-slate-50/50 transition-colors cursor-default">
                     <div className="bg-blue-100 p-3 rounded-lg text-primary h-fit">
                       <TrendingUp size={24} />
                     </div>
                     <div>
                       <h3 className="font-bold text-lg text-gray-800">Market Intelligence</h3>
                       <p className="text-gray-500 text-sm">Data-driven insights to help you make informed investment decisions.</p>
                     </div>
                   </div>
                   
                   <div className="flex gap-4 p-4 rounded-xl hover:bg-slate-50/50 transition-colors cursor-default">
                     <div className="bg-amber-100 p-3 rounded-lg text-accent h-fit">
                       <Users size={24} />
                     </div>
                     <div>
                       <h3 className="font-bold text-lg text-gray-800">Personalized Service</h3>
                       <p className="text-gray-500 text-sm">Dedicated relationship managers who understand your unique requirements.</p>
                     </div>
                   </div>

                   <div className="flex gap-4 p-4 rounded-xl hover:bg-slate-50/50 transition-colors cursor-default">
                     <div className="bg-indigo-100 p-3 rounded-lg text-indigo-600 h-fit">
                       <HomeIcon size={24} />
                     </div>
                     <div>
                       <h3 className="font-bold text-lg text-gray-800">End-to-End Support</h3>
                       <p className="text-gray-500 text-sm">From property selection to legal due diligence and final possession.</p>
                     </div>
                   </div>
                 </div>
                 
                 <div className="mt-10">
                   <Link to="/about">
                     <Button className="rounded-full">Discover Our Story</Button>
                   </Link>
                 </div>
               </div>
             </Reveal>
           </div>
        </div>
      </section>

      {/* Top Builders Showcase */}
      <section className="py-24 bg-white/40 border-t border-gray-100 backdrop-blur-sm">
        <div className="container mx-auto px-4">
           <div className="text-center mb-16">
              <p className="text-accent font-bold tracking-widest uppercase text-xs mb-3">Trusted Partnerships</p>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900">Premier Developers</h2>
              <p className="text-gray-500 mt-4 max-w-2xl mx-auto">We collaborate with the nation's most reputed real estate developers to bring you world-class properties.</p>
           </div>
           
           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8">
              {[
                  { name: 'Adani Realty', logo: 'https://placehold.co/500x500?text=Adani+Realty' },
                  { name: 'Godrej Properties', logo: 'https://placehold.co/500x500?text=Godrej+Properties' },
                  { name: 'Ajmera Realty', logo: 'https://placehold.co/500x500?text=Ajmera+Realty' },
                  { name: 'Raymond Realty', logo: 'https://placehold.co/500x500?text=Raymond+Realty' },
                  { name: 'L&T Realty', logo: 'https://placehold.co/500x500?text=L%26T+Realty' },
                  { name: 'Lodha Group', logo: 'https://placehold.co/500x500?text=Lodha+Group' }
              ].map((builder, i) => (
                 <Reveal key={i} delay={i * 0.1}>
                    <div className="group h-56 flex flex-col items-center justify-center p-6 rounded-2xl bg-white border border-gray-100 hover:border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-default relative overflow-hidden">
                       {/* Background Gradient on Hover */}
                       <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                       
                       {/* Logo */}
                       <div className="relative z-10 w-full h-full flex items-center justify-center">
                         <img 
                           src={builder.logo} 
                           alt={`${builder.name} Logo`} 
                           className="max-h-32 w-auto object-contain filter grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:scale-110"
                           onError={(e) => {
                             // Fallback if logo fails
                             (e.target as HTMLImageElement).style.display = 'none';
                             (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                           }}
                         />
                         {/* Fallback Text */}
                         <div className="hidden flex flex-col items-center justify-center text-center">
                            <Building2 className="mb-2 text-gray-400 group-hover:text-primary transition-colors" size={24} />
                            <span className="font-serif font-bold text-gray-700 text-sm group-hover:text-gray-900 leading-tight">{builder.name}</span>
                         </div>
                       </div>
                    </div>
                 </Reveal>
              ))}
           </div>
        </div>
      </section>

      {/* Latest Insights */}
      <section className="py-24 bg-slate-50/60 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <SectionHeading title="Market Insights" subtitle="Stay ahead of the curve with expert analysis and trends." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogs.map((blog, i) => (
              <Reveal key={blog.id} delay={i * 0.1}>
                <Card className="h-full flex flex-col group hover:-translate-y-2 transition-transform duration-300 cursor-pointer">
                  <div className="relative h-52 overflow-hidden bg-gray-100">
                    <img 
                      src={blog.image} 
                      alt={blog.title} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                      onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80';
                      }}
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 text-xs font-bold uppercase tracking-wider rounded text-primary shadow-sm">
                      {blog.tags[0]}
                    </div>
                  </div>
                  <div className="p-8 flex flex-col flex-grow">
                    <Link to={`/blog/${blog.slug}`}>
                        <h3 className="text-xl font-bold mb-3 line-clamp-2 group-hover:text-primary transition-colors font-serif">{blog.title}</h3>
                    </Link>
                    <p className="text-gray-600 text-sm mb-6 line-clamp-3 leading-relaxed flex-grow">{blog.excerpt}</p>
                    <Link to={`/blog/${blog.slug}`} className="text-accent font-bold hover:text-amber-700 inline-flex items-center text-sm uppercase tracking-wide">
                      Read Article <ArrowRight size={16} className="ml-2 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary relative overflow-hidden text-center">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="container mx-auto px-4 relative z-10">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-white">Ready to Move In?</h2>
            <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
              Let's find the perfect property that aligns with your lifestyle and goals.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/contact">
                <Button variant="secondary" size="lg" className="rounded-full shadow-xl shadow-accent/20">Book Consultation</Button>
              </Link>
              <a href="https://wa.me/919820012345" target="_blank" rel="noreferrer">
                <button className="px-8 py-4 border border-white/30 bg-white/10 backdrop-blur text-white rounded-full font-bold hover:bg-white hover:text-primary transition-all duration-300">
                  Chat on WhatsApp
                </button>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
};

export default Home;