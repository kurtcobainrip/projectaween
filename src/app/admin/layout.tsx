"use client";

import Link from "next/link";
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
        { name: "Services", href: "/admin/services", icon: Scissors },
        { name: "Availability", href: "/admin/availability", icon: Clock },
        { name: "Settings", href: "/admin/settings", icon: Settings },
    ];

    return (
        <div className="min-h-screen bg-[#f8fafc] flex font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-slate-200 hidden lg:flex flex-col fixed inset-y-0">
                <div className="p-8">
                    <h1 className="text-2xl font-serif font-bold text-accent">Lashes by Ween</h1>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">Admin Panel</p>
                </div>

                <nav className="flex-1 px-4 space-y-1">
                    {menuItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all group",
                                pathname === item.href
                                    ? "bg-accent text-white shadow-md shadow-accent/20"
                                    : "text-slate-600 hover:bg-slate-50 hover:text-accent"
                            )}
                        >
                            <item.icon size={20} className={cn(
                                pathname === item.href ? "text-white" : "text-slate-400 group-hover:text-accent"
                            )} />
                            {item.name}
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t border-slate-100">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-4 py-3 text-sm font-medium text-slate-600 hover:text-red-500 hover:bg-red-50 transition-all rounded-lg"
                    >
                        <LogOut size={20} />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 lg:pl-64">
                {/* Header */}
                <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-30">
                    <h2 className="font-bold text-slate-800">
                        {menuItems.find(item => item.href === pathname)?.name || "Dashboard"}
                    </h2>
                    <div className="flex items-center gap-4">
                        <button className="p-2 text-slate-400 hover:text-accent transition-colors relative">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border-2 border-white" />
                        </button>
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-accent font-bold text-xs ring-2 ring-white">
                            AW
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
