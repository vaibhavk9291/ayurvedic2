"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { User } from "lucide-react";

const doctors = [
    {
        name: "Dr. Anjali Deshmukh",
        qual: "B.A.M.S, M.D. (Ayurveda)",
        spec: "Panchakarma Specialist",
        exp: "15 Years Experience",
        bio: "Specializes in chronic disease reversal and women's health. Passionate about Garbh Sanskar.",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=2670&auto=format&fit=crop", // Placeholder
    },
    {
        name: "Dr. Rajesh Patil",
        qual: "B.A.M.S, Ph.D. (Ayurveda)",
        spec: "Spine & Joint Care",
        exp: "18 Years Experience",
        bio: "Expert in treating joint disorders, spine issues, and sports injuries using Marma therapy.",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2670&auto=format&fit=crop", // Placeholder
    },
    {
        name: "Dr. Sneha Kulkarni",
        qual: "B.A.M.S, P.G.D. (Dietetics)",
        spec: "Diet & Lifestyle Consultant",
        exp: "10 Years Experience",
        bio: "Focuses on preventive health through personalized diet plans and lifestyle modifications.",
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=2670&auto=format&fit=crop", // Placeholder
    },
];

export function DoctorsSection() {
    return (
        <Section background="default">
            <Container>
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-dark mb-4">Meet Our Experts</h2>
                    <p className="text-neutral-brown/80">
                        Our team of highly qualified doctors is dedicated to guiding you on your path to wellness.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {doctors.map((doctor, index) => (
                        <Card key={index} className="overflow-hidden group border-none shadow-md hover:shadow-xl transition-all duration-300">
                            <div className="h-64 overflow-hidden relative">
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                                    style={{ backgroundImage: `url("${doctor.image}")` }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                    <Button variant="secondary" className="w-full">Book Appointment</Button>
                                </div>
                            </div>
                            <CardHeader className="text-center pb-2">
                                <h3 className="font-serif text-xl font-bold text-primary-dark">{doctor.name}</h3>
                                <p className="text-sm font-medium text-accent-dark tracking-wide">{doctor.spec}</p>
                                <p className="text-xs text-neutral-brown/60 uppercase">{doctor.qual}</p>
                            </CardHeader>
                            <CardContent className="text-center">
                                <div className="w-12 h-[1px] bg-primary/20 mx-auto my-3"></div>
                                <p className="text-sm text-neutral-brown/80 line-clamp-2">{doctor.bio}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
