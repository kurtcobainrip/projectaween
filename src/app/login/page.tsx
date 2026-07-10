"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Loader2, Lock, Mail } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const result = await signIn("credentials", {
                email,
                password,
                redirect: false,
            });

            if (result?.error) {
                setError("Invalid email or password");
            } else {
                router.push("/admin");
            }
        } catch (err) {
            setError("An unexpected error occurred");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-12 flex flex-col items-center">
                    <div className="w-28 h-28 relative mb-8 rounded-full overflow-hidden border-2 border-accent/20 shadow-[0_0_50px_rgba(186,156,120,0.2)] bg-accent/5 p-1">
                        <div className="w-full h-full relative rounded-full overflow-hidden border border-accent/10">
                            <Image src="/logo.png" alt="Salon Logo" fill className="object-cover scale-110" />
                        </div>
                    </div>
                    <h1 className="text-4xl font-serif font-black text-accent mb-3 tracking-tight">Lashes by Ween</h1>
                    <div className="h-0.5 w-12 bg-accent/30 mb-4"></div>
                    <p className="text-foreground/40 text-[10px] uppercase font-black tracking-[0.3em]">Authorized Access Only</p>
                </div>

                <div className="luxury-card p-12 bg-background/50 border border-accent/10 shadow-4xl backdrop-blur-xl">
                    <form onSubmit={handleSubmit} className="space-y-8">
                        {error && (
                            <div className="bg-red-900/40 text-red-200 p-4 rounded-xl text-xs font-black uppercase tracking-widest border border-red-500/20 flex items-center justify-center animate-shake">
                                {error}
                            </div>
                        )}

                        <div className="group">
                            <label className="block text-[10px] font-black text-foreground/40 uppercase tracking-[0.2em] mb-3 px-1">Studio Login</label>
                            <div className="relative">
                                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-accent group-focus-within:text-white transition-colors" size={18} />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full pl-14 pr-6 py-5 rounded-2xl bg-background/30 border border-accent/10 focus:border-accent text-foreground outline-none transition-all font-sans font-bold shadow-inner placeholder:text-foreground/10"
                                    placeholder="Enter Admin Email"
                                />
                            </div>
                        </div>

                        <div className="group">
                            <label className="block text-[10px] font-black text-foreground/40 uppercase tracking-[0.2em] mb-3 px-1">Security Key</label>
                            <div className="relative">
                                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-accent group-focus-within:text-white transition-colors" size={18} />
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-14 pr-6 py-5 rounded-2xl bg-background/30 border border-accent/10 focus:border-accent text-foreground outline-none transition-all font-sans font-bold shadow-inner placeholder:text-foreground/10"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <button
                            disabled={loading}
                            type="submit"
                            className="w-full bg-accent text-background py-5 rounded-full font-black uppercase tracking-[0.2em] shadow-2xl hover:bg-white transition-all transform hover:scale-[1.03] active:scale-95 flex items-center justify-center gap-3"
                        >
                            {loading ? <Loader2 className="animate-spin text-background" size={24} /> : (
                                <>
                                    <span>Sign In to Admin</span>
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-10 pt-8 border-t border-accent/5 text-center">
                        <Link href="/" className="text-[10px] font-black uppercase tracking-widest text-foreground/20 hover:text-accent transition-all group inline-flex items-center gap-2">
                            <span className="group-hover:-translate-x-1 transition-transform">←</span> Return to Salon Website
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
