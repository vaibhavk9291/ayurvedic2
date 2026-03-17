"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Droplets, Activity, Thermometer, Accessibility, HeartPulse, Sparkles, User, Brain, Utensils, Baby, Flower } from "lucide-react";
import Link from "next/link";

const allServices = [
    { icon: Droplets, title: "Panchakarma", desc: "Complete detoxification and rejuvenation therapies.", href: "/services/panchakarma" },
    { icon: Activity, title: "Diabetes Management", desc: "Natural management of blood sugar levels.", href: "/services/diabetes" },
    { icon: Thermometer, title: "Thyroid Treatment", desc: "Balancing hormones through herbal remedies.", href: "/services/thyroid" },
    { icon: HeartPulse, title: "PCOD/PCOS Care", desc: "Holistic care for women's hormonal health.", href: "/services/pcod" },
    { icon: Accessibility, title: "Joint & Spine Care", desc: "Relief from arthritis, back pain, and sciatica.", href: "/services/joint-pain" },
    { icon: Sparkles, title: "Skin Disorders", desc: "Treating psoriasis, eczema, and acne naturally.", href: "/services/skin" },
    { icon: User, title: "Garbh Sanskar", desc: "Pre-natal care for a healthy mother and baby.", href: "/services/garbh-sanskar" },
    { icon: Utensils, title: "Weight Management", desc: "Sustainable weight loss through diet and therapy.", href: "/services/weight-loss" },
    { icon: Baby, title: "Infertility Treatment", desc: "Supporting conception through natural methods.", href: "/services/infertility" },
    { icon: Brain, title: "Stress & Mental Health", desc: "Ayurvedic solutions for anxiety and stress.", href: "/services/mental-health" },
    { icon: Flower, title: "Beauty & Wellness", desc: "Natural beauty treatments and rejuvenation.", href: "/services/beauty" }
];

export default function ServicesPage() {
    return (
        <>
            <Section background="sage" className="pb-0 pt-32">
                <Container>
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary-dark mb-6">Our Treatments & Services</h1>
                        <p className="text-lg text-neutral-brown/80 leading-relaxed">
                            We offer a comprehensive range of Ayurvedic treatments, from classical Panchakarma to specialized care for chronic lifestyle diseases.
                        </p>
                    </div>
                </Container>
            </Section>

            <Section>
                <Container>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {allServices.map((service, index) => (
                            <Card key={index} className="h-full flex flex-col hover:border-primary/50 group transition-all duration-300">
                                <CardHeader>
                                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                        <service.icon className="w-6 h-6" />
                                    </div>
                                    <CardTitle className="mb-2 group-hover:text-primary-dark transition-colors">{service.title}</CardTitle>
                                    <CardDescription>{service.desc}</CardDescription>
                                </CardHeader>
                                <CardFooter className="mt-auto pt-0">
                                    <Link href={service.href} className="w-full">
                                        <Button variant="outline" className="w-full group/btn">
                                            View Details <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                        </Button>
                                    </Link>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                </Container>
            </Section>
        </>
    );
}
