"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
    {
        name: "Rajesh K.",
        treatment: "Panchakarma Therapy",
        rating: 5,
        text: "The 14-day Panchakarma treatment was a life-changing experience. My chronic back pain is gone, and I feel 10 years younger. The doctors and staff are incredibly supportive and professional.",
        location: "Pune",
    },
    {
        name: "Sarah M.",
        treatment: "PCOD Treatment",
        rating: 5,
        text: "I was struggling with PCOD for years. Within 3 months of Dr. Anjali's treatment and diet plan, my cycles regularized. Highly recommend Shree Vishwa Swasthya for authentic ayurvedic care.",
        location: "Mumbai",
    },
    {
        name: "Amit Deshmukh",
        treatment: "Stress Management",
        rating: 5,
        text: "The environment here is so peaceful. The Shirodhara therapy helped me immensely with my anxiety and sleep issues. It's not just a clinic, it's a healing sanctuary.",
        location: "Pune",
    },
];

export function TestimonialsSection() {
    return (
        <Section background="white">
            <Container>
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-dark mb-4">Healing Stories</h2>
                    <p className="text-neutral-brown/80">
                        Hear from our patients who have experienced the transformative power of Ayurveda.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <Card key={index} className="relative bg-neutral-cream/30 border-none shadow-sm hover:shadow-md transition-all">
                            <div className="absolute top-6 right-6 text-primary/10">
                                <Quote className="w-12 h-12" />
                            </div>
                            <CardContent className="pt-8 px-8 pb-8">
                                <div className="flex gap-1 mb-4 text-accent">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className={`w-4 h-4 ${i < testimonial.rating ? "fill-current" : "text-gray-300"}`} />
                                    ))}
                                </div>
                                <p className="text-neutral-brown/90 italic mb-6 leading-relaxed relative z-10">
                                    "{testimonial.text}"
                                </p>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-serif font-bold text-primary">
                                        {testimonial.name[0]}
                                    </div>
                                    <div>
                                        <h4 className="font-serif font-bold text-primary-dark">{testimonial.name}</h4>
                                        <p className="text-xs text-neutral-brown/60 uppercase tracking-wide">{testimonial.treatment}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
