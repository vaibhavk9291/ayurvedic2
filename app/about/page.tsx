"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Users, Target, Heart } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
    return (
        <>
            <Section background="sage" className="pb-0 pt-32">
                <Container>
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary-dark mb-6">Our Story</h1>
                        <p className="text-lg text-neutral-brown/80 leading-relaxed">
                            Shree Vishwa Swasthya started with a simple belief: the ancient wisdom of Ayurveda holds the key to modern wellness. Founded in 2010 by Dr. Anjali Deshmukh and Dr. Rajesh Patil, our clinic has grown from a small consultation room to a comprehensive center for holistic healing.
                        </p>
                    </div>
                </Container>
            </Section>

            <Section>
                <Container>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
                            <div
                                className="absolute inset-0 bg-cover bg-center"
                                style={{
                                    backgroundImage: 'url("https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2670&auto=format&fit=crop")'
                                }}
                            />
                        </div>
                        <div className="space-y-6">
                            <h2 className="font-serif text-3xl font-bold text-primary-dark">Merging Tradition with Science</h2>
                            <p className="text-neutral-brown/80 leading-relaxed">
                                We adhere strictly to the classical texts of Ayurveda while embracing modern diagnostic tools. Our facility is designed to provide authentic Kerala Panchakarma therapies in a hygienic, comfortable, and serene environment.
                            </p>
                            <p className="text-neutral-brown/80 leading-relaxed">
                                Over the years, we have successfully treated over 10,000 patients suffering from chronic lifestyle disorders like Diabetes, Thyroid, Infertility, and Spine issues. Our success lies in our personalized approach—treating the individual, not just the disease.
                            </p>
                        </div>
                    </div>
                </Container>
            </Section>

            <Section background="cream">
                <Container>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                                <Target className="w-6 h-6" />
                            </div>
                            <h3 className="font-serif text-xl font-bold text-primary-dark mb-3">Our Mission</h3>
                            <p className="text-neutral-brown/80">
                                To make authentic Ayurvedic healthcare accessible, effective, and relevant for the modern world, helping individuals achieve optimal health naturally.
                            </p>
                        </div>

                        <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                                <Users className="w-6 h-6" />
                            </div>
                            <h3 className="font-serif text-xl font-bold text-primary-dark mb-3">Our Vision</h3>
                            <p className="text-neutral-brown/80">
                                To be a global leader in evidence-based Ayurveda, recognized for our clinical excellence, compassionate care, and commitment to education.
                            </p>
                        </div>

                        <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                                <Heart className="w-6 h-6" />
                            </div>
                            <h3 className="font-serif text-xl font-bold text-primary-dark mb-3">Our Values</h3>
                            <p className="text-neutral-brown/80">
                                Integrity in practice, purity in medicines, compassion in care, and continuous pursuit of knowledge are the pillars of our institution.
                            </p>
                        </div>
                    </div>
                </Container>
            </Section>
        </>
    );
}
