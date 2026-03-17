"use client";

import * as React from "react";
import Link from "next/link";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Search, ShoppingCart, Menu, X } from "lucide-react";
import { SearchOverlay } from "@/components/layout/search-overlay";

export function Header() {
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = React.useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
    const [isSearchOpen, setIsSearchOpen] = React.useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious();
        if (latest > 50 && previous && latest > previous) {
            setIsScrolled(true);
        } else if (latest < 50) {
            setIsScrolled(false);
        }
    });

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "About Us", href: "/about" },
        { name: "Services", href: "/services" },
        { name: "Treatments", href: "/services" },
        { name: "Resources", href: "/blog" },
        { name: "Contact", href: "/contact" },
    ];

    return (
        <>
            <header
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                    isScrolled
                        ? "bg-white/95 backdrop-blur-md shadow-md py-2"
                        : "bg-transparent py-4"
                )}
            >
                <Container>
                    <div className="flex items-center justify-between">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-2">
                            <div className="h-10 w-10 bg-primary/20 rounded-full flex items-center justify-center">
                                <span className="text-primary font-bold text-xl">V</span>
                            </div>
                            <div className="flex flex-col">
                                <span className={cn("font-serif font-bold text-xl leading-none", isScrolled ? "text-primary" : "text-primary-light")}>
                                    Shree Vishwa Swasthya
                                </span>
                                <span className={cn("text-[10px] uppercase tracking-wider", isScrolled ? "text-neutral-brown" : "text-neutral-brown")}>
                                    Ayurved & Panchakarma
                                </span>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden lg:flex items-center gap-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className={cn(
                                        "text-sm font-medium hover:text-primary transition-colors",
                                        isScrolled ? "text-neutral-brown" : "text-neutral-brown"
                                    )}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </nav>

                        {/* Actions */}
                        <div className="hidden lg:flex items-center gap-4">
                            <div className="flex items-center gap-2 text-primary">
                                <button onClick={() => setIsSearchOpen(true)} className="p-1 hover:bg-primary/10 rounded-full transition-colors">
                                    <Search className="w-5 h-5" />
                                </button>
                                <button className="p-1 hover:bg-primary/10 rounded-full transition-colors">
                                    <ShoppingCart className="w-5 h-5" />
                                </button>
                            </div>
                            <Link href="/book-appointment">
                                <Button size="sm" className="hidden xl:flex">Book Appointment</Button>
                            </Link>
                        </div>

                        {/* Mobile Menu Toggle */}
                        <div className="lg:hidden flex items-center gap-4">
                            <button onClick={() => setIsSearchOpen(true)} className="p-1 text-primary">
                                <Search className="w-5 h-5" />
                            </button>
                            <button
                                className="p-2 text-neutral-brown"
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            >
                                {isMobileMenuOpen ? <X /> : <Menu />}
                            </button>
                        </div>
                    </div>
                </Container>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="absolute top-full left-0 right-0 bg-white border-t p-4 shadow-lg lg:hidden flex flex-col gap-4 animate-slide-up">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-lg font-medium text-neutral-brown py-2 border-b border-neutral-gray"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="flex gap-4 py-2 border-b border-neutral-gray text-neutral-brown">
                            <button onClick={() => { setIsSearchOpen(true); setIsMobileMenuOpen(false); }} className="flex items-center gap-2 w-full text-lg font-medium">
                                <Search className="w-5 h-5" /> Search
                            </button>
                        </div>
                        <Link href="/book-appointment" onClick={() => setIsMobileMenuOpen(false)}>
                            <Button className="w-full mt-2">Book Appointment</Button>
                        </Link>
                    </div>
                )}
            </header>

            <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
        </>
    );
}
