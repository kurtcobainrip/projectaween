"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { ArrowRight, Star, Clock, Sparkles, Instagram, Facebook, Phone, CalendarCheck, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";

export default function Home() {
  const [gallery, setGallery] = useState([]);
  const [services, setServices] = useState([]);
  const [settings, setSettings] = useState<any>({
    working_hours: {},
    business_about: "Premium eyelash studio dedicated to providing high-quality lash extensions and lash care in a luxury environment.",
    contact_address: "Lot 10.01, Telawi 2, Bangsar, 59100 Kuala Lumpur",
    contact_phone: "+60 12-345 6789",
    contact_email: "hello@lashesbyween.com.my",
    instagram_url: "#",
    facebook_url: "#",
    tiktok_url: "#",
    stat_clients: "2,000+",
    stat_quality: "Premium",
    stat_experience: "7+",
    stat_satisfaction: "100%",
  });

  useEffect(() => {
    fetch("/api/gallery").then(res => res.json()).then(setGallery);
    fetch("/api/services").then(res => res.json()).then(setServices);
    fetch("/api/settings").then(res => res.json()).then(data => {
      if (data.working_hours && typeof data.working_hours === 'string') {
        data.working_hours = JSON.parse(data.working_hours);
      }
      setSettings((prev: any) => ({ ...prev, ...data }));
    });
  }, []);

  return (
    <main className="min-h-screen bg-[#4a1c1d] font-sans text-[#f4f2eb]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#4a1c1d]">
        <div className="absolute inset-0 z-0 opacity-40">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent/5 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-[0.2em] uppercase text-accent bg-accent/10 rounded-full backdrop-blur-md border border-accent/20 animate-fade-in">
            Luxury Eyelash Experience
          </span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-foreground mb-6 leading-tight">
            Elevate Your <br />
            <span className="italic text-accent">Natural Beauty</span>
          </h1>
          <p className="text-xl text-foreground/70 mb-10 max-w-2xl mx-auto font-light">
            Professional eyelash extensions tailored to your unique style. Experience the art of lash mastery at Lashes by Ween.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/book"
              className="bg-accent text-background px-10 py-4 rounded-full text-lg font-bold hover:bg-white hover:text-background transition-all duration-300 shadow-2xl flex items-center justify-center gap-2 group"
            >
              Book Your Appointment
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-background border-y border-accent/5">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
          <div className="space-y-2">
            <h3 className="text-3xl font-serif font-bold text-accent">{settings.stat_clients || "2,000+"}</h3>
            <p className="text-sm text-muted-foreground uppercase tracking-widest">Happy Clients</p>
          </div>
          <div className="space-y-2">
            <h3 className="text-3xl font-serif font-bold text-accent">{settings.stat_quality || "Premium"}</h3>
            <div className="flex justify-center text-accent/60 gap-1 italic text-xs font-serif">
              Master Certified
            </div>
            <p className="text-sm text-muted-foreground uppercase tracking-widest">Quality Standard</p>
          </div>
          <div className="space-y-2">
            <h3 className="text-3xl font-serif font-bold text-accent">{settings.stat_experience || "7+"}</h3>
            <p className="text-sm text-muted-foreground uppercase tracking-widest">Years Experience</p>
          </div>
          <div className="space-y-2">
            <h3 className="text-3xl font-serif font-bold text-accent">{settings.stat_satisfaction || "100%"}</h3>
            <p className="text-sm text-muted-foreground uppercase tracking-widest">Satisfaction</p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4 text-foreground">Our Signature Services</h2>
            <div className="w-24 h-1 bg-accent mx-auto mb-6" />
            <p className="text-foreground/60 max-w-2xl mx-auto">
              From natural classic sets to dramatic mega volume, we offer a variety of styles to suit your lifestyle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.slice(0, 3).map((service: any, i) => (
              <div key={i} className="luxury-card p-8 group">
                <div className="mb-6 w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-background transition-colors duration-300">
                  <Sparkles size={24} />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-2 text-foreground">{service.name}</h3>
                <p className="text-sm text-foreground/50 mb-6 h-12 line-clamp-2 font-light">{service.description}</p>
                <div className="flex items-center justify-between pt-6 border-t border-accent/10">
                  <span className="text-xl font-bold text-accent">RM {Number(service.price).toFixed(2)}</span>
                  <div className="flex items-center text-xs text-foreground/40 gap-1">
                    <Clock size={14} /> {service.duration} min
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/book" className="text-accent font-bold hover:text-white transition-colors flex items-center justify-center gap-1 group">
              View All Services <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 mb-16 text-center">
          <h2 className="text-4xl font-serif font-bold mb-4">Our Gallery</h2>
          <p className="text-muted-foreground">Quality work that speaks for itself</p>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-8 px-4 no-scrollbar snap-x">
          {gallery.length > 0 ? gallery.map((img: any) => (
            <div key={img.id} className="flex-none w-72 md:w-96 aspect-square relative rounded-2xl overflow-hidden snap-center group">
              <Image src={img.url} alt={img.caption || "Salon work"} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                <span className="text-[10px] font-bold tracking-widest uppercase text-accent mb-1">{img.category || "General"}</span>
                {img.caption && (
                  <p className="text-white text-sm font-medium italic">{img.caption}</p>
                )}
              </div>
            </div>
          )) : (
            <div className="w-full text-center py-10 text-slate-400">Owner will upload stunning lash photos soon!</div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-secondary/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="luxury-card p-12 md:p-20 text-center relative overflow-hidden bg-accent/5">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 italic text-foreground tracking-tight">Ready for your transformation?</h2>
              <p className="text-foreground/60 mb-10 max-w-xl mx-auto text-lg font-light">
                Join our community of {settings.stat_clients || "2,000+"} happy clients and experience the Lashes by Ween difference.
              </p>
              <Link
                href="/book"
                className="inline-flex items-center gap-2 bg-accent text-background px-12 py-5 rounded-full text-xl font-black shadow-2xl hover:bg-white transition-all hover:scale-105"
              >
                Reserve Your Slot <ArrowRight size={24} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-accent/10 py-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-serif font-bold text-accent mb-6">Lashes by Ween</h2>
            <p className="text-foreground/70 max-w-sm mb-6 leading-relaxed font-light">
              {settings.business_about}
            </p>
            <div className="flex gap-4">
              <a href={settings.instagram_url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-accent hover:bg-accent hover:text-white transition-all shadow-sm"><Instagram size={20} /></a>
              <a href={settings.facebook_url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-accent hover:bg-accent hover:text-white transition-all shadow-sm"><Facebook size={20} /></a>
              <a href={settings.tiktok_url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-accent hover:bg-accent hover:text-white transition-all shadow-sm">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                </svg>
              </a>
              <a href={`tel:${settings.contact_phone}`} className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-accent hover:bg-accent hover:text-white transition-all shadow-sm"><Phone size={20} /></a>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-xs uppercase tracking-widest text-foreground">Opening Hours</h4>
            <ul className="space-y-3 text-foreground/70 text-sm font-light">
              {Object.entries(settings.working_hours).length > 0 ? (
                Object.entries(settings.working_hours).map(([day, hours]: [string, any]) => (
                  <li key={day} className={`flex flex-col mb-2 ${hours.closed ? 'text-accent font-bold' : ''}`}>
                    <div className="flex justify-between">
                      <span className="capitalize">{day}</span>
                      <span>{hours.closed ? 'Closed' : (hours.useSpecificSlots && hours.slots && hours.slots.length > 0 ? `${hours.slots[0]} - ${hours.slots[hours.slots.length - 1]}` : `${hours.open || '10:00'} - ${hours.close || '20:00'}`)}</span>
                    </div>
                    {!hours.closed && hours.useSpecificSlots && hours.slots && hours.slots.length > 0 && (
                      <div className="text-[10px] text-foreground/40 mt-1 flex flex-wrap gap-1 opacity-80">
                        Slots: {hours.slots.join(", ")}
                      </div>
                    )}
                  </li>
                ))
              ) : (
                <>
                  <li className="flex justify-between"><span>Mon - Fri</span> <span>10:00 - 20:00</span></li>
                  <li className="flex justify-between"><span>Saturday</span> <span>10:00 - 18:00</span></li>
                  <li className="flex justify-between font-bold text-accent"><span>Sunday</span> <span>Closed</span></li>
                </>
              )}
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-xs uppercase tracking-widest text-foreground">Contact</h4>
            <address className="not-italic space-y-3 text-foreground/70 text-sm font-light mb-6">
              <p className="whitespace-pre-line">{settings.contact_address}</p>
              <p className="font-medium text-foreground">{settings.contact_phone}</p>
              <p>{settings.contact_email}</p>
            </address>
            <div className="pt-6 border-t border-accent/5">
              <h4 className="font-bold mb-3 text-xs uppercase tracking-widest text-foreground">Your Plan</h4>
              <Link href="/book" className="text-xs text-accent hover:underline flex items-center gap-1 mb-2">
                <CalendarCheck size={12} /> Book New Appointment
              </Link>
              <button
                onClick={() => {
                  const id = prompt("Enter your Booking ID (e.g. LWB-XXXXX):");
                  if (id) window.location.href = `/manage/${id.toUpperCase()}`;
                }}
                className="text-xs text-muted-foreground hover:text-accent flex items-center gap-1"
              >
                <RefreshCw size={12} /> Reschedule Appointment
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-accent/10 text-center text-xs text-foreground/40 font-medium">
          © {new Date().getFullYear()} Lashes by Ween. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
