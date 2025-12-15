
import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation, useNavigate, Link } from 'react-router-dom';
import Home from './pages/public/Home';
import Properties from './pages/public/Properties';
import PropertyDetail from './pages/public/PropertyDetail';
import BlogDetail from './pages/public/BlogDetail';
import { AdminDashboard } from './pages/admin/Dashboard';
import { AdminProperties } from './pages/admin/Properties';
import { AdminLeads } from './pages/admin/Leads';
import { AdminSettings } from './pages/admin/Settings';
import { cms } from './services/cms';
import { Layout } from './components/Layout';
import { SectionHeading, Button, Card, Input, SEOHead, Reveal } from './components/Common';
import { CustomCursor } from './components/CustomCursor';
import { Background3D } from './components/Background3D';
import { ShieldCheck, Calendar, FileText, AlertCircle } from 'lucide-react';

// --- Scroll To Top ---
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// --- Simple Public Pages ---

const About: React.FC = () => {
  const agents = cms.getAgents();
  return (
    <Layout>
      <SEOHead title="About Us" />
      <div className="py-24 bg-white/60 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <Reveal>
            <SectionHeading title="Our Legacy" subtitle="Building trust across generations since 1980" />
            <div className="max-w-4xl mx-auto text-center text-gray-600 mb-20 leading-loose text-lg">
               <p>Drashti Real Estate is a premier real estate consultancy firm based in Navi Mumbai. With over four decades of experience, we have facilitated thousands of successful transactions in residential and commercial sectors. Our mission is to provide transparent, efficient, and personalized real estate solutions that turn houses into homes and investments into wealth.</p>
            </div>
          </Reveal>
          
          <SectionHeading title="The Team" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
             {agents.map((agent, i) => (
               <Reveal key={agent.id} delay={i * 0.2}>
                 <Card className="text-center p-8 hover:-translate-y-2 transition-transform duration-300">
                    <img src={agent.image} alt={agent.name} className="w-40 h-40 rounded-full mx-auto mb-6 object-cover border-4 border-white shadow-lg" />
                    <h3 className="font-bold text-2xl mb-1 font-serif">{agent.name}</h3>
                    <p className="text-accent font-medium mb-4 uppercase tracking-wide text-xs">{agent.role}</p>
                    <p className="text-gray-500 text-sm leading-relaxed">{agent.bio}</p>
                 </Card>
               </Reveal>
             ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

const Contact: React.FC = () => (
  <Layout>
    <SEOHead title="Contact Us" />
    <div className="relative py-24 bg-gray-900 overflow-hidden">
       {/* Dark Background Pattern */}
       <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-700 via-gray-900 to-black"></div>
       
       <div className="container mx-auto px-4 relative z-10">
          <Reveal>
            <SectionHeading title="Get in Touch" subtitle="We're here to guide you home." light />
          </Reveal>
          <Reveal delay={0.2}>
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-0 rounded-2xl overflow-hidden shadow-2xl">
               <div className="bg-primary p-10 text-white flex flex-col justify-center relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
                  <h3 className="font-serif font-bold text-3xl mb-6 relative z-10">Contact Information</h3>
                  <p className="text-blue-100 mb-10 relative z-10">Whether you're looking to buy, sell, or rent, our team is ready to assist you with expert advice.</p>
                  
                  <div className="space-y-6 relative z-10">
                     <div>
                       <p className="text-xs font-bold uppercase text-blue-300 tracking-wider mb-1">Visit Us</p>
                       <p className="text-lg">205, Satra Plaza, Palm Beach Road, Vashi, Navi Mumbai</p>
                     </div>
                     <div>
                       <p className="text-xs font-bold uppercase text-blue-300 tracking-wider mb-1">Call Us</p>
                       <p className="text-lg">+91 22 2789 1234</p>
                     </div>
                     <div>
                       <p className="text-xs font-bold uppercase text-blue-300 tracking-wider mb-1">Email Us</p>
                       <p className="text-lg">info@drashtirealestate.com</p>
                     </div>
                  </div>
               </div>
               <div className="bg-white p-10">
                 <form className="space-y-6" onSubmit={e => e.preventDefault()}>
                    <div className="grid grid-cols-2 gap-4">
                      <Input placeholder="First Name" />
                      <Input placeholder="Last Name" />
                    </div>
                    <Input type="email" placeholder="Email Address" />
                    <Input placeholder="Subject" />
                    <textarea className="w-full border border-gray-200 rounded-lg px-4 py-3 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" rows={4} placeholder="How can we help you?"></textarea>
                    <Button className="w-full py-4 shadow-lg shadow-primary/20">Send Message</Button>
                 </form>
               </div>
            </div>
          </Reveal>
       </div>
    </div>
  </Layout>
);

const Services: React.FC = () => (
  <Layout>
    <SEOHead title="Services" />
    <div className="py-24 container mx-auto px-4 bg-white/60 backdrop-blur-sm min-h-screen">
       <SectionHeading title="Our Expertise" subtitle="Comprehensive real estate solutions tailored for you." />
       <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Buying Assistance', icon: <ShieldCheck size={32} /> },
            { title: 'Selling Assistance', icon: <FileText size={32} /> },
            { title: 'Rental Services', icon: <Calendar size={32} /> },
            { title: 'Legal Support', icon: <ShieldCheck size={32} /> },
            { title: 'Investment Consulting', icon: <FileText size={32} /> },
            { title: 'Property Management', icon: <Calendar size={32} /> }
          ].map((s, i) => (
             <Reveal key={i} delay={i * 0.1}>
                <Card className="p-8 hover:shadow-xl transition-all hover:-translate-y-1 group border border-gray-100">
                   <div className="w-16 h-16 bg-blue-50 text-primary rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      {s.icon}
                   </div>
                   <h3 className="font-bold text-xl mb-3 font-serif">{s.title}</h3>
                   <p className="text-gray-600 mb-6 text-sm leading-relaxed">Professional guidance and support for seamless transactions, ensuring peace of mind every step of the way.</p>
                   <Button variant="ghost" size="sm" className="pl-0 group-hover:text-primary">Learn More →</Button>
                </Card>
             </Reveal>
          ))}
       </div>
    </div>
  </Layout>
);

const Blog: React.FC = () => {
  const blogs = cms.getBlogs();
  return (
    <Layout>
      <SEOHead title="Blog" />
      <div className="py-24 bg-white/60 backdrop-blur-sm">
        <div className="container mx-auto px-4">
           <SectionHeading title="Real Estate Insights" subtitle="News, trends, and advice from the Navi Mumbai market." />
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
             {blogs.map((blog, i) => (
               <Reveal key={blog.id} delay={i * 0.1}>
                 <Card className="hover:shadow-lg transition-shadow h-full flex flex-col">
                   <div className="relative h-60">
                      <Link to={`/blog/${blog.slug}`}>
                        <img src={blog.image} alt={blog.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                      </Link>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
                      <div className="absolute bottom-4 left-4 text-white">
                         <div className="text-xs font-bold bg-accent px-2 py-1 rounded inline-block mb-2">{blog.tags[0]}</div>
                         <div className="text-xs opacity-80">{new Date(blog.date).toLocaleDateString()}</div>
                      </div>
                   </div>
                   <div className="p-8 flex flex-col flex-grow">
                     <Link to={`/blog/${blog.slug}`}>
                        <h3 className="font-bold text-2xl mb-3 font-serif leading-tight hover:text-primary cursor-pointer transition-colors">{blog.title}</h3>
                     </Link>
                     <p className="text-gray-600 text-sm mb-6 leading-relaxed flex-grow">{blog.excerpt}</p>
                     <Link to={`/blog/${blog.slug}`} className="mt-auto">
                        <Button variant="outline" size="sm" className="w-full">Read Article</Button>
                     </Link>
                   </div>
                 </Card>
               </Reveal>
             ))}
           </div>
        </div>
      </div>
    </Layout>
  );
}

// --- Admin Pages ---

const Login: React.FC = () => {
  const [pass, setPass] = React.useState('');
  const [error, setError] = React.useState('');
  const navigate = useNavigate();
  
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); // Reset error
    if(pass === 'admin') {
      localStorage.setItem('isAdmin', 'true');
      navigate('/admin');
    } else {
      setError('Incorrect password. Please try again.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 to-primary">
       <Card className="p-10 w-full max-w-md shadow-2xl" variant="glass">
         <div className="text-center mb-8">
            <h2 className="text-3xl font-bold font-serif text-primary">Admin Access</h2>
            <p className="text-gray-500 mt-2">Enter your credentials to continue</p>
         </div>
         <form onSubmit={handleLogin}>
           <div className="mb-6">
             <Input 
               type="password" 
               placeholder="Password (try 'admin')" 
               value={pass} 
               onChange={e => {
                   setPass(e.target.value);
                   setError('');
               }}
               className={error ? 'border-red-500 focus:ring-red-200' : ''}
             />
             {error && (
                 <div className="flex items-center gap-2 text-red-600 text-sm mt-2 animate-in fade-in slide-in-from-top-1">
                     <AlertCircle size={14} /> {error}
                 </div>
             )}
           </div>
           <Button type="submit" className="w-full py-3 text-lg shadow-lg">Login</Button>
         </form>
         <div className="mt-6 text-center">
            <Link to="/" className="text-sm text-gray-500 hover:text-primary">Back to Website</Link>
         </div>
       </Card>
    </div>
  );
};

const PrivateRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isAdmin = localStorage.getItem('isAdmin');
  return isAdmin ? <>{children}</> : <Navigate to="/login" />;
};

// --- Main App ---

const App: React.FC = () => {
  useEffect(() => {
    cms.init(); 
  }, []);

  return (
    <HashRouter>
      <CustomCursor />
      <Background3D />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/properties/:slug" element={<PropertyDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        
        {/* Admin Routes */}
        <Route path="/admin" element={<PrivateRoute><AdminDashboard /></PrivateRoute>} />
        <Route path="/admin/properties" element={<PrivateRoute><AdminProperties /></PrivateRoute>} />
        <Route path="/admin/leads" element={<PrivateRoute><AdminLeads /></PrivateRoute>} />
        <Route path="/admin/settings" element={<PrivateRoute><AdminSettings /></PrivateRoute>} />
        <Route path="/admin/*" element={<PrivateRoute><AdminDashboard /></PrivateRoute>} />
      </Routes>
    </HashRouter>
  );
};

export default App;
