"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function WelcomeSection() {
    return (
        <Section background="cream">
            <Container>
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="flex-1 space-y-6"
                    >
                        <div className="inline-block px-3 py-1 bg-accent/10 rounded-full text-accent-dark text-sm font-semibold tracking-wide uppercase mb-2">
                            Welcome to Vishwa Swasthya
                        </div>

                        <h2 className="font-serif text-4xl lg:text-5xl font-bold text-primary-dark leading-tight">
                            Experience the True Essence of <span className="text-primary italic">Ayurvedic Healing</span>
                        </h2>

                        <p className="text-lg text-neutral-brown/80 leading-relaxed">
                            Founded with a vision to bring authentic Ayurvedic wisdom to modern life, Shree Vishwa Swasthya stands as a beacon of holistic health in Pune. We believe that true wellness comes from balancing the body, mind, and spirit.
                        </p>

                        <p className="text-neutral-brown/80 leading-relaxed">
                            Our clinic combines traditional diagnostic methods (Nadi Pariksha) with modern amenities to provide effective treatments for chronic ailments. Whether you seek relief from pain, detoxification through Panchakarma, or preventive care, our expert team is dedicated to your well-being.
                        </p>

                        <div className="pt-4">
                            <Button variant="outline" className="group">
                                Learn More About Us <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </div>
                    </motion.div>

                    {/* Image Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="flex-1 relative group"
                    >
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                            <div className="aspect-[4/3] relative">
                                {/* Placeholder Image */}
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                    style={{
                                        backgroundImage: 'url("https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=2670&auto=format&fit=crop")'
                                    }}
                                />
                                <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-300" />
                            </div>
                        </div>

                        {/* Decorative Element */}
                        <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-accent/20 rounded-full blur-2xl z-0" />
                        <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl z-0" />
                    </motion.div>

                </div>
            </Container>
        </Section>
    );
}
