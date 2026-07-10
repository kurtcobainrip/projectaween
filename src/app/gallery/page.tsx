"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import { Loader2, Camera, Filter } from "lucide-react";

interface GalleryImage {
    id: string;
    url: string;
    caption: string | null;
    category: string | null;
}

const LASH_TYPES = [
    "All",
    "Classic",
    "Hybrid",
    "Volume",
    "Mega Volume",
    "Wispy",
    "Cat Eye",
    "General"
];

export default function GalleryPage() {
    const [images, setImages] = useState<GalleryImage[]>([]);
    const [filteredImages, setFilteredImages] = useState<GalleryImage[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeFilter, setActiveFilter] = useState("All");

    useEffect(() => {
        fetch("/api/gallery")
            .then(res => res.json())
            .then(data => {
                setImages(data);
                setFilteredImages(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    useEffect(() => {
        if (activeFilter === "All") {
            setFilteredImages(images);
        } else {
            setFilteredImages(images.filter(img => img.category === activeFilter));
        }
    }, [activeFilter, images]);

    return (
        <main className="min-h-screen bg-background font-sans pt-32 pb-20">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-[0.2em] uppercase text-accent bg-accent/5 rounded-full">
                        Portfolio
                    </span>
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
                        Our Lash Gallery
                    </h1>
                    <p className="text-foreground/70 max-w-2xl mx-auto text-lg font-light leading-relaxed">
                        Explore our portfolio of stunning eyelash transformations. Each set is custom-designed to enhance the natural beauty of our clients.
                    </p>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap justify-center gap-2 mb-12">
                    {LASH_TYPES.map(filter => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${activeFilter === filter
                                ? "bg-accent text-white shadow-lg shadow-accent/25 scale-105"
                                : "bg-secondary text-foreground hover:bg-white border border-accent/10"
                                }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                {/* Gallery Grid */}
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-40">
                        <Loader2 className="animate-spin text-accent mb-4" size={40} />
                        <p className="text-slate-400 font-medium">Loading our masterpieces...</p>
                    </div>
                ) : filteredImages.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredImages.map((img, idx) => (
                            <div
                                key={img.id}
                                className="group relative aspect-square rounded-3xl overflow-hidden bg-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 animate-in fade-in zoom-in-95"
                                style={{ animationDelay: `${idx * 50}ms`, animationFillMode: 'both' }}
                            >
                                <Image
                                    src={img.url}
                                    alt={img.caption || "Lash Art"}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />

                                {/* Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6">
                                    <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                        <span className="text-[10px] font-bold tracking-[0.1em] uppercase text-accent mb-2 block">
                                            {img.category || "General"}
                                        </span>
                                        <p className="text-white text-sm font-medium leading-tight">
                                            {img.caption || "Stunning Lash Transformation"}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-40 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
                        <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                            <Camera className="text-slate-300" size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-slate-800 mb-2">No photos found</h3>
                        <p className="text-slate-500">We haven't added any photos for "{activeFilter}" category yet.</p>
                        <button
                            onClick={() => setActiveFilter("All")}
                            className="mt-6 text-accent font-bold hover:underline"
                        >
                            View all photos
                        </button>
                    </div>
                )}
            </div>

            {/* CTA Section */}
            <section className="mt-32 max-w-5xl mx-auto px-4">
                <div className="bg-accent rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-black/10 rounded-full blur-3xl" />

                    <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-8 relative z-10">
                        Love what you see?
                    </h2>
                    <p className="text-white/80 text-lg mb-12 max-w-2xl mx-auto relative z-10">
                        Book your appointment today and let our master artists create the perfect look for your eyes.
                    </p>
                    <a
                        href="/book"
                        className="inline-block bg-white text-accent px-12 py-5 rounded-full text-xl font-bold shadow-xl hover:scale-105 transition-transform relative z-10"
                    >
                        Book Your Transformation
                    </a>
                </div>
            </section>
        </main>
    );
}
