"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { Sparkles, Clock, ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";

interface Service {
    id: string;
    name: string;
    description: string | null;
    price: number | string;
    duration: number;
    category: string | null;
}

export default function ServicesPage() {
    const [services, setServices] = useState<Service[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/services")
            .then(res => res.json())
            .then(data => {
                setServices(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    // Group services by category if available, otherwise just show all
    const categories = Array.from(new Set(services.map(s => s.category || "Main Services")));

    return (
        <main className="min-h-screen bg-background font-sans pt-32 pb-20">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-[0.2em] uppercase text-accent bg-accent/5 rounded-full">
                        Treatment Menu
                    </span>
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
                        Our Signature Services
                    </h1>
                    <p className="text-foreground/70 max-w-2xl mx-auto text-lg font-light leading-relaxed">
                        Indulge in our range of luxury eyelash treatments, meticulously crafted to enhance your natural beauty and boost your confidence.
                    </p>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-40">
                        <Loader2 className="animate-spin text-accent mb-4" size={40} />
                        <p className="text-foreground/50 font-medium">Curating our menu...</p>
                    </div>
                ) : services.length > 0 ? (
                    <div className="space-y-20">
                        {categories.map(category => (
                            <div key={category} className="space-y-8">
                                <div className="flex items-center gap-4">
                                    <h2 className="text-2xl font-serif font-bold text-accent whitespace-nowrap">{category}</h2>
                                    <div className="h-px bg-accent/10 w-full" />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {services
                                        .filter(s => (s.category || "Main Services") === category)
                                        .map((service) => (
                                            <div key={service.id} className="luxury-card p-8 group flex flex-col h-full bg-white/50">
                                                <div className="mb-6 w-12 h-12 bg-accent/5 rounded-full flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300">
                                                    <Sparkles size={24} />
                                                </div>
                                                <h3 className="text-2xl font-serif font-bold mb-3 text-foreground">{service.name}</h3>
                                                <p className="text-foreground/60 mb-8 flex-grow font-light leading-relaxed text-sm">
                                                    {service.description || "A custom-tailored lash experience designed to perfectly complement your unique facial features and style."}
                                                </p>
                                                <div className="flex items-center justify-between pt-6 border-t border-accent/5">
                                                    <div className="flex flex-col">
                                                        <span className="text-xs text-foreground/40 uppercase tracking-widest font-bold mb-1">Price from</span>
                                                        <span className="text-2xl font-bold text-accent">RM {Number(service.price).toFixed(2)}</span>
                                                    </div>
                                                    <div className="flex items-center text-xs text-foreground/50 font-medium bg-secondary/50 px-3 py-1.5 rounded-full gap-1.5">
                                                        <Clock size={14} className="text-accent" /> {service.duration} min
                                                    </div>
                                                </div>
                                                <Link
                                                    href={`/book?service=${service.id}`}
                                                    className="mt-6 w-full py-3 bg-accent text-white rounded-xl text-center font-bold text-sm shadow-lg shadow-accent/10 hover:scale-[1.02] transition-transform active:scale-95"
                                                >
                                                    Select Treatment
                                                </Link>
                                            </div>
                                        ))}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-40 bg-secondary rounded-[3rem] border border-accent/5">
                        <Sparkles className="text-accent/20 mx-auto mb-6" size={48} />
                        <h3 className="text-2xl font-serif font-bold text-foreground mb-4">Our menu is coming soon</h3>
                        <p className="text-foreground/60 max-w-md mx-auto">We're perfecting our range of signature services. Please check back shortly or contact us directly to book.</p>
                    </div>
                )}
            </div>

            {/* Floating Booking CTA for Services Page */}
            <div className="mt-32 max-w-5xl mx-auto px-4">
                <div className="bg-accent rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl opacity-20" />
                    <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-8 relative z-10">
                        Not sure which set to choose?
                    </h2>
                    <p className="text-white/80 text-lg mb-12 max-w-2xl mx-auto relative z-10 font-light">
                        Our master artists are here to help you select the perfect look during your consultation.
                    </p>
                    <Link
                        href="/book"
                        className="inline-block bg-white text-accent px-12 py-5 rounded-full text-xl font-bold shadow-xl hover:scale-105 transition-transform relative z-10"
                    >
                        Book a Consultation
                    </Link>
                </div>
            </div>
        </main>
    );
}
