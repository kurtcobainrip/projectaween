"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import {
    Check,
    ChevronRight,
    ChevronLeft,
    Clock,
    Calendar as CalendarIcon,
    User,
    CreditCard,
    CheckCircle2,
    Loader2,
    ShieldAlert
} from "lucide-react";
import { format, addDays, startOfToday, isSameDay, isAfter, parseISO } from "date-fns";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface Service {
    id: string;
    name: string;
    description: string;
    price: number;
    duration: number;
}

export default function BookPage() {
    const [step, setStep] = useState(1);
    const [services, setServices] = useState<Service[]>([]);
    const [availableSlots, setAvailableSlots] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);
    const [loadingSlots, setLoadingSlots] = useState(false);
    const [settings, setSettings] = useState<any>({});

    // Selection State
    const [selectedService, setSelectedService] = useState<Service | null>(null);
    const [selectedDate, setSelectedDate] = useState<Date>(startOfToday());
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [policyAccepted, setPolicyAccepted] = useState(false);
    const [customerInfo, setCustomerInfo] = useState({
        name: "",
        email: "",
        phone: "",
        notes: ""
    });

    useEffect(() => {
        fetch("/api/services").then(res => res.json()).then(setServices).finally(() => setLoading(false));
        fetch("/api/settings").then(res => res.json()).then(setSettings);
    }, []);

    useEffect(() => {
        if (selectedDate) {
            fetchSlots();
        }
    }, [selectedDate]);

    const fetchSlots = () => {
        setLoadingSlots(true);
        setSelectedTime(null);
        fetch(`/api/available-slots?date=${selectedDate.toISOString()}`)
            .then(res => res.json())
            .then(data => setAvailableSlots(data.slots || []))
            .finally(() => setLoadingSlots(false));
    };

    const nextStep = () => setStep(s => s + 1);
    const prevStep = () => setStep(s => s - 1);

    const handleBooking = async () => {
        try {
            setLoading(true);
            const res = await fetch("/api/bookings", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    serviceId: selectedService?.id,
                    date: selectedDate,
                    time: selectedTime,
                    policyAccepted,
                    customerInfo
                })
            });

            const data = await res.json();
            if (data.checkoutUrl) {
                window.location.href = data.checkoutUrl;
            } else {
                alert("Error: " + data.error);
                setLoading(false);
            }
        } catch (err) {
            console.error(err);
            alert("Something went wrong. Please try again.");
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-background pt-24 pb-12">
            <Navbar />

            <div className="max-w-4xl mx-auto px-4">
                {/* Step Progress */}
                <div className="flex justify-between items-center mb-12 px-6">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="flex items-center">
                            <div className={cn(
                                "w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all shadow-lg",
                                step >= i ? "bg-accent text-background shadow-accent/20" : "bg-primary text-foreground/30 border border-accent/10"
                            )}>
                                {step > i ? <Check size={20} /> : i}
                            </div>
                            {i < 4 && (
                                <div className={cn(
                                    "w-12 h-0.5 mx-2 bg-accent/10",
                                    step > i && "bg-accent/40"
                                )} />
                            )}
                        </div>
                    ))}
                </div>

                {/* Step Content */}
                <div className="luxury-card p-8 md:p-12 mb-8">
                    {step === 1 && (
                        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <h2 className="text-3xl font-serif font-bold mb-2">Select a Service</h2>
                            <p className="text-muted-foreground mb-8 text-sm">Pick the perfect treatment for your lashes.</p>
                            {loading ? (
                                <div className="flex justify-center py-20"><Loader2 className="animate-spin text-accent" /></div>
                            ) : (
                                <div className="space-y-4">
                                    {services.map((service) => (
                                        <button
                                            key={service.id}
                                            onClick={() => { setSelectedService(service); nextStep(); }}
                                            className={cn(
                                                "w-full text-left p-6 rounded-2xl border-2 transition-all flex items-center justify-between group",
                                                selectedService?.id === service.id
                                                    ? "border-accent bg-accent/5 shadow-md"
                                                    : "border-accent/10 hover:border-accent/40"
                                            )}
                                        >
                                            <div>
                                                <h3 className="text-xl font-bold mb-1">{service.name}</h3>
                                                <p className="text-sm text-foreground/50 line-clamp-2 font-light">{service.description}</p>
                                                <div className="flex items-center gap-4 mt-2">
                                                    <span className="flex items-center gap-1 text-xs font-semibold text-accent bg-accent/10 px-2 py-1 rounded">
                                                        <Clock size={14} /> {service.duration} mins
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="text-xl font-bold text-accent">
                                                RM {Number(service.price).toFixed(2)}
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {step === 2 && (
                        <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                            <h2 className="text-3xl font-serif font-bold mb-8">Choose Date & Time</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                {/* Date Grid */}
                                <div>
                                    <h4 className="font-bold mb-4 flex items-center gap-2">
                                        <CalendarIcon size={18} className="text-accent" /> Select Date
                                    </h4>
                                    <div className="grid grid-cols-4 gap-2">
                                        {[...Array(12)].map((_, i) => {
                                            const date = addDays(startOfToday(), i);
                                            return (
                                                <button
                                                    key={i}
                                                    onClick={() => setSelectedDate(date)}
                                                    className={cn(
                                                        "flex flex-col items-center p-3 rounded-xl border-2 transition-all",
                                                        isSameDay(selectedDate, date)
                                                            ? "border-accent bg-accent text-background shadow-lg"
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

                                {/* Time Grid */}
                                <div>
                                    <h4 className="font-bold mb-4 flex items-center gap-2">
                                        <Clock size={18} className="text-accent" /> Select Time
                                    </h4>
                                    {loadingSlots ? (
                                        <div className="flex justify-center pt-8"><Loader2 className="animate-spin text-accent" /></div>
                                    ) : availableSlots.length > 0 ? (
                                        <div className="grid grid-cols-3 gap-3">
                                            {availableSlots.map((time) => (
                                                <button
                                                    key={time}
                                                    onClick={() => setSelectedTime(time)}
                                                    className={cn(
                                                        "py-3 rounded-xl border-2 text-sm font-bold transition-all text-center",
                                                        selectedTime === time
                                                            ? "border-accent bg-accent text-background shadow-lg"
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
                            </div>

                            <div className="flex justify-between mt-12">
                                <button onClick={prevStep} className="px-8 py-3 rounded-full border border-accent/20 text-foreground/60 font-bold transition-all hover:bg-accent/5">Back</button>
                                <button
                                    disabled={!selectedTime}
                                    onClick={nextStep}
                                    className="px-8 py-3 rounded-full bg-accent text-background font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
                                >
                                    Confirm Slot
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                            <h2 className="text-3xl font-serif font-bold mb-8">Your Details</h2>
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-xs font-bold uppercase text-foreground/40 mb-1">Full Name</label>
                                    <input
                                        type="text"
                                        className="w-full p-4 rounded-xl border border-accent/10 bg-background/50 focus:border-accent outline-none font-medium placeholder:text-foreground/20 text-foreground"
                                        placeholder="E.g. Siti Aminah"
                                        value={customerInfo.name}
                                        onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-xs font-bold uppercase text-foreground/40 mb-1">Email Address (Optional)</label>
                                        <input
                                            type="email"
                                            className="w-full p-4 rounded-xl border border-accent/10 bg-background/50 focus:border-accent outline-none font-medium placeholder:text-foreground/20 text-foreground"
                                            placeholder="email@example.com"
                                            value={customerInfo.email}
                                            onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold uppercase text-foreground/40 mb-1">Phone Number (WhatsApp)</label>
                                        <input
                                            type="tel"
                                            className="w-full p-4 rounded-xl border border-accent/10 bg-background/50 focus:border-accent outline-none font-medium placeholder:text-foreground/20 text-foreground"
                                            placeholder="+6012-345 6789"
                                            value={customerInfo.phone}
                                            onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase text-foreground/40 mb-1">Special Notes (Optional)</label>
                                    <textarea
                                        className="w-full p-4 rounded-xl border border-accent/10 bg-background/50 focus:border-accent outline-none h-32 font-medium placeholder:text-foreground/20 text-foreground"
                                        placeholder="Any preferences or allergies?"
                                        value={customerInfo.notes}
                                        onChange={(e) => setCustomerInfo({ ...customerInfo, notes: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="flex justify-between mt-12">
                                <button onClick={prevStep} className="px-8 py-3 rounded-full border border-accent/20 text-foreground/60 font-bold transition-all hover:bg-accent/5">Back</button>
                                <button
                                    disabled={!customerInfo.name || !customerInfo.phone}
                                    onClick={nextStep}
                                    className="px-8 py-3 rounded-full bg-accent text-background font-bold disabled:opacity-50 hover:shadow-lg transition-all"
                                >
                                    Review Booking
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 4 && (
                        <div className="animate-in fade-in zoom-in-95 duration-500">
                            <h2 className="text-3xl font-serif font-bold mb-8 text-center text-accent">Review & Confirm</h2>
                            <div className="bg-background/40 p-8 rounded-3xl space-y-4 mb-8 border border-accent/10">
                                <div className="flex justify-between">
                                    <span className="text-foreground/40 font-medium text-sm uppercase tracking-wider">Service</span>
                                    <span className="font-bold text-foreground">{selectedService?.name}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-foreground/40 font-medium text-sm uppercase tracking-wider">Date</span>
                                    <span className="font-bold text-foreground">{format(selectedDate, "PPPP")}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-foreground/40 font-medium text-sm uppercase tracking-wider">Time</span>
                                    <span className="font-black text-accent text-lg">@{selectedTime}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-foreground/40 font-medium text-sm uppercase tracking-wider">Customer</span>
                                    <span className="font-bold text-foreground">{customerInfo.name}</span>
                                </div>
                                <div className="border-t border-accent/10 pt-4 flex justify-between items-center">
                                    <span className="text-lg font-black text-foreground/80 uppercase tracking-tighter">Total Amount</span>
                                    <span className="text-3xl font-black text-accent">RM {Number(selectedService?.price).toFixed(2)}</span>
                                </div>
                            </div>

                            {/* Policy Agreement */}
                            <div className="mb-8 p-6 bg-accent text-background rounded-2xl flex gap-4 shadow-xl">
                                <div className="pt-1"><ShieldAlert size={20} /></div>
                                <div>
                                    <h4 className="text-sm font-black uppercase tracking-widest mb-2 underline decoration-2 underline-offset-4">Booking Policy</h4>
                                    <p className="text-xs mb-4 whitespace-pre-line leading-relaxed opacity-90 font-medium">
                                        {settings.policy_text || "I agree to the terms and conditions."}
                                    </p>
                                    <label className="flex items-center gap-3 cursor-pointer group">
                                        <input
                                            type="checkbox"
                                            checked={policyAccepted}
                                            onChange={(e) => setPolicyAccepted(e.target.checked)}
                                            className="w-5 h-5 rounded border-2 border-background bg-transparent checked:bg-background transition-all"
                                        />
                                        <span className="text-xs font-black uppercase tracking-tight group-hover:underline">I HAVE READ AND AGREE TO THE POLICY</span>
                                    </label>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <button
                                    onClick={handleBooking}
                                    disabled={!policyAccepted || loading}
                                    className="w-full bg-accent text-background py-5 rounded-full text-xl font-black shadow-2xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:grayscale"
                                >
                                    {loading ? <Loader2 className="animate-spin" /> : "Proceed to Payment"}
                                </button>
                                <p className="text-center text-[10px] text-foreground/30 uppercase tracking-[0.2em]">
                                    Secure payment via Billplz (FPX & DuitNow).
                                </p>
                            </div>

                            <div className="flex justify-center mt-8">
                                <button onClick={prevStep} className="text-slate-400 hover:text-slate-600 font-semibold flex items-center gap-1 transition-colors">
                                    <ChevronLeft size={16} /> Edit Details
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
