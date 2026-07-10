"use client";

import { useState, useEffect } from "react";
import { Save, Loader2, Clock, ShieldCheck, Calendar, Instagram, Facebook, Phone, MapPin, Mail, CheckCircle, AlertCircle, Sparkles } from "lucide-react";

export default function AdminSettings() {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
    const [settings, setSettings] = useState<any>({
        working_hours: {},
        buffer_time: "15",
        booking_cutoff: "3",
        policy_text: "",
        business_about: "Premium eyelash studio dedicated to providing high-quality lash extensions and lash care in a luxury environment.",
        contact_address: "Lot 10.01, Telawi 2, Bangsar, 59100 Kuala Lumpur",
        contact_phone: "+60 12-345 6789",
        contact_email: "hello@lashesbyween.com.my",
        instagram_url: "",
        facebook_url: "",
        tiktok_url: "",
        stat_clients: "2,000+",
        stat_quality: "Premium",
        stat_experience: "7+",
        stat_satisfaction: "100%",
    });

    useEffect(() => {
        fetch("/api/settings")
            .then((res) => res.json())
            .then((data) => {
                if (data.working_hours && typeof data.working_hours === 'string') {
                    data.working_hours = JSON.parse(data.working_hours);
                }

                // Ensure all days are present and have all properties
                const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
                const workingHours = data.working_hours || {};
                days.forEach(day => {
                    workingHours[day] = {
                        open: "10:00",
                        close: "20:00",
                        closed: false,
                        useSpecificSlots: false,
                        slots: [],
                        ...workingHours[day]
                    };
                });
                data.working_hours = workingHours;

                setSettings((prev: any) => ({ ...prev, ...data }));
                setLoading(false);
            });
    }, []);

    const handleSave = async (key: string, value: any) => {
        setSaving(true);
        try {
            const res = await fetch("/api/settings", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ key, value }),
            });
            if (res.ok) {
                setNotification({ message: "Changes saved successfully", type: 'success' });
            } else {
                setNotification({ message: "Failed to save changes", type: 'error' });
            }
        } catch (error) {
            console.error("Save failed", error);
            setNotification({ message: "An error occurred while saving", type: 'error' });
        } finally {
            setSaving(false);
            setTimeout(() => setNotification(null), 3000);
        }
    };

    const updateWorkingHours = (day: string, field: string, value: any) => {
        const newHours = { ...settings.working_hours };
        newHours[day] = { ...newHours[day], [field]: value };
        setSettings({ ...settings, working_hours: newHours });
    };

    if (loading) return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-accent" size={40} /></div>;

    return (
        <div className="max-w-4xl space-y-8 pb-20">
            <div>
                <h1 className="text-2xl font-bold text-foreground">Business Settings</h1>
                <p className="text-sm text-foreground/50">Configure your salon's operational rules and public information</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Working Hours */}
                <div className="luxury-card p-6 bg-background border border-accent/10 space-y-6">
                    <div className="flex items-center gap-2 border-b border-accent/5 pb-4">
                        <Calendar className="text-accent" size={20} />
                        <h2 className="font-bold text-foreground">Working Hours</h2>
                    </div>
                    <div className="space-y-6">
                        {Object.keys(settings.working_hours).length > 0 ? Object.keys(settings.working_hours).map((day) => (
                            <div key={day} className="space-y-3 p-4 rounded-xl border border-accent/5 bg-accent/5">
                                <div className="flex items-center justify-between">
                                    <span className="capitalize font-bold text-foreground">{day}</span>
                                    <div className="flex items-center gap-4">
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={settings.working_hours[day].useSpecificSlots}
                                                onChange={(e) => updateWorkingHours(day, "useSpecificSlots", e.target.checked)}
                                                className="rounded text-accent"
                                            />
                                            <span className="text-[10px] font-bold uppercase tracking-tighter text-foreground/50">Specific Slots</span>
                                        </label>
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={settings.working_hours[day].closed}
                                                onChange={(e) => updateWorkingHours(day, "closed", e.target.checked)}
                                                className="rounded text-accent"
                                            />
                                            <span className="text-[10px] font-bold uppercase tracking-tighter text-foreground/50">Closed</span>
                                        </label>
                                    </div>
                                </div>

                                {!settings.working_hours[day].closed && (
                                    <div className="mt-2 pl-2 border-l-2 border-accent/20">
                                        {settings.working_hours[day].useSpecificSlots ? (
                                            <div className="space-y-3">
                                                <div className="flex flex-wrap gap-2">
                                                    {(settings.working_hours[day].slots || []).map((slot: string, idx: number) => (
                                                        <div key={idx} className="flex items-center gap-1 bg-accent/20 border border-accent/20 px-2 py-1 rounded-lg text-xs text-foreground font-bold">
                                                            <span>{slot}</span>
                                                            <button
                                                                onClick={() => {
                                                                    const dayData = { ...settings.working_hours[day] };
                                                                    dayData.slots = dayData.slots.filter((s: string) => s !== slot);
                                                                    updateWorkingHours(day, "slots", dayData.slots);
                                                                }}
                                                                className="text-accent hover:text-white p-0.5"
                                                            >
                                                                <small>✕</small>
                                                            </button>
                                                        </div>
                                                    ))}
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <input
                                                        type="time"
                                                        id={`new-slot-${day}`}
                                                        className="p-1.5 border border-accent/20 rounded-lg bg-background/50 text-xs text-foreground outline-none focus:border-accent"
                                                    />
                                                    <button
                                                        onClick={() => {
                                                            const input = document.getElementById(`new-slot-${day}`) as HTMLInputElement;
                                                            if (input && input.value) {
                                                                const dayData = { ...settings.working_hours[day] };
                                                                const currentSlots = dayData.slots || [];
                                                                if (!currentSlots.includes(input.value)) {
                                                                    const newSlots = [...currentSlots, input.value].sort();
                                                                    updateWorkingHours(day, "slots", newSlots);
                                                                }
                                                                input.value = "";
                                                            }
                                                        }}
                                                        className="bg-accent text-background px-3 py-1.5 rounded-lg text-[10px] font-black uppercase hover:bg-white transition-all"
                                                    >
                                                        Add Slot
                                                    </button>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="flex items-center gap-2">
                                                <input
                                                    type="time"
                                                    value={settings.working_hours[day].open || "10:00"}
                                                    onChange={(e) => updateWorkingHours(day, "open", e.target.value)}
                                                    className="p-1.5 border border-accent/20 rounded-lg bg-background/50 text-xs text-foreground outline-none focus:border-accent"
                                                />
                                                <span className="text-foreground/30 text-xs font-bold uppercase tracking-tighter">to</span>
                                                <input
                                                    type="time"
                                                    value={settings.working_hours[day].close || "20:00"}
                                                    onChange={(e) => updateWorkingHours(day, "close", e.target.value)}
                                                    className="p-1.5 border border-accent/20 rounded-lg bg-background/50 text-xs text-foreground outline-none focus:border-accent"
                                                />
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        )) : (
                            <p className="text-xs text-foreground/40 italic">No working hours configured yet.</p>
                        )}
                    </div>
                    <button
                        onClick={() => handleSave("working_hours", settings.working_hours)}
                        disabled={saving}
                        className="w-full bg-accent text-background py-3 rounded-xl font-black uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl shadow-accent/5 hover:scale-[1.02] transition-all"
                    >
                        {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />} Save Hours
                    </button>
                </div>

                {/* Booking Rules */}
                <div className="space-y-8">
                    <div className="luxury-card p-6 bg-background/50 border border-accent/10 space-y-6 shadow-2xl">
                        <div className="flex items-center gap-2 border-b border-accent/10 pb-4">
                            <Clock className="text-accent" size={20} />
                            <h2 className="font-serif font-black text-foreground text-lg uppercase tracking-tight">Booking Rules</h2>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-foreground/40 mb-2">Buffer Time (Minutes)</label>
                                <div className="flex gap-2">
                                    <input
                                        type="number"
                                        value={settings.buffer_time || ""}
                                        onChange={(e) => setSettings({ ...settings, buffer_time: e.target.value })}
                                        className="flex-1 p-3 border border-accent/10 rounded-xl bg-background/30 text-foreground outline-none focus:border-accent font-bold"
                                    />
                                    <button onClick={() => handleSave("buffer_time", settings.buffer_time || "15")} className="p-3 bg-accent text-background rounded-xl hover:bg-white transition-all shadow-lg">
                                        <Save size={18} />
                                    </button>
                                </div>
                            </div>
                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-foreground/40 mb-2">Booking Cutoff (Hours)</label>
                                <div className="flex gap-2">
                                    <input
                                        type="number"
                                        value={settings.booking_cutoff || ""}
                                        onChange={(e) => setSettings({ ...settings, booking_cutoff: e.target.value })}
                                        className="flex-1 p-3 border border-accent/10 rounded-xl bg-background/30 text-foreground outline-none focus:border-accent font-bold"
                                    />
                                    <button onClick={() => handleSave("booking_cutoff", settings.booking_cutoff || "3")} className="p-3 bg-accent text-background rounded-xl hover:bg-white transition-all shadow-lg">
                                        <Save size={18} />
                                    </button>
                                </div>
                            </div>
                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-foreground/40 mb-2">Reschedule Cutoff (Hours)</label>
                                <div className="flex gap-2">
                                    <input
                                        type="number"
                                        value={settings.reschedule_cutoff || "24"}
                                        onChange={(e) => setSettings({ ...settings, reschedule_cutoff: e.target.value })}
                                        className="flex-1 p-3 border border-accent/10 rounded-xl bg-background/30 text-foreground outline-none focus:border-accent font-bold"
                                    />
                                    <button onClick={() => handleSave("reschedule_cutoff", settings.reschedule_cutoff || "24")} className="p-3 bg-accent text-background rounded-xl hover:bg-white transition-all shadow-lg">
                                        <Save size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="luxury-card p-6 bg-background/50 border border-accent/10 space-y-6 shadow-2xl">
                        <div className="flex items-center gap-2 border-b border-accent/10 pb-4">
                            <ShieldCheck className="text-accent" size={20} />
                            <h2 className="font-serif font-black text-foreground text-lg uppercase tracking-tight">Booking Policy</h2>
                        </div>
                        <textarea
                            value={settings.policy_text || ""}
                            onChange={(e) => setSettings({ ...settings, policy_text: e.target.value })}
                            className="w-full p-4 border border-accent/10 rounded-2xl h-40 text-sm outline-none focus:border-accent bg-background/30 text-foreground font-medium placeholder:text-foreground/20 leading-relaxed"
                            placeholder="Enter your booking terms..."
                        />
                        <button
                            onClick={() => handleSave("policy_text", settings.policy_text || "")}
                            disabled={saving}
                            className="w-full bg-accent text-background py-4 rounded-xl font-black uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl hover:bg-white transition-all"
                        >
                            {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />} Update Policy
                        </button>
                    </div>
                </div>
            </div>

            {/* Business Information */}
            <div className="luxury-card p-10 bg-background/40 border border-accent/10 space-y-10 shadow-3xl">
                <div className="flex items-center gap-3 border-b border-accent/20 pb-6">
                    <MapPin className="text-accent" size={24} />
                    <h2 className="text-2xl font-serif font-black text-foreground tracking-tight">Studio Branding & Contact</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="md:col-span-2">
                        <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-foreground/40 mb-3">Studio Biography</label>
                        <textarea
                            value={settings.business_about || ""}
                            onChange={(e) => setSettings({ ...settings, business_about: e.target.value })}
                            className="w-full p-6 border border-accent/10 rounded-3xl h-40 text-sm outline-none focus:border-accent bg-background/20 text-foreground shadow-2xl font-light leading-loose"
                        />
                        <button onClick={() => handleSave("business_about", settings.business_about || "")} className="mt-4 px-8 py-3 bg-accent text-background rounded-full text-xs font-black uppercase tracking-widest flex items-center gap-2 hover:bg-white transition-all">
                            <Save size={16} /> Save Biography
                        </button>
                    </div>

                    <div className="space-y-6">
                        <div className="group">
                            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-foreground/40 mb-2 flex items-center gap-1">Address</label>
                            <input
                                type="text"
                                value={settings.contact_address || ""}
                                onChange={(e) => setSettings({ ...settings, contact_address: e.target.value })}
                                className="w-full p-4 border border-accent/10 rounded-xl text-sm outline-none focus:border-accent bg-background/30 text-foreground font-bold transition-all group-hover:border-accent/40"
                            />
                            <button onClick={() => handleSave("contact_address", settings.contact_address || "")} className="mt-2 text-[10px] font-black text-accent uppercase tracking-widest hover:text-white transition-colors flex items-center gap-1">
                                <Save size={12} /> Save Address
                            </button>
                        </div>

                        <div className="group">
                            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-foreground/40 mb-2 flex items-center gap-1">Phone</label>
                            <input
                                type="text"
                                value={settings.contact_phone || ""}
                                onChange={(e) => setSettings({ ...settings, contact_phone: e.target.value })}
                                className="w-full p-4 border border-accent/10 rounded-xl text-sm outline-none focus:border-accent bg-background/30 text-foreground font-bold transition-all group-hover:border-accent/40"
                            />
                            <button onClick={() => handleSave("contact_phone", settings.contact_phone || "")} className="mt-2 text-[10px] font-black text-accent uppercase tracking-widest hover:text-white transition-colors flex items-center gap-1">
                                <Save size={12} /> Save Phone
                            </button>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="group">
                            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-foreground/40 mb-2 flex items-center gap-1">Email</label>
                            <input
                                type="text"
                                value={settings.contact_email || ""}
                                onChange={(e) => setSettings({ ...settings, contact_email: e.target.value })}
                                className="w-full p-4 border border-accent/10 rounded-xl text-sm outline-none focus:border-accent bg-background/30 text-foreground font-bold transition-all group-hover:border-accent/40"
                            />
                            <button onClick={() => handleSave("contact_email", settings.contact_email || "")} className="mt-2 text-[10px] font-black text-accent uppercase tracking-widest hover:text-white transition-colors flex items-center gap-1">
                                <Save size={12} /> Save Email
                            </button>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="group">
                                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-foreground/40 mb-2 flex items-center gap-1">Instagram</label>
                                <input
                                    type="text"
                                    placeholder="https://..."
                                    value={settings.instagram_url || ""}
                                    onChange={(e) => setSettings({ ...settings, instagram_url: e.target.value })}
                                    className="w-full p-4 border border-accent/10 rounded-xl text-xs outline-none focus:border-accent bg-background/30 text-foreground font-bold"
                                />
                                <button onClick={() => handleSave("instagram_url", settings.instagram_url || "")} className="mt-2 text-[10px] font-black text-accent uppercase tracking-widest hover:text-white transition-colors flex items-center gap-1">
                                    <Save size={12} /> Save IG
                                </button>
                            </div>
                            <div className="group">
                                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-foreground/40 mb-2 flex items-center gap-1">Facebook</label>
                                <input
                                    type="text"
                                    placeholder="https://..."
                                    value={settings.facebook_url || ""}
                                    onChange={(e) => setSettings({ ...settings, facebook_url: e.target.value })}
                                    className="w-full p-4 border border-accent/10 rounded-xl text-xs outline-none focus:border-accent bg-background/30 text-foreground font-bold"
                                />
                                <button onClick={() => handleSave("facebook_url", settings.facebook_url || "")} className="mt-2 text-[10px] font-black text-accent uppercase tracking-widest hover:text-white transition-colors flex items-center gap-1">
                                    <Save size={12} /> Save FB
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Milestones & Achievements */}
            <div className="luxury-card p-10 bg-background/50 border border-accent/10 space-y-8 shadow-2xl">
                <div className="flex items-center gap-3 border-b border-accent/20 pb-6">
                    <Sparkles className="text-accent" size={24} />
                    <h2 className="text-2xl font-serif font-black text-foreground tracking-tight">Public Milestones</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {["Clients", "Quality", "Experience", "Satisfaction"].map((label, idx) => {
                        const key = `stat_${label.toLowerCase()}`;
                        return (
                            <div key={key} className="group">
                                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-foreground/40 mb-2">{label}</label>
                                <input
                                    type="text"
                                    value={settings[key] || ""}
                                    onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
                                    className="w-full p-4 border border-accent/10 rounded-xl text-sm outline-none focus:border-accent bg-background/30 text-foreground font-black tracking-tighter transition-all group-hover:border-accent/40"
                                    placeholder={`e.g. ${idx === 0 ? '2,000+' : idx === 3 ? '100%' : 'Premium'}`}
                                />
                                <button onClick={() => handleSave(key, settings[key] || "")} className="mt-2 text-[10px] font-black text-accent uppercase tracking-widest hover:text-white transition-colors">Save {label}</button>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Automation Tools */}
            <div className="luxury-card p-8 bg-accent/5 border border-accent/10 space-y-8 shadow-3xl">
                <div className="flex items-center gap-3 border-b border-accent/20 pb-6">
                    <Clock className="text-accent" size={24} />
                    <h2 className="text-2xl font-serif font-black text-foreground tracking-tight">Automation Suite</h2>
                </div>
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-6 bg-background/40 rounded-3xl border border-accent/5">
                    <div className="text-center md:text-left">
                        <h4 className="text-lg font-black text-foreground uppercase tracking-tight">SMS & WhatsApp Reminders</h4>
                        <p className="text-sm text-foreground/40 font-light mt-1">Force immediate scan for upcoming bookings in the next 2 hours.</p>
                    </div>
                    <button
                        onClick={async () => {
                            try {
                                const res = await fetch("/api/cron/reminders");
                                const data = await res.json();
                                if (res.ok) {
                                    setNotification({ message: data.message || "Reminders processed", type: 'success' });
                                } else {
                                    setNotification({ message: data.error || "Failed to process", type: 'error' });
                                }
                            } catch (e) {
                                setNotification({ message: "Network error", type: 'error' });
                            } finally {
                                setTimeout(() => setNotification(null), 4000);
                            }
                        }}
                        className="bg-accent text-background px-10 py-4 rounded-full text-xs font-black uppercase tracking-widest hover:bg-white transition-all shadow-2xl hover:scale-105 active:scale-95"
                    >
                        RUN AUTOMATION ENGINE
                    </button>
                </div>
            </div>

            {/* Notification Toast */}
            {notification && (
                <div className={`fixed bottom-10 right-10 z-[100] flex items-center gap-4 px-8 py-5 rounded-full shadow-3xl animate-in slide-in-from-right-20 duration-500 border border-white/10 ${notification.type === 'success' ? 'bg-accent text-background font-black' : 'bg-red-600 text-white font-black'
                    }`}>
                    {notification.type === 'success' ? <CheckCircle size={24} /> : <AlertCircle size={24} />}
                    <span className="uppercase tracking-widest text-xs">{notification.message}</span>
                </div>
            )}
        </div>
    );
}
