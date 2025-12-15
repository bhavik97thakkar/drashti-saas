import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { X } from 'lucide-react';

// --- GSAP Reveal Wrapper ---
export const Reveal: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({ children, delay = 0, className = "" }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Use IntersectionObserver instead of ScrollTrigger to avoid potential circular JSON errors
    // if GSAP tries to animate the 'scrollTrigger' property when the plugin isn't registered.
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          gsap.fromTo(el, 
            { opacity: 0, y: 50 },
            { 
              opacity: 1, 
              y: 0, 
              duration: 0.8, 
              delay: delay, 
              ease: "power3.out"
            }
          );
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.15 });

    observer.observe(el);

    return () => observer.disconnect();
  }, [delay]);

  // Initial opacity 0 prevents FOUC
  return <div ref={ref} className={`opacity-0 ${className}`}>{children}</div>;
};

// --- Button ---
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'glass' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, variant = 'primary', size = 'md', className = '', ...props 
}) => {
  const base = "inline-flex items-center justify-center rounded-lg transition-all duration-300 font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 tracking-wide";
  
  const variants = {
    primary: "bg-primary text-white hover:bg-blue-900 shadow-lg hover:shadow-primary/30",
    secondary: "bg-accent text-white hover:bg-amber-700 shadow-lg hover:shadow-accent/30",
    outline: "border-2 border-primary text-primary hover:bg-primary hover:text-white",
    ghost: "text-gray-600 hover:text-primary hover:bg-gray-100",
    glass: "glass text-primary hover:bg-white/80 border border-white/40 shadow-sm",
    danger: "bg-red-50 text-red-600 hover:bg-red-600 hover:text-white border border-red-100"
  };
  
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button 
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};

// --- Input ---
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, className = '', ...props }) => (
  <div className="w-full">
    {label && <label className="block text-sm font-bold text-gray-700 mb-2">{label}</label>}
    <input 
      className={`w-full px-4 py-3 rounded-lg border border-gray-200 bg-white/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-900 placeholder-gray-500 ${error ? 'border-red-500' : ''} ${className}`} 
      {...props} 
    />
    {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
  </div>
);

// --- Card ---
interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'glass';
}

export const Card: React.FC<CardProps> = ({ children, className = '', variant = 'glass' }) => (
  <div className={`rounded-xl overflow-hidden transition-all duration-300 ${variant === 'glass' ? 'glass-card' : 'bg-white shadow-md'} ${className}`}>
    {children}
  </div>
);

// --- Modal ---
export const Modal: React.FC<{ isOpen: boolean; onClose: () => void; title: string; children: React.ReactNode }> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl relative z-10 animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[90vh] border border-white/20">
        <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-gray-50/50 rounded-t-2xl">
           <h3 className="text-xl font-serif font-bold text-gray-900">{title}</h3>
           <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors text-gray-500"><X size={20} /></button>
        </div>
        <div className="p-6 overflow-y-auto custom-scrollbar">
           {children}
        </div>
      </div>
    </div>
  );
};

// --- Section Heading ---
export const SectionHeading: React.FC<{ title: string; subtitle?: string; align?: 'left' | 'center'; light?: boolean }> = ({ 
  title, subtitle, align = 'center', light = false 
}) => (
  <div className={`mb-12 ${align === 'center' ? 'text-center' : 'text-left'}`}>
    <h2 className={`text-4xl md:text-5xl font-serif font-bold mb-4 ${light ? 'text-white' : 'text-gray-900'}`}>{title}</h2>
    {subtitle && <div className={`h-1 w-24 mx-auto mb-6 rounded-full ${light ? 'bg-white/50' : 'bg-accent'}`}></div>}
    {subtitle && <p className={`max-w-2xl mx-auto text-lg ${light ? 'text-gray-200' : 'text-gray-600'}`}>{subtitle}</p>}
  </div>
);

// --- SEO Head (Simulated) ---
export const SEOHead: React.FC<{ title: string; description?: string }> = ({ title, description }) => {
  React.useEffect(() => {
    document.title = `${title} | Drashti Real Estate`;
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [title, description]);
  return null;
};