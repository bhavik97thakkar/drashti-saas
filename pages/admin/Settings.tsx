
import React from 'react';
import { AdminLayout } from './AdminLayout';
import { cms } from '../../services/cms';
import { Card, Button, Input } from '../../components/Common';
import { SiteConfig } from '../../types';
import { CheckCircle } from 'lucide-react';

export const AdminSettings: React.FC = () => {
    const [config, setConfig] = React.useState<SiteConfig>(cms.getConfig());
    const [saved, setSaved] = React.useState(false);

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        cms.saveConfig(config);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <AdminLayout>
            <h1 className="text-3xl font-serif font-bold text-gray-800 mb-2">Settings</h1>
            <p className="text-gray-500 mb-8">Customize your agency details and visual theme</p>
            
            {saved && (
                <div className="fixed top-6 right-6 z-[200] bg-green-500 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300">
                    <CheckCircle size={24} />
                    <div>
                        <h4 className="font-bold">Success!</h4>
                        <p className="text-sm text-green-100">Settings have been saved successfully.</p>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card variant="glass" className="p-8 h-fit">
                    <h2 className="text-xl font-bold mb-6 text-gray-800 border-b border-gray-200/60 pb-4">General Information</h2>
                    <form onSubmit={handleSave} className="space-y-5">
                        <Input 
                            label="Agency Name" 
                            value={config.name} 
                            onChange={e => setConfig({...config, name: e.target.value})}
                        />
                         <Input 
                            label="Phone Number" 
                            value={config.phone} 
                            onChange={e => setConfig({...config, phone: e.target.value})}
                        />
                         <Input 
                            label="Email Address" 
                            value={config.email} 
                            onChange={e => setConfig({...config, email: e.target.value})}
                        />
                        <div className="w-full">
                            <label className="block text-sm font-bold text-gray-700 mb-2">Office Address</label>
                            <textarea 
                                className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-900" 
                                rows={3}
                                value={config.address}
                                onChange={e => setConfig({...config, address: e.target.value})}
                            />
                        </div>
                    </form>
                </Card>

                <div className="space-y-8">
                    <Card variant="glass" className="p-8">
                        <h2 className="text-xl font-bold mb-6 text-gray-800 border-b border-gray-200/60 pb-4">Theme & Branding</h2>
                        <form onSubmit={handleSave} className="space-y-6">
                            <div className="grid grid-cols-1 gap-6">
                                <div className="flex items-center gap-6 bg-white/40 p-4 rounded-xl border border-white/40">
                                    <div className="relative">
                                        <input 
                                            type="color" 
                                            value={config.colors.primary} 
                                            onChange={e => setConfig({...config, colors: {...config.colors, primary: e.target.value}})}
                                            className="h-12 w-12 rounded-lg cursor-pointer border-0 p-0 overflow-hidden"
                                        />
                                        <div className="absolute inset-0 border border-black/10 rounded-lg pointer-events-none"></div>
                                    </div>
                                    <div>
                                        <label className="block text-base font-bold text-gray-800">Primary Color</label>
                                        <p className="text-xs text-gray-500 mt-0.5">Brand buttons, headers, and links</p>
                                    </div>
                                </div>
                                
                                <div className="flex items-center gap-6 bg-white/40 p-4 rounded-xl border border-white/40">
                                    <div className="relative">
                                        <input 
                                            type="color" 
                                            value={config.colors.accent} 
                                            onChange={e => setConfig({...config, colors: {...config.colors, accent: e.target.value}})}
                                            className="h-12 w-12 rounded-lg cursor-pointer border-0 p-0 overflow-hidden"
                                        />
                                        <div className="absolute inset-0 border border-black/10 rounded-lg pointer-events-none"></div>
                                    </div>
                                    <div>
                                        <label className="block text-base font-bold text-gray-800">Accent Color</label>
                                        <p className="text-xs text-gray-500 mt-0.5">Highlights, CTAs, and badges</p>
                                    </div>
                                </div>
                                
                                <div className="flex items-center gap-6 bg-white/40 p-4 rounded-xl border border-white/40">
                                    <div className="relative">
                                        <input 
                                            type="color" 
                                            value={config.colors.secondary} 
                                            onChange={e => setConfig({...config, colors: {...config.colors, secondary: e.target.value}})}
                                            className="h-12 w-12 rounded-lg cursor-pointer border-0 p-0 overflow-hidden"
                                        />
                                        <div className="absolute inset-0 border border-black/10 rounded-lg pointer-events-none"></div>
                                    </div>
                                    <div>
                                        <label className="block text-base font-bold text-gray-800">Secondary Color</label>
                                        <p className="text-xs text-gray-500 mt-0.5">Subtle backgrounds and borders</p>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </Card>

                    <Button type="submit" onClick={handleSave} className="w-full py-4 text-lg shadow-xl shadow-primary/20">
                         Save All Changes
                    </Button>
                </div>
            </div>
        </AdminLayout>
    );
};
