"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, X, MoveUp, MoveDown, Image as ImageIcon, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import Image from "next/image";

interface GalleryImage {
    id: string;
    url: string;
    caption: string | null;
    category: string | null;
    order: number;
}

const LASH_TYPES = [
    "Classic",
    "Hybrid",
    "Volume",
    "Mega Volume",
    "Wispy",
    "Cat Eye",
    "General"
];

export default function AdminGallery() {
    const [images, setImages] = useState<GalleryImage[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [newCaption, setNewCaption] = useState("");
    const [newCategory, setNewCategory] = useState("General");
    const [uploading, setUploading] = useState(false);
    const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

    useEffect(() => {
        fetchImages();
    }, []);

    const fetchImages = () => {
        setLoading(true);
        fetch("/api/gallery")
            .then(res => res.json())
            .then(data => {
                setImages(data);
                setLoading(false);
            });
    };

    const addImage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedFile) return;

        setUploading(true);
        try {
            const formData = new FormData();
            formData.append("file", selectedFile);
            formData.append("caption", newCaption);
            formData.append("category", newCategory);
            formData.append("order", images.length.toString());

            const res = await fetch("/api/gallery", {
                method: "POST",
                body: formData,
            });

            if (res.ok) {
                setNotification({ message: "Image added to gallery", type: 'success' });
                setSelectedFile(null);
                setNewCaption("");
                setNewCategory("General");
                // Reset file input
                const fileInput = document.getElementById("file-upload") as HTMLInputElement;
                if (fileInput) fileInput.value = "";
                fetchImages();
            } else {
                setNotification({ message: "Failed to upload image", type: 'error' });
            }
        } catch (error) {
            console.error(error);
            setNotification({ message: "An error occurred", type: 'error' });
        } finally {
            setUploading(false);
            setTimeout(() => setNotification(null), 3000);
        }
    };

    const deleteImage = async (id: string) => {
        if (!confirm("Remove this image?")) return;
        try {
            const res = await fetch(`/api/gallery?id=${id}`, { method: "DELETE" });
            if (res.ok) {
                setNotification({ message: "Image removed", type: 'success' });
                fetchImages();
            }
        } catch (error) {
            console.error(error);
            setNotification({ message: "Failed to delete image", type: 'error' });
        } finally {
            setTimeout(() => setNotification(null), 3000);
        }
    };

    const reorder = async (id: string, direction: 'up' | 'down') => {
        const currentIndex = images.findIndex(img => img.id === id);
        if ((direction === 'up' && currentIndex === 0) || (direction === 'down' && currentIndex === images.length - 1)) return;

        const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
        const currentImg = images[currentIndex];
        const targetImg = images[targetIndex];

        try {
            const responses = await Promise.all([
                fetch("/api/gallery", {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ id: currentImg.id, order: targetImg.order }),
                }),
                fetch("/api/gallery", {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ id: targetImg.id, order: currentImg.order }),
                }),
            ]);
            if (responses.every(r => r.ok)) {
                setNotification({ message: "Order updated", type: 'success' });
                fetchImages();
            }
        } catch (error) {
            console.error(error);
            setNotification({ message: "Failed to reorder", type: 'error' });
        } finally {
            setTimeout(() => setNotification(null), 2000);
        }
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-serif font-black text-foreground tracking-tight">Gallery Management</h1>
                <p className="text-sm text-foreground/40 font-medium mt-1">Showcase your lash work to customers</p>
            </div>

            <div className="luxury-card p-10 bg-background/50 border border-accent/10 shadow-3xl">
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] mb-8 flex items-center gap-3 text-accent">
                    <Plus size={16} /> Add Masterpiece to Gallery
                </h3>
                <form onSubmit={addImage} className="space-y-6">
                    <div className="flex flex-col lg:flex-row gap-6">
                        <div className="flex-[2] relative group">
                            <input
                                id="file-upload"
                                type="file"
                                accept="image/*"
                                onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                                className="hidden"
                            />
                            <label
                                htmlFor="file-upload"
                                className="flex items-center gap-4 p-5 bg-background/30 border border-accent/10 border-dashed rounded-2xl cursor-pointer hover:border-accent hover:bg-accent/5 transition-all text-foreground/40 font-bold group-hover:text-accent shadow-inner"
                            >
                                <div className="p-3 bg-accent/5 rounded-xl group-hover:bg-accent/20 transition-colors">
                                    <ImageIcon size={24} className="text-accent" />
                                </div>
                                <span className="truncate flex-1">{selectedFile ? selectedFile.name : "Select High Resolution Photo"}</span>
                            </label>
                        </div>
                        <select
                            value={newCategory}
                            onChange={(e) => setNewCategory(e.target.value)}
                            className="flex-1 p-5 bg-background/30 border border-accent/10 rounded-2xl outline-none focus:border-accent text-foreground font-black uppercase tracking-widest text-[10px] appearance-none cursor-pointer shadow-inner"
                        >
                            {LASH_TYPES.map(type => (
                                <option key={type} value={type} className="bg-secondary text-foreground">{type}</option>
                            ))}
                        </select>
                    </div>
                    <div className="flex flex-col lg:flex-row gap-6">
                        <input
                            type="text"
                            placeholder="Enter image caption (optional)"
                            value={newCaption}
                            onChange={(e) => setNewCaption(e.target.value)}
                            className="flex-1 p-5 bg-background/30 border border-accent/10 rounded-2xl outline-none focus:border-accent text-foreground font-medium placeholder:text-foreground/10 shadow-inner"
                        />
                        <button
                            type="submit"
                            disabled={!selectedFile || uploading}
                            className="bg-accent text-background px-12 py-5 rounded-2xl font-black uppercase tracking-widest shadow-2xl hover:bg-white transition-all transform hover:scale-[1.03] active:scale-95 disabled:opacity-30 disabled:scale-100 flex items-center justify-center gap-3 min-w-[240px]"
                        >
                            {uploading ? (
                                <><Loader2 size={24} className="animate-spin" /> Processing...</>
                            ) : (
                                "Upload Gallery"
                            )}
                        </button>
                    </div>
                </form>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {loading ? (
                    <div className="col-span-full py-40 text-center"><Loader2 className="animate-spin text-accent mx-auto" size={48} /></div>
                ) : images.map((img, idx) => (
                    <div key={img.id} className="luxury-card overflow-hidden group relative bg-background/40 border border-accent/10 shadow-2xl hover:border-accent/30 transition-all duration-500">
                        <div className="aspect-[4/5] relative">
                            <Image src={img.url} alt={img.caption || "Salon work"} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                            {/* Controls Overlay */}
                            <div className="absolute inset-0 bg-secondary/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center gap-6">
                                <div className="flex gap-4">
                                    <button
                                        onClick={() => reorder(img.id, 'up')}
                                        disabled={idx === 0}
                                        className="p-4 bg-background/50 text-foreground rounded-full hover:bg-accent hover:text-background disabled:opacity-20 border border-accent/20 transition-all transform hover:-translate-y-1"
                                    >
                                        <MoveUp size={20} />
                                    </button>
                                    <button
                                        onClick={() => reorder(img.id, 'down')}
                                        disabled={idx === images.length - 1}
                                        className="p-4 bg-background/50 text-foreground rounded-full hover:bg-accent hover:text-background disabled:opacity-20 border border-accent/20 transition-all transform hover:translate-y-1"
                                    >
                                        <MoveDown size={20} />
                                    </button>
                                </div>
                                <button
                                    onClick={() => deleteImage(img.id)}
                                    className="px-8 py-3 bg-red-900 text-red-200 rounded-full hover:bg-red-600 hover:text-white transition-all font-black text-[10px] uppercase tracking-widest border border-red-500/20 shadow-xl"
                                >
                                    <div className="flex items-center gap-2">
                                        <Trash2 size={14} /> Remove Photo
                                    </div>
                                </button>
                            </div>
                        </div>
                        <div className="p-6 bg-accent/5 backdrop-blur-md border-t border-accent/10">
                            <div className="flex flex-col gap-2">
                                <span className="text-[9px] w-fit px-3 py-1 bg-accent/20 text-accent rounded-full font-black uppercase tracking-[0.2em] mb-1">
                                    {img.category || "General"}
                                </span>
                                <p className="text-xs font-serif font-black text-foreground/80 truncate italic group-hover:text-accent transition-colors">
                                    {img.caption ? `"${img.caption}"` : "Untitled Piece"}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Notification Toast */}
            {notification && (
                <div className={`fixed bottom-10 right-10 z-[100] flex items-center gap-4 px-8 py-5 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.5)] animate-in slide-in-from-right-10 duration-500 border border-accent/10 ${notification.type === 'success' ? 'bg-accent text-background' : 'bg-red-950 text-red-200 border-red-500/20'
                    }`}>
                    <div className="p-2 bg-background/20 rounded-lg">
                        {notification.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
                    </div>
                    <span className="font-black text-xs uppercase tracking-widest">{notification.message}</span>
                </div>
            )}
        </div>
    );
}
