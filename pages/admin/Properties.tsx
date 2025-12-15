import React, { useState } from 'react';
import { AdminLayout } from './AdminLayout';
import { cms } from '../../services/cms';
import { Card, Button, Input } from '../../components/Common';
import { Property } from '../../types';
import { X, Check, Edit3, Trash2, AlertTriangle, ChevronDown } from 'lucide-react';

const EmptyProperty: Property = {
    id: '',
    title: '',
    slug: '',
    price: 0,
    priceUnit: 'Cr',
    location: '',
    address: '',
    city: 'Mumbai',
    type: 'Apartment',
    status: 'For Sale',
    bedrooms: 2,
    bathrooms: 2,
    area: 1000,
    description: '',
    amenities: [],
    // Use a reliable Unsplash ID for the default new property image
    images: ['https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80'],
    featured: false,
    agentId: 'a1',
    createdAt: '',
    coordinates: { lat: 19.0760, lng: 72.8777 }
};

export const AdminProperties: React.FC = () => {
    const [properties, setProperties] = useState<Property[]>(cms.getProperties());
    const [isEditing, setIsEditing] = useState(false);
    const [currentProp, setCurrentProp] = useState<Property>(EmptyProperty);
    // Modal State
    const [deleteId, setDeleteId] = useState<string | null>(null);

    const refresh = () => setProperties(cms.getProperties());

    const handleEdit = (p: Property) => {
        setCurrentProp(p);
        setIsEditing(true);
    };

    const handleCreate = () => {
        setCurrentProp({ 
            ...EmptyProperty, 
            id: Date.now().toString(),
            createdAt: new Date().toISOString() 
        });
        setIsEditing(true);
    };

    const promptDelete = (id: string) => {
        setDeleteId(id);
    };

    const confirmDelete = () => {
        if (deleteId) {
            const updated = cms.deleteProperty(deleteId);
            setProperties(updated);
            setDeleteId(null);
        }
    };

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        // Generate slug if empty
        const propToSave = { 
            ...currentProp, 
            slug: currentProp.slug || currentProp.title.toLowerCase().replace(/ /g, '-') + '-' + Date.now() 
        };
        cms.saveProperty(propToSave);
        setIsEditing(false);
        refresh();
    };

    // Helper to update state
    const update = (field: keyof Property, value: any) => {
        setCurrentProp(prev => ({ ...prev, [field]: value }));
    };

    if (isEditing) {
        return (
            <AdminLayout>
                <div className="max-w-4xl mx-auto">
                    <div className="flex justify-between items-center mb-6">
                        <h1 className="text-2xl font-bold text-gray-800">{currentProp.id ? 'Edit Property' : 'Add New Property'}</h1>
                        <button type="button" onClick={() => setIsEditing(false)} className="p-2 hover:bg-white/50 rounded-full transition-colors"><X /></button>
                    </div>
                    <Card variant="glass" className="p-8 backdrop-blur-xl">
                        <form onSubmit={handleSave} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Input label="Title" value={currentProp.title} onChange={e => update('title', e.target.value)} required />
                                <div className="grid grid-cols-2 gap-4">
                                     <Input label="Price" type="number" step="0.01" value={currentProp.price} onChange={e => update('price', Number(e.target.value))} required />
                                     <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">Unit</label>
                                        <div className="relative">
                                            <select 
                                                className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white/60 focus:bg-white transition-all outline-none focus:ring-2 focus:ring-primary/20 appearance-none"
                                                value={currentProp.priceUnit}
                                                onChange={e => update('priceUnit', e.target.value)}
                                            >
                                                <option value="Cr">Cr</option>
                                                <option value="Lakh">Lakh</option>
                                                <option value="K/mo">K/mo</option>
                                            </select>
                                            <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                                        </div>
                                     </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Input label="Location (Area)" value={currentProp.location} onChange={e => update('location', e.target.value)} required />
                                <Input label="Full Address" value={currentProp.address} onChange={e => update('address', e.target.value)} required />
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Type</label>
                                    <div className="relative">
                                        <select 
                                            className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white/60 focus:bg-white transition-all outline-none focus:ring-2 focus:ring-primary/20 appearance-none"
                                            value={currentProp.type}
                                            onChange={e => update('type', e.target.value)}
                                        >
                                            <option value="Apartment">Apartment</option>
                                            <option value="Villa">Villa</option>
                                            <option value="Commercial">Commercial</option>
                                            <option value="Penthouse">Penthouse</option>
                                            <option value="Plot">Plot</option>
                                        </select>
                                        <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Status</label>
                                    <div className="relative">
                                        <select 
                                            className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white/60 focus:bg-white transition-all outline-none focus:ring-2 focus:ring-primary/20 appearance-none"
                                            value={currentProp.status}
                                            onChange={e => update('status', e.target.value)}
                                        >
                                            <option value="For Sale">For Sale</option>
                                            <option value="For Rent">For Rent</option>
                                        </select>
                                        <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                                    </div>
                                </div>
                                <Input label="Bedrooms" type="number" value={currentProp.bedrooms} onChange={e => update('bedrooms', Number(e.target.value))} />
                                <Input label="Bathrooms" type="number" value={currentProp.bathrooms} onChange={e => update('bathrooms', Number(e.target.value))} />
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <Input label="Area (sqft)" type="number" value={currentProp.area} onChange={e => update('area', Number(e.target.value))} required />
                                <div className="flex items-center pt-8 bg-white/40 p-3 rounded-lg">
                                    <input 
                                        type="checkbox" 
                                        id="featured"
                                        checked={currentProp.featured} 
                                        onChange={e => update('featured', e.target.checked)}
                                        className="w-5 h-5 text-primary rounded mr-3 accent-primary"
                                    />
                                    <label htmlFor="featured" className="text-gray-700 font-bold cursor-pointer">Featured Property</label>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                                <textarea 
                                    className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-900" 
                                    rows={4}
                                    value={currentProp.description}
                                    onChange={e => update('description', e.target.value)}
                                    required
                                />
                            </div>
                            
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Main Image URL</label>
                                <Input 
                                    value={currentProp.images[0] || ''} 
                                    onChange={e => {
                                        const newImages = [...currentProp.images];
                                        newImages[0] = e.target.value;
                                        update('images', newImages);
                                    }} 
                                    placeholder="https://..."
                                />
                                {currentProp.images[0] && (
                                    <div className="mt-3 h-32 w-48 rounded-lg overflow-hidden border border-gray-200 shadow-sm relative bg-gray-100">
                                        <img 
                                          src={currentProp.images[0]} 
                                          alt="Preview" 
                                          className="w-full h-full object-cover" 
                                          onError={(e) => {
                                              (e.target as HTMLImageElement).src = 'https://placehold.co/400x300?text=Invalid+URL';
                                          }}
                                        />
                                    </div>
                                )}
                            </div>

                            <div className="flex gap-4 pt-4 border-t border-gray-200/50">
                                <Button type="submit" className="shadow-lg shadow-primary/20">Save Property</Button>
                                <Button type="button" variant="ghost" onClick={() => setIsEditing(false)}>Cancel</Button>
                            </div>
                        </form>
                    </Card>
                </div>
            </AdminLayout>
        );
    }

    return (
        <AdminLayout>
             <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-gray-800">Properties</h1>
                    <p className="text-gray-500 mt-1">Manage your residential and commercial listings</p>
                </div>
                <Button onClick={handleCreate} className="shadow-lg shadow-primary/20">+ Add Property</Button>
             </div>
             
             <Card variant="glass" className="shadow-lg border-0 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                     <thead className="bg-gray-50/50 border-b border-gray-100">
                        <tr>
                           <th className="p-5 text-xs font-bold text-gray-500 uppercase tracking-wider">Property</th>
                           <th className="p-5 text-xs font-bold text-gray-500 uppercase tracking-wider">Price</th>
                           <th className="p-5 text-xs font-bold text-gray-500 uppercase tracking-wider">Location</th>
                           <th className="p-5 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                           <th className="p-5 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-gray-100/50">
                        {properties.map(p => (
                            <tr key={p.id} className="hover:bg-white/40 transition-colors group">
                               <td className="p-5">
                                 <div className="flex items-center gap-4">
                                   <div className="w-16 h-12 rounded-lg overflow-hidden bg-gray-200">
                                       <img 
                                         src={p.images[0]} 
                                         alt="" 
                                         className="w-full h-full object-cover shadow-sm group-hover:scale-105 transition-transform"
                                         onError={(e) => {
                                             (e.target as HTMLImageElement).src = 'https://placehold.co/100?text=No+Img';
                                         }} 
                                       />
                                   </div>
                                   <div>
                                       <span className="font-bold text-gray-800 block">{p.title}</span>
                                       <span className="text-xs text-gray-500 bg-white/50 px-2 py-0.5 rounded border border-gray-200">{p.type}</span>
                                   </div>
                                 </div>
                               </td>
                               <td className="p-5 font-bold text-gray-700">₹ {p.price} {p.priceUnit}</td>
                               <td className="p-5 text-gray-600 flex items-center gap-1">{p.location}</td>
                               <td className="p-5">
                                 <span className={`px-2 py-1 rounded-md text-xs font-bold border ${p.status === 'For Sale' ? 'bg-blue-50 text-blue-700 border-blue-100' : 'bg-green-50 text-green-700 border-green-100'}`}>
                                   {p.status}
                                 </span>
                               </td>
                               <td className="p-5 text-right whitespace-nowrap">
                                 <button type="button" onClick={() => handleEdit(p)} className="p-2 text-gray-500 hover:text-primary hover:bg-primary/10 rounded-full transition-colors mr-2" title="Edit">
                                     <Edit3 size={18} />
                                 </button>
                                 <button type="button" onClick={() => promptDelete(p.id)} className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors" title="Delete">
                                     <Trash2 size={18} />
                                 </button>
                               </td>
                            </tr>
                        ))}
                     </tbody>
                  </table>
                </div>
             </Card>

             {/* Delete Confirmation Modal */}
             {deleteId && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={() => setDeleteId(null)}></div>
                    <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full relative z-10 animate-in fade-in zoom-in-95 duration-200 border border-white/20">
                        <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Trash2 size={32} />
                        </div>
                        <h3 className="text-2xl font-bold text-center text-gray-900 mb-2 font-serif">Delete Property?</h3>
                        <p className="text-center text-gray-500 mb-8 leading-relaxed">
                            Are you sure you want to permanently remove this property? This action cannot be undone.
                        </p>
                        <div className="flex flex-col gap-3">
                            <Button className="w-full bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-200" onClick={confirmDelete}>
                                Yes, Delete Property
                            </Button>
                            <Button variant="ghost" className="w-full text-gray-500 hover:text-gray-800 hover:bg-gray-100" onClick={() => setDeleteId(null)}>
                                Cancel
                            </Button>
                        </div>
                    </div>
                </div>
             )}
        </AdminLayout>
    );
};