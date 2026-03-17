"use client";

import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Phone, CalendarCheck } from "lucide-react";

export function CTASection() {
    return (
        <section className="relative py-24 overflow-hidden">
            {/* Background with overlay */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage: 'url("https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2670&auto=format&fit=crop")', // Placeholder: Herbs/Hands
                    filter: "brightness(0.3)"
                }}
            />
            <div className="absolute inset-0 bg-primary-dark/80" />

            <Container className="relative z-10 text-center text-white">
                <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
                    Ready to Begin Your Healing Journey?
                </h2>
                <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
                    Book a consultation with our expert Ayurvedic doctors today and take the first step towards holistic wellness.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                    <Button size="lg" className="bg-accent hover:bg-accent-light text-primary-dark font-semibold min-w-[220px] h-14 text-lg">
                        <CalendarCheck className="mr-2 w-5 h-5" />
                        Book Appointment Online
                    </Button>
                    <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary-dark min-w-[220px] h-14 text-lg">
                        <Phone className="mr-2 w-5 h-5" />
                        Call Us Now
                    </Button>
                </div>
            </Container>
        </section>
    );
}
