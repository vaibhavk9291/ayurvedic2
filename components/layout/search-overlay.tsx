"use client";

import { useState, useEffect } from "react";
import { Search, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createPortal } from "react-dom";
import Link from "next/link";

interface SearchOverlayProps {
    isOpen: boolean;
    onClose: () => void;
}

// Mock search data
const searchItems = [
    { title: "Panchakarma Therapy", type: "Service", href: "/services/panchakarma" },
    { title: "Diabetes Management", type: "Service", href: "/services/diabetes" },
    { title: "Dr. Anjali Deshmukh", type: "Doctor", href: "/about" },
    { title: "Understanding Prakriti", type: "Blog", href: "/blog/understanding-prakriti" },
    { title: "Contact Us", type: "Page", href: "/contact" },
];

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
    const [mounted, setMounted] = useState(false);
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<typeof searchItems>([]);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (query.trim()) {
            const filtered = searchItems.filter(item =>
                item.title.toLowerCase().includes(query.toLowerCase())
            );
            setResults(filtered);
        } else {
            setResults([]);
        }
    }, [query]);

    if (!mounted || !isOpen) return null;

    return createPortal(
        <div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm animate-fade-in">
            <div className="absolute top-0 left-0 w-full bg-white shadow-xl animate-slide-up p-4 md:p-8">
                <div className="max-w-3xl mx-auto relative">
                    <button
                        onClick={onClose}
                        className="absolute -top-2 -right-2 md:top-0 md:-right-12 p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <X className="w-6 h-6 text-neutral-brown" />
                    </button>

                    <div className="flex items-center gap-4 border-b-2 border-primary pb-4">
                        <Search className="w-6 h-6 text-primary" />
                        <input
                            type="text"
                            placeholder="Search for treatments, doctors, or health tips..."
                            className="w-full text-xl md:text-2xl font-serif text-primary-dark outline-none placeholder:text-neutral-brown/30 bg-transparent"
                            autoFocus
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                    </div>

                    {query && (
                        <div className="mt-8 space-y-2 max-h-[60vh] overflow-y-auto">
                            <p className="text-sm font-bold text-neutral-brown/40 uppercase tracking-wider mb-4">
                                {results.length > 0 ? "Search Results" : "No Results Found"}
                            </p>
                            {results.map((result, index) => (
                                <Link
                                    key={index}
                                    href={result.href}
                                    onClick={onClose}
                                    className="flex items-center justify-between p-4 rounded-xl hover:bg-neutral-cream transition-colors group"
                                >
                                    <div>
                                        <h4 className="font-serif font-bold text-lg text-primary-dark group-hover:text-primary transition-colors">{result.title}</h4>
                                        <span className="text-xs font-medium bg-white px-2 py-1 rounded-md border text-neutral-brown/60">{result.type}</span>
                                    </div>
                                    <ArrowRight className="w-5 h-5 text-neutral-brown/30 group-hover:text-primary transition-colors" />
                                </Link>
                            ))}
                        </div>
                    )}

                    {!query && (
                        <div className="mt-8">
                            <p className="text-sm font-bold text-neutral-brown/40 uppercase tracking-wider mb-4">Popular Searches</p>
                            <div className="flex flex-wrap gap-3">
                                {["Panchakarma", "Weight Loss", "Diabetes", "Skin Care", "Appointment"].map((tag) => (
                                    <button
                                        key={tag}
                                        onClick={() => setQuery(tag)}
                                        className="px-4 py-2 rounded-full border border-gray-200 hover:border-primary hover:text-primary transition-all text-sm text-neutral-brown/70"
                                    >
                                        {tag}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>,
        document.body
    );
}
