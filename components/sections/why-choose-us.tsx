"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { ShieldCheck, UserPlus, FileHeart, Stethoscope, Trophy, Leaf } from "lucide-react";

const features = [
    {
        icon: Leaf,
        title: "Authentic Treatments",
        desc: "We strictly follow traditional Kerala Panchakarma therapies using pure herbal medicines.",
    },
    {
        icon: UserPlus,
        title: "Qualified Doctors",
        desc: "Treatments guided by experienced MD Ayurvedic doctors with years of clinical practice.",
    },
    {
        icon: FileHeart,
        title: "Personalized Care",
        desc: "Every individual is unique. We design custom treatment plans based on your Prakriti.",
    },
    {
        icon: Stethoscope,
        title: "Modern Facilities",
        desc: "Traditional wisdom meets modern hygiene and comfort standards in our clinic.",
    },
    {
        icon: Trophy,
        title: "Proven Results",
        desc: "High success rates in treating chronic conditions like Diabetes, PCOD, and Spine disorders.",
    },
    {
        icon: ShieldCheck,
        title: "Holistic Approach",
        desc: "We treat the root cause of the disease, not just the symptoms, for long-lasting health.",
    },
];

export function WhyChooseUs() {
    return (
        <Section background="sage">
            <Container>
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-dark mb-4">Why Vishwa Swasthya?</h2>
                    <p className="text-neutral-brown/80">
                        We combine ancient wisdom with compassion to provide the best possible care for your well-being.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="flex gap-4 p-6 bg-white/50 rounded-xl hover:bg-white transition-colors duration-300 shadow-sm hover:shadow-md">
                            <div className="shrink-0">
                                <div className="h-12 w-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                                    <feature.icon className="w-6 h-6" />
                                </div>
                            </div>
                            <div>
                                <h3 className="font-serif font-bold text-xl text-primary-dark mb-2">{feature.title}</h3>
                                <p className="text-sm text-neutral-brown/80 leading-relaxed">{feature.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
