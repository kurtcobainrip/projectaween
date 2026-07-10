"use client";

import { useState, useEffect } from "react";
import { Search, Filter, Calendar, ChevronRight, Loader2 } from "lucide-react";
import { format } from "date-fns";

export default function AdminBookings() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("ALL");

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            fetchBookings();
        }, 300);
        return () => clearTimeout(delayDebounceFn);
    }, [search, status]);

    const fetchBookings = () => {
        setLoading(true);
        fetch(`/api/admin/bookings?q=${search}&status=${status}`)
            .then(res => res.json())
            .then(setBookings)
            .finally(() => setLoading(false));
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-serif font-black text-foreground tracking-tight">Booking Management</h1>
                    <p className="text-sm text-foreground/40 font-medium mt-1">Track and manage all customer appointments</p>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
                <div className="relative flex-1 group">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-accent group-focus-within:text-white transition-colors" size={20} />
                    <input
                        type="text"
                        placeholder="Search by name, phone or ID..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-14 pr-6 py-4 bg-background/40 border border-accent/10 rounded-2xl outline-none focus:border-accent text-foreground font-bold shadow-2xl transition-all placeholder:text-foreground/20"
                    />
                </div>
                <div className="flex gap-3 overflow-x-auto pb-2 lg:pb-0">
                    {["ALL", "PENDING", "PAID", "CANCELLED"].map((s) => (
                        <button
                            key={s}
                            onClick={() => setStatus(s)}
                            className={`px-6 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all whitespace-nowrap shadow-xl ${status === s ? "bg-accent text-background scale-105 shadow-accent/20" : "bg-background/20 text-foreground/40 border border-accent/5 hover:border-accent/40 hover:text-white"
                                }`}
                        >
                            {s}
                        </button>
                    ))}
                </div>
            </div>

            <div className="luxury-card bg-background/40 border border-accent/10 shadow-3xl overflow-hidden min-h-[400px]">
                {loading ? (
                    <div className="p-40 flex justify-center"><Loader2 className="animate-spin text-accent" size={40} /></div>
                ) : (
                    <div className="divide-y divide-accent/5">
                        {bookings.length > 0 ? bookings.map((booking: any) => (
                            <div key={booking.id} className="p-8 hover:bg-accent/5 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6 group">
                                <div className="flex items-center gap-6">
                                    <div className="w-16 h-16 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent text-xl font-black shadow-inner">
                                        {booking.guestName ? booking.guestName.charAt(0) : "?"}
                                    </div>
                                    <div>
                                        <h4 className="font-serif font-black text-foreground text-lg group-hover:text-accent transition-colors">{booking.guestName}</h4>
                                        <p className="text-xs text-foreground/40 font-medium tracking-tight mt-0.5">{booking.guestPhone}</p>
                                        <div className="mt-2">
                                            <span className="text-[10px] bg-accent/10 px-2 py-1 rounded-md text-accent font-black tracking-widest uppercase">LW-{booking.bookingId}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex-1 md:px-12">
                                    <div className="flex items-center gap-3 text-sm text-foreground/70 mb-2">
                                        <div className="p-2 rounded-lg bg-accent/5 text-accent">
                                            <Calendar size={16} />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="font-bold">{format(new Date(booking.date), "EEEE, MMM dd")}</span>
                                            <span className="text-[10px] font-black text-accent uppercase tracking-widest">START @ {booking.startTime}</span>
                                        </div>
                                    </div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-foreground/20 italic ml-10">Service requested: <span className="text-foreground/80 font-black">{booking.service?.name}</span></p>
                                </div>

                                <div className="flex items-center gap-10">
                                    <div className="text-right">
                                        <div className="text-xl font-black text-accent tracking-tighter">RM {booking.service?.price.toFixed(2)}</div>
                                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-lg inline-block mt-2 ${booking.status === "PAID" ? "bg-accent text-background" : "bg-red-900/40 text-red-200 border border-red-500/20"
                                            }`}>
                                            {booking.status}
                                        </span>
                                    </div>
                                    <button className="p-3 text-foreground/10 hover:text-accent hover:bg-accent/10 rounded-full transition-all group-hover:text-foreground/30">
                                        <ChevronRight size={28} className="group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            </div>
                        )) : (
                            <div className="p-40 text-center flex flex-col items-center gap-4">
                                <Search size={48} className="text-foreground/5 opacity-40" />
                                <p className="text-foreground/40 font-medium text-lg italic">No bookings found for these filters.</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
