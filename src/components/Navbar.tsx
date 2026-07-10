"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X, Scissors } from "lucide-react";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const [logoError, setLogoError] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "glass py-3 shadow-sm" : "bg-transparent py-5"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    <Link href="/" className="flex items-center space-x-3 group">
                        <div className="relative w-12 h-12 overflow-hidden rounded-full border border-accent/20 bg-accent/5 shadow-inner">
                            {!logoError ? (
                                <Image
                                    src="/logo.png"
                                    alt="Lashes by Ween"
                                    fill
                                    className="object-cover"
                                    onError={() => setLogoError(true)}
                                />
                            ) : (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <Scissors className="text-accent" size={24} />
                                </div>
                            )}
                        </div>
                        <span className="text-2xl font-serif font-bold text-accent tracking-tighter">
                            Lashes by Ween
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link href="/" className="text-sm font-medium hover:text-accent transition-colors">
                            Home
                        </Link>
                        <Link href="/services" className="text-sm font-medium hover:text-accent transition-colors">
                            Services
                        </Link>
                        <Link href="/gallery" className="text-sm font-medium hover:text-accent transition-colors">
                            Gallery
                        </Link>
                        <Link
                            href="/book"
                            className="bg-accent text-background px-6 py-2.5 rounded-full text-sm font-bold hover:bg-white transition-all shadow-lg hover:shadow-accent/20"
                        >
                            Book Now
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="p-2 text-foreground"
                        >
                            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden glass absolute top-full left-0 right-0 p-4 border-t border-white/20 animate-in slide-in-from-top duration-300">
                    <div className="flex flex-col space-y-4 text-center">
                        <Link
                            href="/"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-lg font-medium py-2"
                        >
                            Home
                        </Link>
                        <Link
                            href="/services"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-lg font-medium py-2"
                        >
                            Services
                        </Link>
                        <Link
                            href="/gallery"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-lg font-medium py-2"
                        >
                            Gallery
                        </Link>
                        <Link
                            href="/book"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="bg-accent text-background px-6 py-3 rounded-full text-lg font-bold"
                        >
                            Book Now
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
}
