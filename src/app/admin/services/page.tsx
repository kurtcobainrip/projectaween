"use client";

import { useState, useEffect } from "react";
import { Plus, Search, Edit2, Trash2, Pencil, Trash } from "lucide-react";

interface Service {
    id: string;
    name: string;
    description: string;
    price: string;
    duration: number;
}

export default function AdminServices() {
    const [services, setServices] = useState<Service[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        fetch("/api/services")
            .then(res => res.json())
            .then(data => setServices(data));
    }, []);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Manage Services</h1>
                    <p className="text-sm text-slate-500">Configure your eyelash service catalog</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-accent text-white px-6 py-3 rounded-full flex items-center gap-2 font-bold shadow-lg shadow-accent/20 hover:scale-[1.02] transition-all"
                >
                    <Plus size={20} /> Add New Service
                </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-4 bg-slate-50 border-b border-slate-100">
                    <div className="relative max-w-sm">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search services..."
                            className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg w-full text-sm outline-none focus:border-accent"
                        />
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-slate-500 text-xs uppercase tracking-wider">
                                <th className="px-6 py-4 font-semibold">Service Name</th>
                                <th className="px-6 py-4 font-semibold">Price (RM)</th>
                                <th className="px-6 py-4 font-semibold">Duration</th>
                                <th className="px-6 py-4 font-semibold">Status</th>
                                <th className="px-6 py-4 font-semibold"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {services.length > 0 ? services.map((service) => (
                                <tr key={service.id} className="hover:bg-slate-50/30 transition-colors">
                                    <td className="px-6 py-4 font-medium text-slate-800">
                                        <div className="font-bold">{service.name}</div>
                                        <div className="text-xs text-slate-500 line-clamp-1">{service.description}</div>
                                    </td>
                                    <td className="px-6 py-4 text-sm font-bold text-slate-800">{service.price}</td>
                                    <td className="px-6 py-4 text-sm text-slate-600">{service.duration} mins</td>
                                    <td className="px-6 py-4">
                                        <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-600 text-[10px] font-bold uppercase tracking-wider">
                                            Active
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right flex justify-end gap-2">
                                        <button className="p-2 text-slate-400 hover:text-accent transition-colors"><Pencil size={18} /></button>
                                        <button className="p-2 text-slate-400 hover:text-red-500 transition-colors"><Trash size={18} /></button>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-slate-400">Loading services...</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
