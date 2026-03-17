"use client";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { motion } from "framer-motion";
import { Leaf } from "lucide-react";

export function HeroSection() {
    return (
        <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
            {/* Background Image Placeholder - Replace with actual image */}
            <div
                className="absolute inset-0 bg-cover bg-center z-0"
                style={{
                    backgroundImage: 'url("https://images.unsplash.com/photo-1628187834510-ad9b8fbf1e7b?q=80&w=2670&auto=format&fit=crop")', // Ayurvedic herbs and oils
                    filter: "brightness(0.6)" // Dim for text readability
                }}
            />

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-transparent to-transparent z-0" />

            {/* Floating Elements Animation */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="absolute top-1/4 right-1/4 text-primary-light/20 z-10"
            >
                <Leaf className="w-24 h-24 rotate-45" />
            </motion.div>

            <Container className="relative z-20 text-center text-white">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-4xl mx-auto space-y-6"
                >
                    <div className="flex items-center justify-center gap-2 mb-4 opacity-90">
                        <span className="h-[1px] w-12 bg-accent"></span>
                        <span className="uppercase tracking-[0.2em] text-sm text-accent font-medium">EST. 2010</span>
                        <span className="h-[1px] w-12 bg-accent"></span>
                    </div>

                    <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                        Ancient Ayurvedic Wisdom <br />
                        <span className="text-accent italic">for Modern Wellness</span>
                    </h1>

                    <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-light leading-relaxed">
                        Experience authentic Panchakarma and holistic healing in the heart of Pune at Shree Vishwa Swasthya.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
                        <Button size="lg" className="bg-primary hover:bg-primary-light text-white min-w-[200px] text-lg">
                            Book Consultation
                        </Button>
                        <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary-dark min-w-[200px] text-lg">
                            Explore Services
                        </Button>
                    </div>
                </motion.div>
            </Container>

            {/* Scroll indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50"
            >
                <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
                    <div className="w-1 h-2 bg-white/50 rounded-full" />
                </div>
            </motion.div>
        </section>
    );
}
