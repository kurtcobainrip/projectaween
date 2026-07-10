"use client";

import { useState, useEffect, use } from "react";
import Navbar from "@/components/Navbar";
import {
    Calendar as CalendarIcon,
    Clock,
    CheckCircle2,
    Loader2,
    AlertCircle,
    ArrowLeft,
    CalendarCheck,
    RefreshCw
} from "lucide-react";
import { format, addDays, startOfToday, isSameDay, addMinutes } from "date-fns";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Link from "next/link";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export default function ManageBookingPage({ params }: { params: Promise<{ bookingId: string }> }) {
    const { bookingId } = use(params);
    const [booking, setBooking] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [loadingSlots, setLoadingSlots] = useState(false);
    const [rescheduling, setRescheduling] = useState(false);
    const [availableSlots, setAvailableSlots] = useState<string[]>([]);
    const [selectedDate, setSelectedDate] = useState<Date>(startOfToday());
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        fetchBooking();
    }, [bookingId]);

    useEffect(() => {
        if (booking && !success) {
            fetchSlots(selectedDate);
        }
    }, [selectedDate, booking, success]);

    const fetchBooking = async () => {
        try {
            const res = await fetch(`/api/bookings/${bookingId}`);
            const data = await res.json();
            if (res.ok) {
                setBooking(data);
                if (data.date) {
                    const bDate = new Date(data.date);
                    setSelectedDate(bDate);
                }
            } else {
                setError(data.error || "Failed to fetch booking");
            }
        } catch (err) {
            setError("Something went wrong loading your booking.");
        } finally {
            setLoading(false);
        }
    };

    const fetchSlots = (date: Date) => {
        setLoadingSlots(true);
        fetch(`/api/available-slots?date=${date.toISOString()}`)
            .then(res => res.json())
            .then(data => setAvailableSlots(data.slots || []))
            .finally(() => setLoadingSlots(false));
    };

    const handleReschedule = async () => {
        if (!selectedTime) return;
        setRescheduling(true);
        setError(null);
        try {
            const res = await fetch(`/api/bookings/${bookingId}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    date: selectedDate,
                    startTime: selectedTime
                })
            });
            const data = await res.json();
            if (res.ok) {
                setSuccess(true);
                setBooking(data);
            } else {
                setError(data.error || "Failed to reschedule");
            }
        } catch (err) {
            setError("Failed to process your request. Please try again.");
        } finally {
            setRescheduling(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <Loader2 className="animate-spin text-accent" size={40} />
            </div>
        );
    }

    if (error && !booking) {
        return (
            <div className="min-h-screen bg-background pt-32 px-4">
                <div className="max-w-md mx-auto luxury-card p-12 text-center">
                    <AlertCircle className="text-red-500 mx-auto mb-4" size={48} />
                    <h2 className="text-2xl font-bold mb-2">Booking Not Found</h2>
                    <p className="text-muted-foreground mb-8">{error}</p>
                    <Link href="/book" className="bg-accent text-white px-8 py-3 rounded-full font-bold">
                        Go to Booking
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-background pt-24 pb-12">
            <Navbar />

            <div className="max-w-4xl mx-auto px-4">
                <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-accent mb-8 transition-colors">
                    <ArrowLeft size={16} /> Back to Home
                </Link>

                {success ? (
                    <div className="luxury-card p-12 text-center animate-in zoom-in-95 duration-500">
                        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircle2 size={40} />
                        </div>
                        <h2 className="text-3xl font-serif font-bold mb-4">Rescheduled Successfully!</h2>
                        <p className="text-accent/60 mb-8 leading-relaxed">
                            Your appointment for <strong className="text-accent font-serif tracking-widest uppercase text-xs">{booking.service.name}</strong> has been moved to <br />
                            <span className="text-accent font-bold text-lg">{format(new Date(booking.date), "PPPP")} at {booking.startTime}</span>
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/" className="bg-accent/10 text-accent px-8 py-3 rounded-full font-bold hover:bg-accent/20 transition-all">
                                Done
                            </Link>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Current Booking Info */}
                        <div className="lg:col-span-1 space-y-6">
                            <div className="luxury-card p-6 border-accent/20">
                                <h3 className="text-lg font-bold mb-4">Current Booking</h3>
                                <div className="space-y-4 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-foreground/40">ID</span>
                                        <span className="font-mono font-bold text-accent">{booking.bookingId}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-foreground/40">Service</span>
                                        <span className="font-bold">{booking.service.name}</span>
                                    </div>
                                    <div className="pt-4 border-t border-accent/10">
                                        <div className="flex items-center gap-2 text-accent mb-1">
                                            <CalendarCheck size={14} />
                                            <span className="font-bold">{format(new Date(booking.date), "PPP")}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-accent">
                                            <Clock size={14} />
                                            <span className="font-bold">{booking.startTime}</span>
                                        </div>
                                    </div>
                                    <div className="pt-4 border-t border-accent/10 text-right">
                                        <div className="px-3 py-1 bg-accent/20 text-accent rounded-full text-[10px] font-bold uppercase inline-block border border-accent/10">
                                            {booking.status}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-accent text-background p-4 rounded-2xl">
                                <div className="flex gap-2 mb-1">
                                    <AlertCircle size={16} />
                                    <span className="text-xs font-bold uppercase">Reschedule Policy</span>
                                </div>
                                <p className="text-[10px] leading-relaxed opacity-80">
                                    Select a new slot on the right to reschedule.
                                    Changes are only allowed up to the time specified by the salon’s policy.
                                </p>
                            </div>
                        </div>

                        {/* Reschedule Interface */}
                        <div className="lg:col-span-2">
                            <div className="luxury-card p-8 md:p-10">
                                <h2 className="text-2xl font-serif font-bold mb-6 flex items-center gap-2">
                                    <RefreshCw className="text-accent" size={24} /> Reschedule Appointment
                                </h2>

                                {error && (
                                    <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm flex items-start gap-3">
                                        <AlertCircle size={18} className="shrink-0 mt-0.5" />
                                        <span>{error}</span>
                                    </div>
                                )}

                                <div className="space-y-8">
                                    {/* Date Selector */}
                                    <div>
                                        <h4 className="text-xs font-bold uppercase text-muted-foreground mb-4 flex items-center gap-2">
                                            <CalendarIcon size={14} /> 1. Select New Date
                                        </h4>
                                        <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar">
                                            {[...Array(14)].map((_, i) => {
                                                const date = addDays(startOfToday(), i);
                                                const isSelected = isSameDay(selectedDate, date);
                                                return (
                                                    <button
                                                        key={i}
                                                        onClick={() => setSelectedDate(date)}
                                                        className={cn(
                                                            "flex-none flex flex-col items-center p-3 rounded-xl border-2 transition-all min-w-[70px]",
                                                            isSelected
                                                                ? "border-accent bg-accent text-background shadow-md shadow-accent/20"
                                                                : "border-accent/10 hover:border-accent/20"
                                                        )}
                                                    >
                                                        <span className="text-[10px] uppercase font-bold">{format(date, "EEE")}</span>
                                                        <span className="text-lg font-bold">{format(date, "d")}</span>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    {/* Time Selector */}
                                    <div>
                                        <h4 className="text-xs font-bold uppercase text-foreground/40 mb-4 flex items-center gap-2">
                                            <Clock size={14} /> 2. Select New Time
                                        </h4>
                                        {loadingSlots ? (
                                            <div className="flex justify-center py-8"><Loader2 className="animate-spin text-accent" /></div>
                                        ) : availableSlots.length > 0 ? (
                                            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                                                {availableSlots.map((time) => (
                                                    <button
                                                        key={time}
                                                        onClick={() => setSelectedTime(time)}
                                                        className={cn(
                                                            "py-3 rounded-xl border-2 text-sm font-bold transition-all text-center",
                                                            selectedTime === time
                                                                ? "border-accent bg-accent text-background shadow-md"
                                                                : "border-accent/10 hover:border-accent/20"
                                                        )}
                                                    >
                                                        {time}
                                                    </button>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="text-center py-8 text-foreground/30 bg-background/40 rounded-2xl border border-dashed border-accent/20">
                                                No slots available for this day.
                                            </div>
                                        )}
                                    </div>

                                    <div className="pt-6 border-t border-accent/10">
                                        <button
                                            disabled={!selectedTime || rescheduling}
                                            onClick={handleReschedule}
                                            className="w-full bg-accent text-background py-4 rounded-full text-lg font-bold shadow-xl shadow-black/20 hover:scale-[1.02] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                                        >
                                            {rescheduling ? <Loader2 className="animate-spin" /> : "Confirm New Schedule"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}
