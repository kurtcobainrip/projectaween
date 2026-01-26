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
    Loader2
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
    const [loading, setLoading] = useState(true);

    // Selection State
    const [selectedService, setSelectedService] = useState<Service | null>(null);
    const [selectedDate, setSelectedDate] = useState<Date>(startOfToday());
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [customerInfo, setCustomerInfo] = useState({
        name: "",
        email: "",
        phone: "",
        notes: ""
    });

    useEffect(() => {
        fetch("/api/services")
            .then(res => res.json())
            .then(data => {
                setServices(data);
                setLoading(false);
            });
    }, []);

    const timeSlots = [
        "10:00", "11:00", "12:00", "13:00", "14:00",
        "15:00", "16:00", "17:00", "18:00", "19:00"
    ];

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
                <div className="flex justify-between items-center mb-12">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="flex items-center">
                            <div className={cn(
                                "w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all",
                                step >= i ? "bg-accent text-white" : "bg-muted text-muted-foreground"
                            )}>
                                {step > i ? <Check size={20} /> : i}
                            </div>
                            {i < 4 && (
                                <div className={cn(
                                    "w-12 h-0.5 mx-2 bg-muted",
                                    step > i && "bg-accent"
                                )} />
                            )}
                        </div>
                    ))}
                </div>

                {/* Step Content */}
                <div className="luxury-card p-8 md:p-12 mb-8">
                    {step === 1 && (
                        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <h2 className="text-3xl font-serif font-bold mb-8">Select a Service</h2>
                            {loading ? (
                                <div className="flex justify-center py-20"><Loader2 className="animate-spin text-accent" /></div>
                            ) : (
                                <div className="space-y-4">
                                    {services.map((service) => (
                                        <button
                                            key={service.id}
                                            onClick={() => { setSelectedService(service); nextStep(); }}
                                            className={cn(
                                                "w-full text-left p-6 rounded-xl border-2 transition-all flex items-center justify-between group",
                                                selectedService?.id === service.id
                                                    ? "border-accent bg-accent/5 shadow-md"
                                                    : "border-muted hover:border-accent/40"
                                            )}
                                        >
                                            <div>
                                                <h3 className="text-xl font-bold mb-1">{service.name}</h3>
                                                <p className="text-sm text-muted-foreground">{service.description}</p>
                                                <div className="flex items-center gap-4 mt-2">
                                                    <span className="flex items-center gap-1 text-xs font-semibold text-accent">
                                                        <Clock size={14} /> {service.duration} mins
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="text-xl font-bold text-accent">
                                                RM {service.price}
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
                                                        "flex flex-col items-center p-3 rounded-lg border-2 transition-all",
                                                        isSameDay(selectedDate, date)
                                                            ? "border-accent bg-accent text-white"
                                                            : "border-muted hover:border-accent/20"
                                                    )}
                                                >
                                                    <span className="text-[10px] uppercase">{format(date, "EEE")}</span>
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
                                    <div className="grid grid-cols-3 gap-3">
                                        {timeSlots.map((time) => (
                                            <button
                                                key={time}
                                                onClick={() => setSelectedTime(time)}
                                                className={cn(
                                                    "py-3 rounded-lg border-2 text-sm font-semibold transition-all text-center",
                                                    selectedTime === time
                                                        ? "border-accent bg-accent text-white"
                                                        : "border-muted hover:border-accent/20"
                                                )}
                                            >
                                                {time}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-between mt-12">
                                <button onClick={prevStep} className="px-8 py-3 rounded-full border-2 border-muted hover:bg-muted font-bold transition-all">Back</button>
                                <button
                                    disabled={!selectedTime}
                                    onClick={nextStep}
                                    className="px-8 py-3 rounded-full bg-accent text-white font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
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
                                    <label className="block text-sm font-bold mb-2">Full Name</label>
                                    <input
                                        type="text"
                                        className="w-full p-4 rounded-xl border-2 border-muted focus:border-accent outline-none"
                                        placeholder="E.g. Siti Aminah"
                                        value={customerInfo.name}
                                        onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-bold mb-2">Email Address</label>
                                        <input
                                            type="email"
                                            className="w-full p-4 rounded-xl border-2 border-muted focus:border-accent outline-none"
                                            placeholder="email@example.com"
                                            value={customerInfo.email}
                                            onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold mb-2">Phone Number (WhatsApp)</label>
                                        <input
                                            type="tel"
                                            className="w-full p-4 rounded-xl border-2 border-muted focus:border-accent outline-none"
                                            placeholder="+6012-345 6789"
                                            value={customerInfo.phone}
                                            onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2">Special Notes (Optional)</label>
                                    <textarea
                                        className="w-full p-4 rounded-xl border-2 border-muted focus:border-accent outline-none h-32"
                                        placeholder="Any preferences or allergies?"
                                        value={customerInfo.notes}
                                        onChange={(e) => setCustomerInfo({ ...customerInfo, notes: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="flex justify-between mt-12">
                                <button onClick={prevStep} className="px-8 py-3 rounded-full border-2 border-muted hover:bg-muted font-bold transition-all">Back</button>
                                <button
                                    disabled={!customerInfo.name || !customerInfo.email || !customerInfo.phone}
                                    onClick={nextStep}
                                    className="px-8 py-3 rounded-full bg-accent text-white font-bold disabled:opacity-50 hover:shadow-lg transition-all"
                                >
                                    Review Booking
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 4 && (
                        <div className="animate-in fade-in zoom-in-95 duration-500">
                            <h2 className="text-3xl font-serif font-bold mb-8 text-center">Review & Pay</h2>
                            <div className="bg-muted/30 p-8 rounded-2xl space-y-4 mb-8">
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Service</span>
                                    <span className="font-bold">{selectedService?.name}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Date</span>
                                    <span className="font-bold">{format(selectedDate, "PPPP")}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Time</span>
                                    <span className="font-bold">{selectedTime}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Customer</span>
                                    <span className="font-bold">{customerInfo.name}</span>
                                </div>
                                <div className="border-t border-muted pt-4 flex justify-between items-center">
                                    <span className="text-lg font-bold">Total Amount</span>
                                    <span className="text-2xl font-bold text-accent">RM {selectedService?.price.toFixed(2)}</span>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <button
                                    onClick={handleBooking}
                                    className="w-full bg-accent text-white py-5 rounded-full text-xl font-bold shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                                >
                                    Pay Now via Billplz
                                </button>
                                <p className="text-center text-xs text-muted-foreground">
                                    Secure payment via FPX & DuitNow. You will be redirected to Billplz.
                                </p>
                            </div>

                            <div className="flex justify-center mt-8">
                                <button onClick={prevStep} className="text-muted-foreground hover:text-foreground font-semibold flex items-center gap-1">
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
