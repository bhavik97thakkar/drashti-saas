
import React from 'react';
import { AdminLayout } from './AdminLayout';
import { cms } from '../../services/cms';
import { Card } from '../../components/Common';
import { Users, Home, Eye, ArrowRight, TrendingUp, Activity, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AdminDashboard: React.FC = () => {
  const properties = cms.getProperties();
  const leads = cms.getLeads();
  const newLeads = leads.filter(l => l.status === 'New').length;
  const activeListings = properties.filter(p => p.status === 'For Sale' || p.status === 'For Rent').length;

  return (
    <AdminLayout>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-4xl font-serif font-bold text-gray-800 tracking-tight">Dashboard</h1>
          <p className="text-gray-500 mt-2 text-lg">Overview of your real estate performance</p>
        </div>
        <div className="flex items-center gap-2 bg-white/60 backdrop-blur-md px-4 py-2 rounded-xl border border-white/40 shadow-sm text-gray-600 font-medium text-sm">
           <Calendar size={16} className="text-primary" />
           {new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
        {/* Properties Card */}
        <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-primary rounded-2xl blur-lg opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <Card variant="glass" className="p-6 relative overflow-hidden border-white/50 h-full flex flex-col justify-between">
                <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-blue-50 rounded-xl text-primary">
                        <Home size={28} />
                    </div>
                    <span className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-lg">
                        <TrendingUp size={12} /> +2.5%
                    </span>
                </div>
                <div>
                    <p className="text-gray-500 font-bold uppercase tracking-wider text-xs mb-1">Total Properties</p>
                    <h3 className="text-4xl font-bold text-gray-800">{properties.length}</h3>
                    <p className="text-sm text-gray-400 mt-2">{activeListings} Active Listings</p>
                </div>
                {/* Decorative Element */}
                <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-gradient-to-br from-primary/5 to-primary/10 rounded-full blur-2xl"></div>
            </Card>
        </div>

        {/* Leads Card */}
        <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-orange-600 rounded-2xl blur-lg opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <Card variant="glass" className="p-6 relative overflow-hidden border-white/50 h-full flex flex-col justify-between">
                <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-amber-50 rounded-xl text-accent">
                        <Users size={28} />
                    </div>
                    <span className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-lg">
                        <TrendingUp size={12} /> +12%
                    </span>
                </div>
                <div>
                    <p className="text-gray-500 font-bold uppercase tracking-wider text-xs mb-1">Total Leads</p>
                    <h3 className="text-4xl font-bold text-gray-800">{leads.length}</h3>
                    <p className="text-sm text-gray-400 mt-2">All time inquiries</p>
                </div>
                 <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-gradient-to-br from-accent/5 to-accent/10 rounded-full blur-2xl"></div>
            </Card>
        </div>

        {/* New Inquiries Card */}
        <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl blur-lg opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <Card variant="glass" className="p-6 relative overflow-hidden border-white/50 h-full flex flex-col justify-between">
                <div className="flex justify-between items-start mb-4">
                     <div className="p-3 bg-purple-50 rounded-xl text-purple-600">
                        <Activity size={28} />
                    </div>
                    {newLeads > 0 && (
                        <span className="flex items-center gap-1 text-xs font-bold text-white bg-red-500 px-2 py-1 rounded-lg animate-pulse">
                            Action Needed
                        </span>
                    )}
                </div>
                <div>
                    <p className="text-gray-500 font-bold uppercase tracking-wider text-xs mb-1">New Inquiries</p>
                    <h3 className="text-4xl font-bold text-gray-800">{newLeads}</h3>
                    <p className="text-sm text-gray-400 mt-2">Requires attention</p>
                </div>
                 <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-gradient-to-br from-purple-500/5 to-purple-500/10 rounded-full blur-2xl"></div>
            </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Leads Table */}
        <div className="lg:col-span-2">
            <Card variant="glass" className="p-0 overflow-hidden shadow-xl border border-white/40">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-white/40 backdrop-blur-md">
                <h2 className="text-xl font-serif font-bold text-gray-800">Recent Inquiries</h2>
                <Link to="/admin/leads" className="text-primary text-sm font-bold hover:text-accent flex items-center gap-1 transition-colors px-3 py-1.5 rounded-lg hover:bg-white/50">
                    View All <ArrowRight size={16} />
                </Link>
                </div>
                <div className="overflow-x-auto">
                <table className="min-w-full text-left">
                    <thead className="bg-gray-50/50">
                    <tr className="text-gray-400 text-xs font-bold uppercase tracking-wider">
                        <th className="py-4 px-6">Client</th>
                        <th className="py-4 px-6">Date</th>
                        <th className="py-4 px-6">Status</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100/50">
                    {leads.slice(0, 5).map(lead => (
                        <tr key={lead.id} className="hover:bg-blue-50/30 transition-colors group cursor-default">
                        <td className="py-4 px-6">
                            <div className="font-bold text-gray-800">{lead.client.name}</div>
                            <div className="text-xs text-gray-500">{lead.client.phone}</div>
                        </td>
                        <td className="py-4 px-6 text-sm text-gray-500">{new Date(lead.date).toLocaleDateString()}</td>
                        <td className="py-4 px-6">
                            <span className={`px-2.5 py-1 rounded-full text-xs font-bold border uppercase tracking-wide ${
                                lead.status === 'New' 
                                ? 'bg-green-100 text-green-700 border-green-200' 
                                : lead.status === 'Contacted' 
                                ? 'bg-blue-100 text-blue-700 border-blue-200'
                                : 'bg-gray-100 text-gray-600 border-gray-200'
                            }`}>
                            {lead.status}
                            </span>
                        </td>
                        </tr>
                    ))}
                    {leads.length === 0 && <tr><td colSpan={3} className="py-8 text-center text-gray-500">No leads yet.</td></tr>}
                    </tbody>
                </table>
                </div>
            </Card>
        </div>

        {/* Quick Actions / Summary Sidebar */}
        <div className="space-y-6">
            <Card variant="glass" className="p-6 border border-white/40 bg-gradient-to-br from-white/60 to-white/30">
                <h3 className="font-serif font-bold text-lg text-gray-800 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                    <Link to="/admin/properties" className="block w-full py-3 px-4 bg-white hover:bg-gray-50 text-gray-700 font-bold rounded-xl shadow-sm hover:shadow transition-all text-sm flex items-center justify-between group">
                        <span>Add New Property</span>
                        <div className="bg-gray-100 p-1 rounded group-hover:bg-primary group-hover:text-white transition-colors"><ArrowRight size={14} /></div>
                    </Link>
                    <Link to="/admin/leads" className="block w-full py-3 px-4 bg-white hover:bg-gray-50 text-gray-700 font-bold rounded-xl shadow-sm hover:shadow transition-all text-sm flex items-center justify-between group">
                        <span>View Pending Leads</span>
                        <div className="bg-gray-100 p-1 rounded group-hover:bg-accent group-hover:text-white transition-colors"><ArrowRight size={14} /></div>
                    </Link>
                    <Link to="/admin/settings" className="block w-full py-3 px-4 bg-white hover:bg-gray-50 text-gray-700 font-bold rounded-xl shadow-sm hover:shadow transition-all text-sm flex items-center justify-between group">
                        <span>Update Site Settings</span>
                        <div className="bg-gray-100 p-1 rounded group-hover:bg-gray-800 group-hover:text-white transition-colors"><ArrowRight size={14} /></div>
                    </Link>
                </div>
            </Card>
            
            <div className="bg-primary text-white rounded-2xl p-6 shadow-xl relative overflow-hidden">
                <div className="relative z-10">
                    <h3 className="font-serif font-bold text-lg mb-2">Pro Tip</h3>
                    <p className="text-blue-100 text-sm leading-relaxed mb-4">
                        Reviewing "New" leads within 1 hour increases conversion rates by up to 30%.
                    </p>
                    <Link to="/admin/leads" className="text-xs font-bold bg-white/10 hover:bg-white/20 px-3 py-2 rounded-lg inline-block transition-colors">
                        Check Leads Now
                    </Link>
                </div>
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
            </div>
        </div>
      </div>
    </AdminLayout>
  );
};
