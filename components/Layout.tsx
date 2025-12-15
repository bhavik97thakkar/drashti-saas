import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, Instagram, Facebook, MapPin, Lock } from 'lucide-react';
import { cms } from '../services/cms';

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const config = cms.getConfig();

  const navs = [
    { name: 'Home', path: '/' },
    { name: 'Properties', path: '/properties' },
    { name: 'Services', path: '/services' },
    { name: 'Blog', path: '/blog' },
    { name: 'About', path: '/about' },
  ];

  const isActive = (path: string) => location.pathname === path;
  const isHome = location.pathname === '/';
  
  // Force "scrolled" style (solid background, dark text) if not on home page
  const useSolidHeader = scrolled || !isHome;

  // Handle scroll effect for glass header
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    // Initial check
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${
        useSolidHeader ? 'glass shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="text-2xl md:text-3xl font-serif font-bold text-primary flex items-center gap-2 relative z-[101]">
             <div className="w-10 h-10 bg-gradient-to-br from-primary to-blue-600 text-white flex items-center justify-center rounded-lg shadow-lg">
               D
             </div>
             <span className={useSolidHeader ? 'text-primary' : 'text-primary md:text-white'}>Drashti</span>
          </Link>

          {/* Desktop Nav */}
          <nav className={`hidden md:flex items-center gap-8 px-6 py-2 rounded-full transition-colors ${useSolidHeader ? 'bg-white/10' : 'bg-white/10 backdrop-blur-sm border border-white/20'}`}>
            {navs.map((nav) => (
              <Link 
                key={nav.path} 
                to={nav.path} 
                className={`font-medium text-sm tracking-wide transition-colors ${
                  isActive(nav.path) 
                    ? 'text-accent' 
                    : useSolidHeader ? 'text-gray-700 hover:text-primary' : 'text-gray-200 hover:text-white'
                }`}
              >
                {nav.name}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link to="/contact" className="bg-accent hover:bg-amber-600 text-white px-6 py-2.5 rounded-full shadow-lg hover:shadow-accent/50 transition-all transform hover:-translate-y-0.5 font-medium text-sm">
              Contact Us
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button 
            className={`md:hidden z-[101] ${useSolidHeader ? 'text-gray-800' : 'text-white'}`} 
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} className="text-gray-800" /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-white z-[90] transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'} md:hidden`}>
          <div className="flex flex-col h-full justify-center p-8 gap-6">
            {navs.map((nav) => (
              <Link 
                key={nav.path} 
                to={nav.path} 
                className="text-2xl font-serif font-bold text-gray-800"
                onClick={() => setIsOpen(false)}
              >
                {nav.name}
              </Link>
            ))}
            <Link 
               to="/contact" 
               className="mt-4 bg-primary text-white text-center py-3 rounded-lg font-bold"
               onClick={() => setIsOpen(false)}
            >
              Book Consultation
            </Link>
          </div>
      </div>
    </header>
  );
};

export const Footer: React.FC = () => {
  const config = cms.getConfig();
  
  return (
    <footer className="bg-gray-900 text-gray-300 pt-20 pb-10 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-accent to-primary"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
               <div className="w-8 h-8 bg-accent rounded text-white flex items-center justify-center font-serif font-bold">D</div>
               <h3 className="text-2xl font-serif font-bold text-white">Drashti Real Estate</h3>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Your trusted partner in Navi Mumbai's real estate market. We specialize in luxury homes, commercial spaces, and seamless transactions.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.instagram.com/drashti_realestate_kamothe?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-accent transition-all hover:-translate-y-1 text-white"
              >
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-accent transition-all hover:-translate-y-1 text-white">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest border-b border-gray-800 pb-2 inline-block">Explore</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/properties" className="hover:text-accent transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-gray-500 rounded-full"></span>Sale Properties</Link></li>
              <li><Link to="/properties?type=rent" className="hover:text-accent transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-gray-500 rounded-full"></span>Rent Properties</Link></li>
              <li><Link to="/services" className="hover:text-accent transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-gray-500 rounded-full"></span>Services</Link></li>
              <li><Link to="/blog" className="hover:text-accent transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-gray-500 rounded-full"></span>Market Insights</Link></li>
              <li><Link to="/contact" className="hover:text-accent transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-gray-500 rounded-full"></span>Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest border-b border-gray-800 pb-2 inline-block">Visit Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-4">
                <div className="p-2 bg-gray-800 rounded text-accent shrink-0"><MapPin size={16} /></div>
                <span className="leading-relaxed">{config.address}</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="p-2 bg-gray-800 rounded text-accent shrink-0"><Phone size={16} /></div>
                <a href={`tel:${config.phone}`} className="hover:text-white transition-colors">{config.phone}</a>
              </li>
              <li className="flex items-center gap-4">
                 <div className="p-2 bg-gray-800 rounded text-accent shrink-0"><Mail size={16} /></div>
                <a href={`mailto:${config.email}`} className="hover:text-white transition-colors">{config.email}</a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest border-b border-gray-800 pb-2 inline-block">Newsletter</h4>
            <p className="text-sm text-gray-400 mb-4">Subscribe to get the latest property news and market updates.</p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Your Email Address" className="bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-700 focus:border-accent focus:outline-none text-sm" />
              <button className="bg-accent text-white px-4 py-3 rounded-lg font-bold hover:bg-amber-600 transition-colors text-sm">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
           <p>&copy; {new Date().getFullYear()} Drashti Real Estate. All rights reserved.</p>
           <div className="flex items-center gap-6">
             <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
             <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
             <Link to="/login" className="hover:text-white transition-colors flex items-center gap-1"><Lock size={12} /> Admin</Link>
           </div>
        </div>
      </div>
    </footer>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen font-sans text-gray-900 bg-white">
      <Header />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};