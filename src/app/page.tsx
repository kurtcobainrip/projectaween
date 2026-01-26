import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { ArrowRight, Star, Clock, Sparkles, CheckCircle2 } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Hero Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/salon_interior_luxury.png"
            alt="Lashes by Ween Salon"
            fill
            className="object-cover brightness-[0.85]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-background/90" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-[0.2em] uppercase text-accent bg-white/80 rounded-full backdrop-blur-sm shadow-sm animate-fade-in">
            Luxury Eyelash Experience
          </span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 drop-shadow-md leading-tight">
            Elevate Your <br />
            <span className="text-primary italic">Natural Beauty</span>
          </h1>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto drop-shadow-sm font-light">
            Professional eyelash extensions tailored to your unique style. Experience the art of lash mastery at Lashes by Ween.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/book"
              className="bg-accent text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-accent transition-all duration-300 shadow-xl flex items-center justify-center gap-2 group"
            >
              Book Your Appointment
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats/Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
          <div className="space-y-2">
            <h3 className="text-3xl font-serif font-bold text-accent">2,000+</h3>
            <p className="text-sm text-muted-foreground uppercase tracking-widest">Happy Clients</p>
          </div>
          <div className="space-y-2">
            <h3 className="text-3xl font-serif font-bold text-accent">5.0</h3>
            <div className="flex justify-center text-yellow-400 gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill="currentColor" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground uppercase tracking-widest">Google Rating</p>
          </div>
          <div className="space-y-2">
            <h3 className="text-3xl font-serif font-bold text-accent">5+</h3>
            <p className="text-sm text-muted-foreground uppercase tracking-widest">Years Experience</p>
          </div>
          <div className="space-y-2">
            <h3 className="text-3xl font-serif font-bold text-accent">100%</h3>
            <p className="text-sm text-muted-foreground uppercase tracking-widest">Satisfaction</p>
          </div>
        </div>
      </section>

      {/* Services Highlight */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">Our Signature Services</h2>
            <div className="w-24 h-1 bg-accent mx-auto mb-6" />
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From natural classic sets to dramatic mega volume, we offer a variety of styles to suit your lifestyle and preference.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Classic Set",
                desc: "1:1 extension application for a natural and elegant mascara look.",
                price: "RM 120",
                duration: "90 min",
              },
              {
                name: "Hybrid Set",
                desc: "A mix of classic and volume for a textured, wispy appearance.",
                price: "RM 160",
                duration: "120 min",
              },
              {
                name: "Volume Set",
                desc: "Handmade fans for a fuller, darker, and more glamorous look.",
                price: "RM 200",
                duration: "150 min",
              },
            ].map((service, i) => (
              <div key={i} className="luxury-card p-8 group">
                <div className="mb-6 w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                  <Sparkles size={24} />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-2">{service.name}</h3>
                <p className="text-sm text-muted-foreground mb-6 h-12">{service.desc}</p>
                <div className="flex items-center justify-between pt-6 border-t border-muted">
                  <span className="text-xl font-bold text-accent">{service.price}</span>
                  <div className="flex items-center text-xs text-muted-foreground gap-1">
                    <Clock size={14} />
                    {service.duration}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/book" className="text-accent font-semibold hover:underline flex items-center justify-center gap-1">
              View All Services <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-primary/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-8">Ready to transform your look?</h2>
          <p className="text-lg text-muted-foreground mb-10">
            Secure your slot today. New customers get 10% off their first session with code <span className="font-bold text-accent">FIRSTWEEK</span>.
          </p>
          <Link
            href="/book"
            className="inline-block bg-accent text-white px-12 py-5 rounded-full text-xl font-bold shadow-xl hover:scale-105 transition-transform"
          >
            Book Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-muted py-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-serif font-bold text-accent mb-6">Lashes by Ween</h2>
            <p className="text-muted-foreground max-w-sm mb-6 leading-relaxed">
              Premium eyelash studio dedicated to providing high-quality lash extensions and lash care in a luxury environment.
            </p>
            <div className="flex gap-4">
              {/* Social icons placeholders */}
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-accent hover:text-white transition-colors cursor-pointer">IG</div>
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-accent hover:text-white transition-colors cursor-pointer">FB</div>
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-accent hover:text-white transition-colors cursor-pointer">WA</div>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest">Opening Hours</h4>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex justify-between"><span>Mon - Fri</span> <span>10am - 8pm</span></li>
              <li className="flex justify-between"><span>Saturday</span> <span>10am - 6pm</span></li>
              <li className="flex justify-between font-bold text-accent"><span>Sunday</span> <span>Closed</span></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest">Contact</h4>
            <address className="not-italic space-y-3 text-muted-foreground">
              <p>Lot 10.01, Telawi 2,<br />Bangsar, 59100 Kuala Lumpur</p>
              <p>+60 12-345 6789</p>
              <p>hello@lashesbyween.com.my</p>
            </address>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-muted text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Lashes by Ween. All rights reserved. Made for Malaysian beauty.
        </div>
      </footer>
    </main>
  );
}
