"use client";

import { useState, useEffect } from "react";
import {
    ChevronLeft,
    ChevronRight,
    Plus,
    Lock,
    Unlock,
    Loader2,
    Calendar as CalendarIcon
} from "lucide-react";
import {
    format,
    addMonths,
    subMonths,
    startOfMonth,
    endOfMonth,
    eachDayOfInterval,
    isSameDay,
    isToday,
    startOfWeek,
    endOfWeek
} from "date-fns";

export default function AdminCalendar() {
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBookings();
    }, [currentMonth]);

    const fetchBookings = () => {
        setLoading(true);
        const start = startOfMonth(currentMonth);
        const end = endOfMonth(currentMonth);

        // Simplification: reuse the bookings API but we might need a date range filter eventually
        fetch(`/api/admin/bookings`)
            .then(res => res.json())
            .then(setBookings)
            .finally(() => setLoading(false));
    };

    const days = eachDayOfInterval({
        start: startOfWeek(startOfMonth(currentMonth)),
        end: endOfWeek(endOfMonth(currentMonth)),
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
                <div>
                    <h1 className="text-3xl font-serif font-black text-foreground tracking-tight">Booking Calendar</h1>
                    <p className="text-sm text-foreground/40 font-medium mt-1">Overview of your appointments and availability</p>
                </div>
                <div className="flex items-center gap-6 bg-background/40 p-3 rounded-2xl border border-accent/10 shadow-3xl backdrop-blur-md">
                    <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} className="p-3 bg-accent/5 hover:bg-accent text-accent hover:text-background rounded-xl transition-all">
                        <ChevronLeft size={20} />
                    </button>
                    <div className="flex flex-col items-center min-w-[160px]">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent/50 mb-1">{format(currentMonth, "yyyy")}</span>
                        <span className="font-serif font-black text-xl text-foreground tracking-tight">{format(currentMonth, "MMMM")}</span>
                    </div>
                    <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} className="p-3 bg-accent/5 hover:bg-accent text-accent hover:text-background rounded-xl transition-all">
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>

            <div className="luxury-card bg-background/40 border border-accent/10 shadow-4xl overflow-hidden backdrop-blur-sm">
                {/* Calendar Grid Header */}
                <div className="grid grid-cols-7 border-b border-accent/10 bg-accent/5">
                    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
                        <div key={day} className="py-6 text-center text-[10px] font-black text-accent/60 uppercase tracking-[0.3em]">
                            {day}
                        </div>
                    ))}
                </div>

                {/* Calendar Grid Body */}
                {loading ? (
                    <div className="h-[600px] flex justify-center items-center"><Loader2 className="animate-spin text-accent" size={48} /></div>
                ) : (
                    <div className="grid grid-cols-7">
                        {days.map((day, i) => {
                            const dayBookings = bookings.filter((b: any) => isSameDay(new Date(b.date), day));
                            const isCurrentMonth = day.getMonth() === currentMonth.getMonth();

                            return (
                                <div
                                    key={i}
                                    className={`min-h-[160px] border-b border-r border-accent/5 p-4 transition-all flex flex-col gap-3 group ${!isCurrentMonth ? "bg-background/20 opacity-20" : "hover:bg-accent/5 hover:border-accent/20"
                                        } ${isToday(day) ? "bg-accent/[0.03] relative overflow-hidden" : ""}`}
                                >
                                    {isToday(day) && (
                                        <div className="absolute top-0 right-0 w-24 h-24 bg-accent/10 rotate-45 translate-x-12 -translate-y-12 pointer-events-none"></div>
                                    )}
                                    <div className="flex justify-between items-start">
                                        <span className={`text-sm font-black w-8 h-8 flex items-center justify-center rounded-xl transition-all ${isToday(day) ? "bg-accent text-background shadow-xl shadow-accent/20 scale-110" : "text-foreground group-hover:text-accent font-serif"
                                            }`}>
                                            {format(day, "d")}
                                        </span>
                                        {isCurrentMonth && (
                                            <button className="text-[9px] text-foreground/10 hover:text-accent font-black uppercase tracking-widest transition-all p-1">
                                                Block
                                            </button>
                                        )}
                                    </div>

                                    <div className="flex-1 overflow-y-auto space-y-2 scrollbar-hide py-1">
                                        {dayBookings.map((b: any) => (
                                            <div
                                                key={b.id}
                                                className={`text-[9px] p-2.5 rounded-xl border flex flex-col leading-relaxed backdrop-blur-md shadow-lg transition-transform hover:scale-105 ${b.status === "PAID"
                                                    ? "bg-accent/10 border-accent/20 text-accent font-black tracking-tight"
                                                    : "bg-background/30 border-accent/5 text-foreground/60 font-bold"
                                                    }`}
                                                title={`${b.guestName} - ${b.service?.name}`}
                                            >
                                                <div className="flex justify-between items-center mb-0.5">
                                                    <span className="uppercase text-[8px] opacity-60">{b.startTime}</span>
                                                    {b.status === "PAID" && <div className="w-1.5 h-1.5 bg-accent rounded-full shadow-accent shadow-sm"></div>}
                                                </div>
                                                <span className="truncate uppercase tracking-tighter">{b.guestName}</span>
                                            </div>
                                        ))}
                                    </div>

                                    {dayBookings.length > 2 && (
                                        <div className="text-[9px] font-black uppercase tracking-widest text-center text-accent/40 italic pb-1">
                                            + {dayBookings.length - 2} more slots
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
