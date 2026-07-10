"use client";

import { useEffect, useState } from "react";
import {
    Users,
    Calendar,
    TrendingUp,
    CreditCard,
    ArrowUpRight,
    MoreHorizontal,
    Loader2
} from "lucide-react";
import { format } from "date-fns";

export default function AdminDashboard() {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/admin/dashboard")
            .then(res => res.json())
            .then(setData)
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div className="flex justify-center items-center h-64"><Loader2 className="animate-spin text-accent" /></div>;

    const stats = [
        { name: "Total Bookings", value: data?.stats.totalBookings, icon: Calendar, color: "bg-blue-500" },
        { name: "Total Revenue", value: `RM ${data?.stats.totalRevenue.toFixed(2)}`, icon: TrendingUp, color: "bg-green-500" },
        { name: "Active Clients", value: data?.stats.activeClients, icon: Users, color: "bg-purple-500" },
        { name: "Paid Requests", value: data?.stats.paidBookings, icon: CreditCard, color: "bg-amber-500" },
    ];

    return (
        <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <div key={stat.name} className="luxury-card p-6 bg-background/50 border border-accent/10 shadow-lg hover:border-accent/30">
                        <div className="flex justify-between items-start mb-4">
                            <div className={`${stat.color} p-3 rounded-xl text-white shadow-xl bg-opacity-80`}>
                                <stat.icon size={24} />
                            </div>
                            <span className="text-accent text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 opacity-60">
                                Live <ArrowUpRight size={14} />
                            </span>
                        </div>
                        <p className="text-foreground/40 text-xs font-bold uppercase tracking-widest">{stat.name}</p>
                        <h3 className="text-3xl font-serif font-black text-foreground mt-2">{stat.value}</h3>
                    </div>
                ))}
            </div>

            {/* Recent Bookings Table */}
            <div className="luxury-card bg-background/40 border border-accent/10 shadow-2xl overflow-hidden">
                <div className="p-8 border-b border-accent/10 flex justify-between items-center bg-accent/5">
                    <h3 className="font-serif font-bold text-foreground text-xl">Recent Transactions</h3>
                    <button className="text-accent text-sm font-black uppercase tracking-widest hover:underline hover:text-white transition-all">View All</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-accent/5 text-accent text-[10px] uppercase font-black tracking-[0.2em] border-b border-accent/10">
                                <th className="px-8 py-5">Booking ID</th>
                                <th className="px-8 py-5">Customer</th>
                                <th className="px-8 py-5">Service</th>
                                <th className="px-8 py-5">Date & Time</th>
                                <th className="px-8 py-5">Status</th>
                                <th className="px-8 py-5">Amount</th>
                                <th className="px-8 py-5"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-accent/5">
                            {data?.recentBookings.map((booking: any) => (
                                <tr key={booking.id} className="hover:bg-accent/5 transition-all group">
                                    <td className="px-8 py-6 text-sm font-black text-foreground">LW-{booking.bookingId}</td>
                                    <td className="px-8 py-6">
                                        <div className="text-sm font-bold text-foreground group-hover:text-accent transition-colors">{booking.guestName}</div>
                                        <div className="text-[10px] text-foreground/40 font-medium uppercase tracking-tight">{booking.guestPhone}</div>
                                    </td>
                                    <td className="px-8 py-6 text-sm font-medium text-foreground/70">{booking.service?.name}</td>
                                    <td className="px-8 py-6 text-sm text-foreground/50">
                                        <span className="font-bold text-foreground/80">{format(new Date(booking.date), "MMM dd, yyyy")}</span>
                                        <span className="block text-[10px] font-black text-accent uppercase mt-1">@{booking.startTime}</span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.1em] shadow-sm ${booking.status === "PAID" ? "bg-accent text-background" : "bg-red-900/40 text-red-200 border border-red-500/20"
                                            }`}>
                                            {booking.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-sm font-black text-accent">RM {booking.service?.price.toFixed(2)}</td>
                                    <td className="px-8 py-6 text-right">
                                        <button className="p-2 text-foreground/20 hover:text-accent hover:bg-accent/10 rounded-full transition-all">
                                            <MoreHorizontal size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
