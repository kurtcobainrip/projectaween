"use client";

import { useState, useEffect } from "react";
import { Plus, Search, Pencil, Trash2, X, Check, Loader2, Power, CheckCircle, AlertCircle } from "lucide-react";

interface Service {
    id: string;
    name: string;
    description: string;
    price: string | number;
    duration: number;
    isActive: boolean;
}

export default function AdminServices() {
    const [services, setServices] = useState<Service[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentService, setCurrentService] = useState<Partial<Service> | null>(null);
    const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

    useEffect(() => {
        fetchServices();
    }, []);

    const fetchServices = () => {
        setLoading(true);
        fetch("/api/services?all=true")
            .then((res) => res.json())
            .then((data) => {
                setServices(data);
                setLoading(false);
            });
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        const method = currentService?.id ? "PATCH" : "POST";

        try {
            const res = await fetch("/api/services", {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(currentService),
            });
            if (res.ok) {
                setNotification({ message: `Service ${currentService?.id ? 'updated' : 'created'} successfully`, type: 'success' });
                setIsModalOpen(false);
                fetchServices();
            } else {
                setNotification({ message: "Failed to save service", type: 'error' });
            }
        } catch (error) {
            console.error("Save failed", error);
            setNotification({ message: "An error occurred", type: 'error' });
        } finally {
            setTimeout(() => setNotification(null), 3000);
        }
    };

    const toggleStatus = async (service: Service) => {
        try {
            const res = await fetch("/api/services", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id: service.id, isActive: !service.isActive }),
            });
            if (res.ok) {
                setNotification({ message: `Service ${!service.isActive ? 'enabled' : 'disabled'}`, type: 'success' });
                fetchServices();
            }
        } catch (error) {
            console.error("Toggle failed", error);
            setNotification({ message: "Failed to update status", type: 'error' });
        } finally {
            setTimeout(() => setNotification(null), 3000);
        }
    };

    const deleteService = async (id: string) => {
        if (!confirm("Are you sure you want to delete this service?")) return;
        try {
            const res = await fetch(`/api/services?id=${id}`, { method: "DELETE" });
            if (res.ok) {
                setNotification({ message: "Service deleted", type: 'success' });
                fetchServices();
            }
        } catch (error) {
            console.error("Delete failed", error);
            setNotification({ message: "Failed to delete service", type: 'error' });
        } finally {
            setTimeout(() => setNotification(null), 3000);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-serif font-black text-foreground tracking-tight">Manage Services</h1>
                    <p className="text-sm text-foreground/40 font-medium mt-1">Configure your eyelash service catalog</p>
                </div>
                <button
                    onClick={() => {
                        setCurrentService({ name: "", description: "", price: "", duration: 60, isActive: true });
                        setIsModalOpen(true);
                    }}
                    className="bg-accent text-background px-8 py-4 rounded-full flex items-center gap-2 font-black uppercase tracking-widest shadow-2xl hover:bg-white transition-all transform hover:scale-105 active:scale-95"
                >
                    <Plus size={20} /> Add New Service
                </button>
            </div>

            <div className="luxury-card bg-background/40 border border-accent/10 shadow-3xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-accent/5 text-accent text-[10px] uppercase font-black tracking-[0.2em] border-b border-accent/10">
                                <th className="px-8 py-5">Service Name</th>
                                <th className="px-8 py-5">Price (RM)</th>
                                <th className="px-8 py-5">Duration</th>
                                <th className="px-8 py-5">Status</th>
                                <th className="px-8 py-5 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-accent/5">
                            {loading ? (
                                <tr>
                                    <td colSpan={5} className="px-8 py-20 text-center"><Loader2 className="animate-spin text-accent mx-auto" size={40} /></td>
                                </tr>
                            ) : services.map((service) => (
                                <tr key={service.id} className={`hover:bg-accent/5 transition-all group ${!service.isActive && "opacity-40"}`}>
                                    <td className="px-8 py-6">
                                        <div className="font-serif font-black text-foreground text-lg group-hover:text-accent transition-colors">{service.name}</div>
                                        <div className="text-xs text-foreground/40 line-clamp-1 font-medium italic mt-1">{service.description}</div>
                                    </td>
                                    <td className="px-8 py-6 text-sm font-black text-accent">RM {Number(service.price).toFixed(2)}</td>
                                    <td className="px-8 py-6 text-sm text-foreground/60 font-bold uppercase tracking-tighter">{service.duration} mins</td>
                                    <td className="px-8 py-6">
                                        <button
                                            onClick={() => toggleStatus(service)}
                                            className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1 shadow-sm transition-all ${service.isActive ? "bg-accent text-background" : "bg-red-900/40 text-red-200 border border-red-500/20"
                                                }`}
                                        >
                                            <Power size={10} /> {service.isActive ? "Active" : "Disabled"}
                                        </button>
                                    </td>
                                    <td className="px-8 py-6 text-right flex justify-end gap-3">
                                        <button
                                            onClick={() => {
                                                setCurrentService(service);
                                                setIsModalOpen(true);
                                            }}
                                            className="p-2 text-foreground/20 hover:text-accent hover:bg-accent/10 rounded-full transition-all"
                                        >
                                            <Pencil size={18} />
                                        </button>
                                        <button onClick={() => deleteService(service.id)} className="p-2 text-foreground/20 hover:text-red-500 hover:bg-red-500/10 rounded-full transition-all">
                                            <Trash2 size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-xl animate-in fade-in duration-500">
                    <div className="luxury-card bg-secondary border border-accent/20 w-full max-w-md overflow-hidden shadow-4xl scale-in-95 animate-in flex flex-col">
                        <div className="p-8 border-b border-accent/10 flex justify-between items-center bg-accent/5">
                            <h2 className="font-serif font-black text-2xl text-foreground tracking-tight">{currentService?.id ? "Edit Service" : "New Service"}</h2>
                            <button onClick={() => setIsModalOpen(false)} className="p-2 text-foreground/20 hover:text-accent hover:bg-accent/10 rounded-full transition-all"><X size={28} /></button>
                        </div>
                        <form onSubmit={handleSave} className="p-8 space-y-6">
                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-foreground/40 mb-2">Service Name</label>
                                <input
                                    type="text"
                                    required
                                    value={currentService?.name}
                                    onChange={(e) => setCurrentService({ ...currentService, name: e.target.value })}
                                    className="w-full p-4 bg-background/30 border border-accent/10 rounded-xl outline-none focus:border-accent text-foreground font-bold shadow-inner"
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-foreground/40 mb-2">Description</label>
                                <textarea
                                    value={currentService?.description}
                                    onChange={(e) => setCurrentService({ ...currentService, description: e.target.value })}
                                    className="w-full p-4 bg-background/30 border border-accent/10 rounded-xl outline-none focus:border-accent h-32 text-foreground font-medium placeholder:text-foreground/10"
                                    placeholder="Enter service details..."
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-foreground/40 mb-2">Price (RM)</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        required
                                        value={currentService?.price}
                                        onChange={(e) => setCurrentService({ ...currentService, price: e.target.value })}
                                        className="w-full p-4 bg-background/30 border border-accent/10 rounded-xl outline-none focus:border-accent text-foreground font-bold shadow-inner"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-foreground/40 mb-2">Duration (Mins)</label>
                                    <input
                                        type="number"
                                        required
                                        value={currentService?.duration}
                                        onChange={(e) => setCurrentService({ ...currentService, duration: parseInt(e.target.value) })}
                                        className="w-full p-4 bg-background/30 border border-accent/10 rounded-xl outline-none focus:border-accent text-foreground font-bold shadow-inner"
                                    />
                                </div>
                            </div>
                            <div className="flex items-center gap-3 pt-2">
                                <input
                                    type="checkbox"
                                    id="isActive"
                                    checked={currentService?.isActive}
                                    onChange={(e) => setCurrentService({ ...currentService, isActive: e.target.checked })}
                                    className="w-5 h-5 rounded-md border-accent/20 bg-background/30 text-accent focus:ring-accent accent-accent"
                                />
                                <label htmlFor="isActive" className="text-xs font-bold text-foreground/60 cursor-pointer italic">Make this service active and visible to customers</label>
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-accent text-background py-5 rounded-2xl font-black uppercase tracking-widest mt-4 shadow-2xl hover:bg-white transition-all transform active:scale-95"
                            >
                                {currentService?.id ? "Update Service" : "Confirm & Save"}
                            </button>
                        </form>
                    </div>
                </div>
            )}
            {/* Notification Toast */}
            {notification && (
                <div className={`fixed bottom-8 right-8 z-[100] flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl animate-in slide-in-from-bottom-10 duration-300 ${notification.type === 'success' ? 'bg-accent text-white' : 'bg-red-500 text-white'
                    }`}>
                    {notification.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
                    <span className="font-bold text-sm">{notification.message}</span>
                </div>
            )}
        </div>
    );
}
