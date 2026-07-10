"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Calendar,
    Scissors,
    Clock,
    Settings,
    LogOut,
    ChevronRight,
    Bell
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

import { signOut } from "next-auth/react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    const handleLogout = async () => {
        await signOut({ callbackUrl: "/" });
    };

    const menuItems = [
        { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
        { name: "Bookings", href: "/admin/bookings", icon: Calendar },
        { name: "Calendar", href: "/admin/calendar", icon: Clock },
        { name: "Gallery", href: "/admin/gallery", icon: Bell },
        { name: "Services", href: "/admin/services", icon: Scissors },
        { name: "Settings", href: "/admin/settings", icon: Settings },
    ];

    return (
        <div className="min-h-screen bg-secondary flex font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-background border-r border-accent/10 hidden lg:flex flex-col fixed inset-y-0 shadow-2xl">
                <div className="p-10 flex flex-col items-center text-center">
                    <div className="w-24 h-24 relative mb-6 rounded-full overflow-hidden border-2 border-accent/20 shadow-[0_0_30px_rgba(0,0,0,0.3)] bg-accent/5 p-1">
                        <div className="w-full h-full relative rounded-full overflow-hidden">
                            <Image src="/logo.png" alt="Logo" fill className="object-cover" />
                        </div>
                    </div>
                    <h1 className="text-xl font-serif font-black text-accent tracking-tight leading-none">Lashes by Ween</h1>
                    <div className="h-0.5 w-8 bg-accent/20 my-3"></div>
                    <p className="text-[9px] text-foreground/30 uppercase font-black tracking-[0.3em]">Administrator</p>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    {menuItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-5 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all group",
                                pathname === item.href
                                    ? "bg-accent text-background shadow-xl shadow-accent/20 scale-105"
                                    : "text-foreground/40 hover:bg-accent/10 hover:text-accent"
                            )}
                        >
                            <item.icon size={18} className={cn(
                                "transition-colors",
                                pathname === item.href ? "text-background" : "text-accent/40 group-hover:text-accent"
                            )} />
                            {item.name}
                            {pathname === item.href && (
                                <ChevronRight size={14} className="ml-auto text-background animate-pulse" />
                            )}
                        </Link>
                    ))}
                </nav>

                <div className="p-6 border-t border-accent/5">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-5 py-4 text-[10px] font-black uppercase tracking-widest text-foreground/30 hover:text-white hover:bg-red-900/40 transition-all rounded-2xl border border-transparent hover:border-red-500/20"
                    >
                        <LogOut size={18} className="text-red-500/50" />
                        Logout Session
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 lg:pl-64">
                {/* Header */}
                <header className="h-20 bg-background/60 backdrop-blur-xl border-b border-accent/10 flex items-center justify-between px-10 sticky top-0 z-30 shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="w-1 h-6 bg-accent/30 rounded-full"></div>
                        <h2 className="font-serif font-black text-xl text-foreground tracking-tight">
                            {menuItems.find(item => item.href === pathname)?.name || "Dashboard"}
                        </h2>
                    </div>
                    <div className="flex items-center gap-6">
                        <button className="p-3 bg-accent/5 text-accent rounded-full hover:bg-accent/20 hover:scale-110 transition-all relative border border-accent/5">
                            <Bell size={20} />
                            <span className="absolute top-0 right-0 w-3 h-3 bg-red-600 rounded-full border-2 border-background animate-bounce" />
                        </button>
                        <div className="flex items-center gap-4 pl-4 border-l border-accent/10">
                            <div className="text-right hidden sm:block">
                                <p className="text-[10px] font-black text-foreground uppercase tracking-widest">Azreen</p>
                                <p className="text-[8px] font-black text-accent uppercase tracking-[0.2em] opacity-60">Studio Owner</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-accent/5 flex items-center justify-center p-1 ring-2 ring-accent/10 overflow-hidden relative border border-accent/20 hover:scale-105 transition-all">
                                <div className="w-full h-full relative rounded-full overflow-hidden">
                                    <Image src="/logo.png" alt="Admin" fill className="object-cover" />
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                <main className="p-8 animate-in fade-in duration-500">
                    {children}
                </main>
            </div>
        </div>
    );
}
