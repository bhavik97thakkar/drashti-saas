import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Home, FileText, Settings, LogOut, Users, Globe } from 'lucide-react';

export const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    navigate('/login');
  };

  const menu = [
    { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={20} /> },
    { name: 'Properties', path: '/admin/properties', icon: <Home size={20} /> },
    { name: 'Leads', path: '/admin/leads', icon: <Users size={20} /> },
    { name: 'Settings', path: '/admin/settings', icon: <Settings size={20} /> },
  ];

  return (
    <div className="flex h-screen font-sans bg-gradient-to-br from-slate-100 via-gray-200 to-slate-200 relative overflow-hidden text-gray-800">
      {/* Ambient Light / Blobs for Glassmorphism Context */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] opacity-60" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/20 rounded-full blur-[120px] opacity-60" />
      </div>

      {/* Sidebar - Enhanced Glass Dark Variant */}
      <aside className="w-64 bg-slate-900/90 backdrop-blur-2xl text-white flex flex-col border-r border-white/20 relative z-[100] shadow-[4px_0_24px_rgba(0,0,0,0.25)]">
        <div className="p-6 border-b border-white/10">
           <h2 className="text-xl font-bold font-serif tracking-wide text-white drop-shadow-md">Drashti Admin</h2>
        </div>
        <nav className="flex-grow p-4 space-y-2 overflow-y-auto">
          {menu.map(item => (
            <Link 
              key={item.path} 
              to={item.path} 
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 font-medium ${
                  location.pathname === item.path 
                  ? 'bg-gradient-to-r from-primary to-blue-600 text-white shadow-lg shadow-primary/30 border border-white/10 translate-x-1' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {item.icon} {item.name}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-white/10 space-y-1">
           <Link to="/" className="flex items-center gap-3 text-gray-400 hover:text-white w-full px-4 py-3 hover:bg-white/5 rounded-xl transition-all duration-300 group">
             <Globe size={20} className="group-hover:text-accent transition-colors" /> Back to Website
           </Link>
           <button onClick={handleLogout} className="flex items-center gap-3 text-gray-400 hover:text-white w-full px-4 py-3 hover:bg-white/5 rounded-xl transition-all duration-300 text-left">
             <LogOut size={20} /> Logout
           </button>
        </div>
      </aside>

      {/* Main Content - z-index 10 */}
      <main className="flex-grow overflow-auto p-8 relative z-10">
         {children}
      </main>
    </div>
  );
};