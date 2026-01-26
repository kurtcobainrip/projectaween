"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import Navbar from "@/components/Navbar";
import { CheckCircle2, XCircle, Clock, MapPin, Phone, Calendar as CalendarIcon, Loader2 } from "lucide-react";
import Link from "next/link";

function ConfirmationContent() {
    const searchParams = useSearchParams();
    const bookingId = searchParams.get("bookingId");
    const [booking, setBooking] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (bookingId) {
            fetch(`/api/bookings/${bookingId}`)
                .then(res => res.json())
                .then(data => {
                    setBooking(data);
                    setLoading(false);
                });
        }
    }, [bookingId]);

    if (loading) return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-accent" /></div>;

    const isSuccess = booking?.status === "PAID" || booking?.status === "PENDING"; // Show pending if webhook hasn't fired yet

    return (
        <div className="max-w-xl mx-auto px-4 animate-in fade-in zoom-in-95 duration-500">
            <div className="luxury-card p-10 text-center">
                {isSuccess ? (
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 size={40} />
                    </div>
                ) : (
                    <div className="w-20 h-20 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <XCircle size={40} />
                    </div>
                )}

                <h2 className="text-3xl font-serif font-bold mb-2">
                    {isSuccess ? "Booking Confirmed!" : "Payment Failed"}
                </h2>
                <p className="text-muted-foreground mb-8">
                    {isSuccess
                        ? "Thank you for choosing Lashes by Ween. Your appointment is secured."
                        : "There was an issue with your payment. Please try again or contact us."}
                </p>

                <div className="bg-muted/30 rounded-2xl p-6 text-left space-y-4 mb-8">
                    <div className="flex justify-between border-b border-muted pb-4">
                        <span className="text-sm text-muted-foreground">Booking ID</span>
                        <span className="font-bold text-accent">{booking?.bookingId}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-accent"><CalendarIcon size={16} /></div>
                        <div>
                            <p className="text-xs text-muted-foreground">Date & Time</p>
                            <p className="font-bold">{booking?.date ? new Date(booking.date).toLocaleDateString() : "TBD"} at {booking?.startTime}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-accent"><MapPin size={16} /></div>
                        <div>
                            <p className="text-xs text-muted-foreground">Location</p>
                            <p className="font-bold">Bangsar, Kuala Lumpur</p>
                        </div>
                    </div>
                </div>

                <div className="space-y-4">
                    <Link
                        href="/"
                        className="block w-full bg-accent text-white py-4 rounded-full font-bold shadow-lg hover:bg-opacity-90 transition-all"
                    >
                        Back to Home
                    </Link>
                    <button className="flex items-center justify-center gap-2 text-sm font-semibold text-muted-foreground hover:text-accent mx-auto">
                        <Phone size={16} /> Need help? WhatsApp Us
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function ConfirmationPage() {
    return (
        <main className="min-h-screen bg-background pt-32 pb-12 font-sans">
            <Navbar />
            <Suspense fallback={<div className="flex justify-center py-20"><Loader2 className="animate-spin text-accent" /></div>}>
                <ConfirmationContent />
            </Suspense>
        </main>
    );
}
