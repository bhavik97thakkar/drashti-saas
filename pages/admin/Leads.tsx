
import React, { useState } from 'react';
import { AdminLayout } from './AdminLayout';
import { cms } from '../../services/cms';
import { Card, Button, Modal } from '../../components/Common';
import { Lead } from '../../types';
import { ChevronDown, User, Phone, Mail, MapPin, Calendar, Clock, MessageSquare, Download } from 'lucide-react';

export const AdminLeads: React.FC = () => {
    const [leads, setLeads] = React.useState<Lead[]>(cms.getLeads());
    const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

    const handleStatusChange = (lead: Lead, newStatus: Lead['status']) => {
        const updated = { ...lead, status: newStatus };
        cms.updateLead(updated);
        setLeads(cms.getLeads());
        if (selectedLead && selectedLead.id === lead.id) {
            setSelectedLead(updated);
        }
    };

    const handleExportCSV = () => {
        // Fetch fresh data for cross-referencing
        const properties = cms.getProperties();
        const agents = cms.getAgents();

        // Define Comprehensive Headers
        const headers = [
            'Lead ID', 
            'Date', 
            'Time',
            'Status', 
            'Client Name', 
            'Client Phone', 
            'Client Email', 
            'Property Interest', 
            'Property Type',
            'Listing Status',
            'Property Price', 
            'Property Location', 
            'Agent Name',
            'Agent Phone',
            'Agent Email',
            'Message',
            'Property Link'
        ];
        
        // Helper to escape CSV fields
        const escapeCsv = (str: string | undefined) => {
            if (!str) return '""';
            // Escape double quotes by doubling them, wrap in quotes
            return `"${str.replace(/"/g, '""')}"`;
        };

        // Create Rows
        const csvRows = leads.map(lead => {
            // Find current live property details if available
            const liveProperty = lead.property?.id ? properties.find(p => p.id === lead.property!.id) : undefined;
            // Find agent details
            const agent = liveProperty ? agents.find(a => a.id === liveProperty.agentId) : undefined;
            
            // Construct Property URL (assuming HashRouter is used)
            const propertyUrl = liveProperty ? `${window.location.origin}/#/properties/${liveProperty.slug}` : '';

            // Format Date
            const leadDate = new Date(lead.date);

            // Fix ID: Prepend 'L-' to force Excel to treat it as a string, preventing scientific notation
            const formattedId = `L-${lead.id}`;

            return [
                escapeCsv(formattedId),
                escapeCsv(leadDate.toLocaleDateString()),
                escapeCsv(leadDate.toLocaleTimeString()),
                escapeCsv(lead.status),
                escapeCsv(lead.client.name),
                escapeCsv(lead.client.phone),
                escapeCsv(lead.client.email),
                escapeCsv(lead.property ? lead.property.title : 'General Inquiry'),
                escapeCsv(liveProperty ? liveProperty.type : 'N/A'),
                escapeCsv(liveProperty ? liveProperty.status : 'N/A'),
                escapeCsv(lead.property ? lead.property.formattedPrice : ''),
                escapeCsv(lead.property ? lead.property.location : ''),
                escapeCsv(agent ? agent.name : 'Drashti Team'),
                escapeCsv(agent ? agent.phone : ''),
                escapeCsv(agent ? agent.email : ''),
                escapeCsv(lead.message),
                escapeCsv(propertyUrl)
            ].join(',');
        });

        // Combine Header and Rows
        const csvContent = [headers.join(','), ...csvRows].join('\n');

        // Create Blob and Download Link
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `leads_export_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const StatusBadge = ({ status }: { status: string }) => {
        const styles = {
            'New': 'bg-green-100 text-green-700 border-green-200',
            'Contacted': 'bg-blue-100 text-blue-700 border-blue-200',
            'Closed': 'bg-gray-100 text-gray-600 border-gray-200'
        };
        const style = styles[status as keyof typeof styles] || styles['Closed'];
        
        return (
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border uppercase tracking-wide ${style}`}>
                {status}
            </span>
        );
    };

    return (
        <AdminLayout>
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-gray-800">Inquiries</h1>
                    <p className="text-gray-500 mt-1">Manage and track client leads</p>
                </div>
                <Button onClick={handleExportCSV} className="shadow-lg shadow-primary/20 flex items-center gap-2">
                    <Download size={18} /> Export CSV
                </Button>
            </div>

            {/* Clean Summary Table */}
            <Card variant="glass" className="shadow-lg border-0 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50/80 border-b border-gray-100">
                            <tr>
                                <th className="p-5 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="p-5 text-xs font-bold text-gray-500 uppercase tracking-wider">Date</th>
                                <th className="p-5 text-xs font-bold text-gray-500 uppercase tracking-wider">Client Name</th>
                                <th className="p-5 text-xs font-bold text-gray-500 uppercase tracking-wider">Contact</th>
                                <th className="p-5 text-xs font-bold text-gray-500 uppercase tracking-wider">Property Interest</th>
                                <th className="p-5 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100/50">
                            {leads.map(lead => {
                                return (
                                    <tr key={lead.id} className="hover:bg-white/40 transition-colors group cursor-pointer" onClick={() => setSelectedLead(lead)}>
                                        <td className="p-5">
                                            <StatusBadge status={lead.status} />
                                        </td>
                                        <td className="p-5 text-sm text-gray-600 whitespace-nowrap">
                                            {new Date(lead.date).toLocaleDateString()}
                                        </td>
                                        <td className="p-5 font-bold text-gray-800">
                                            {lead.client.name}
                                        </td>
                                        <td className="p-5 text-sm text-gray-600">
                                            {lead.client.phone}
                                        </td>
                                        <td className="p-5 text-sm">
                                            {lead.property ? (
                                                <span className="text-primary font-medium">{lead.property.title}</span>
                                            ) : (
                                                <span className="text-gray-400 italic">General Inquiry</span>
                                            )}
                                        </td>
                                        <td className="p-5 text-right">
                                            <Button variant="ghost" size="sm" onClick={() => setSelectedLead(lead)} className="hover:bg-primary/10 hover:text-primary">
                                                View Details
                                            </Button>
                                        </td>
                                    </tr>
                                );
                            })}
                            {leads.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="p-10 text-center text-gray-500">No leads found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>

            {/* Detailed Modal */}
            {selectedLead && (
                <Modal 
                    isOpen={!!selectedLead} 
                    onClose={() => setSelectedLead(null)} 
                    title={`Lead Details #${selectedLead.id.slice(-4)}`}
                >
                    <div className="flex flex-col gap-6">
                        
                        {/* Header Stats */}
                        <div className="flex justify-between items-center bg-gray-50 p-4 rounded-xl border border-gray-100">
                            <div className="flex items-center gap-2 text-gray-600">
                                <Calendar size={18} />
                                <span className="font-medium">{new Date(selectedLead.date).toLocaleDateString()}</span>
                                <span className="text-gray-300">|</span>
                                <Clock size={18} />
                                <span className="font-medium">{new Date(selectedLead.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                            </div>
                            <div className="relative">
                                <select 
                                    value={selectedLead.status} 
                                    onChange={(e) => handleStatusChange(selectedLead, e.target.value as any)}
                                    className="appearance-none bg-white border border-gray-200 text-sm font-bold pl-4 pr-8 py-2 rounded-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/20 hover:border-primary transition-colors"
                                >
                                    <option value="New">Status: New</option>
                                    <option value="Contacted">Status: Contacted</option>
                                    <option value="Closed">Status: Closed</option>
                                </select>
                                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Client Details Section */}
                            <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100">
                                <h3 className="text-lg font-serif font-bold text-gray-800 mb-4 flex items-center gap-2">
                                    <User className="text-primary" size={20} /> Client Details
                                </h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="text-xs font-bold text-gray-400 uppercase tracking-wide">Full Name</label>
                                        <p className="text-lg font-bold text-gray-900">{selectedLead.client.name}</p>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wide flex items-center gap-1 mb-1"><Phone size={12} /> Phone</label>
                                            <p className="font-medium text-gray-800">{selectedLead.client.phone}</p>
                                        </div>
                                        <div>
                                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wide flex items-center gap-1 mb-1"><Mail size={12} /> Email</label>
                                            <p className="font-medium text-gray-800 break-all">{selectedLead.client.email}</p>
                                        </div>
                                    </div>
                                    <div className="pt-4 mt-2 border-t border-blue-100">
                                        <div className="flex gap-2">
                                            <a href={`tel:${selectedLead.client.phone}`} className="flex-1 py-2 bg-white border border-blue-200 rounded-lg text-center text-sm font-bold text-primary hover:bg-blue-50 transition-colors">
                                                Call Client
                                            </a>
                                            <a href={`mailto:${selectedLead.client.email}`} className="flex-1 py-2 bg-white border border-blue-200 rounded-lg text-center text-sm font-bold text-primary hover:bg-blue-50 transition-colors">
                                                Send Email
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Property Details Section */}
                            <div className="bg-amber-50/50 p-6 rounded-2xl border border-amber-100">
                                <h3 className="text-lg font-serif font-bold text-gray-800 mb-4 flex items-center gap-2">
                                    <MapPin className="text-accent" size={20} /> Property Interest
                                </h3>
                                {selectedLead.property ? (
                                    <div className="space-y-4">
                                        <div>
                                            <p className="font-bold text-gray-900 leading-tight mb-1">{selectedLead.property.title}</p>
                                            <p className="text-sm text-gray-600 mb-1">{selectedLead.property.location}</p>
                                            <p className="text-primary font-bold text-sm">₹ {selectedLead.property.formattedPrice}</p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="text-center py-8 text-gray-500">
                                        <p className="italic">General Inquiry</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Message Section */}
                        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                            <h3 className="text-lg font-serif font-bold text-gray-800 mb-3 flex items-center gap-2">
                                <MessageSquare className="text-gray-500" size={20} /> Message
                            </h3>
                            <p className="text-gray-700 leading-relaxed bg-white p-4 rounded-xl border border-gray-200 shadow-sm min-h-[100px]">
                                {selectedLead.message || "No message provided."}
                            </p>
                        </div>
                    </div>
                </Modal>
            )}
        </AdminLayout>
    );
};
