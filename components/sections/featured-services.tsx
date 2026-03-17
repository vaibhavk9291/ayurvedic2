"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Droplets, Activity, Thermometer, Accessibility, HeartPulse, Sparkles, User, Brain, Search, Utensils } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const services = [
    { icon: Droplets, title: "Panchakarma", desc: "Complete detoxification and rejuvenation therapies.", href: "/services/panchakarma" },
    { icon: Activity, title: "Diabetes Care", desc: "Natural management of blood sugar levels.", href: "/services/diabetes" },
    { icon: Thermometer, title: "Thyroid Treatment", desc: "Balancing hormones through herbal remedies.", href: "/services/thyroid" },
    { icon: HeartPulse, title: "PCOD/PCOS", desc: "Holistic care for women's hormonal health.", href: "/services/pcod" },
    { icon: Accessibility, title: "Joint & Spine", desc: "Relief from arthritis, back pain, and sciatica.", href: "/services/joint-pain" },
    { icon: Sparkles, title: "Skin Disorders", desc: "Treating psoriasis, eczema, and acne naturally.", href: "/services/skin" },
    { icon: User, title: "Garbh Sanskar", desc: "Pre-natal care for a healthy mother and baby.", href: "/services/garbh-sanskar" },
    { icon: Utensils, title: "Weight Mgmt", desc: "Sustainable weight loss through diet and therapy.", href: "/services/weight-loss" },
];

export function FeaturedServices() {
    return (
        <Section background="white">
            <Container>
                <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
                    <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-primary-dark">Our Specialized Treatments</h2>
                    <p className="text-neutral-brown/70 text-lg">
                        We offer a wide range of authentic Ayurvedic therapies tailored to your specific health needs.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                        >
                            <Card className="h-full flex flex-col items-center text-center hover:border-primary/50 group bg-neutral-gray/30 hover:bg-white transition-all duration-300">
                                <CardHeader>
                                    <div className="h-16 w-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                        <service.icon className="w-8 h-8" />
                                    </div>
                                    <CardTitle className="mb-2 group-hover:text-primary-dark transition-colors">{service.title}</CardTitle>
                                    <CardDescription>{service.desc}</CardDescription>
                                </CardHeader>
                                <CardFooter className="mt-auto pt-0">
                                    <Link href={service.href} className="text-sm font-medium text-primary hover:text-primary-dark flex items-center gap-1 group/link">
                                        Learn More <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                                    </Link>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <Button className="min-w-[200px]" size="lg">View All Services</Button>
                </div>
            </Container>
        </Section>
    );
}
