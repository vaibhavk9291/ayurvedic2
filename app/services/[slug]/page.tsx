"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle2, Clock, Calendar, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

// This would typically come from a CMS or database
const serviceData: Record<string, any> = {
    "panchakarma": {
        title: "Panchakarma Therapy",
        desc: "Complete detoxification and rejuvenation therapies.",
        content: "Panchakarma is the ultimate mind-body healing experience for detoxifying the body, strengthening the immune system, and restoring balance and well-being. It is recommended on a seasonal basis, as well as when an individual feels out of balance or is experiencing illness.",
        benefits: ["Eliminates toxins", "Boosts immunity", "Restores metabolic fire", "Relieves stress"],
        duration: "7 - 21 Days",
        includes: ["Abhyanga (Massage)", "Swedana (Steam)", "Basti (Enema)", "Nasya", "Shirodhara"]
    },
    "diabetes": {
        title: "Diabetes Management",
        desc: "Natural management of blood sugar levels.",
        content: "Our holistic approach to diabetes management involves a combination of herbal medications, dietary modifications, and lifestyle changes. We focus on treating the root cause—metabolic imbalance—rather than just managing blood sugar levels.",
        benefits: ["Regulates blood sugar", "Prevents complications", "Improves metabolism", "Reduces dependency on insulin"],
        duration: "3 - 6 Months",
        includes: ["Dietary Consultation", "Herbal Medications", "Stress Management", "Udvartana"]
    },
    "thyroid": {
        title: "Thyroid Treatment",
        desc: "Balancing hormones through herbal remedies.",
        content: "Ayurveda views thyroid disorders as an imbalance of Agni (digestive fire) and Doshas. Our treatment focuses on correcting this imbalance through specific herbs, diet, and Panchakarma therapies like Nasya and Virechana.",
        benefits: ["Balances hormones", "Improves metabolism", "Reduces weight gain", "Relieves fatigue"],
        duration: "3 - 6 Months",
        includes: ["Nasya", "Virechana", "Herbal Supplements", "Yoga Therapy"]
    }
};

export default function ServiceDetailPage() {
    const params = useParams();
    const slug = params.slug as string;
    const service = serviceData[slug] || {
        title: "Service Not Found",
        desc: "Treatment details not available.",
        content: "Please contact our clinic for more information about this treatment.",
        benefits: [],
        duration: "N/A",
        includes: []
    };

    return (
        <>
            <Section background="white" className="pt-32 pb-12">
                <Container>
                    <Link href="/services" className="inline-flex items-center text-sm font-medium text-neutral-brown mb-6 hover:text-primary transition-colors">
                        <ArrowLeft className="mr-2 w-4 h-4" /> Back to Services
                    </Link>
                    <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary-dark mb-4">{service.title}</h1>
                    <p className="text-xl text-neutral-brown/80 max-w-3xl">{service.desc}</p>
                </Container>
            </Section>

            <Section background="cream">
                <Container>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        <div className="lg:col-span-2 space-y-8">
                            <div className="bg-white p-8 rounded-2xl shadow-sm">
                                <h2 className="font-serif text-2xl font-bold text-primary-dark mb-4">About the Treatment</h2>
                                <p className="text-neutral-brown/80 leading-relaxed text-lg mb-6">
                                    {service.content}
                                </p>

                                <h3 className="font-serif text-xl font-bold text-primary-dark mb-4">Key Benefits</h3>
                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {service.benefits.map((benefit: string, i: number) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                                            <span className="text-neutral-brown/80">{benefit}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Placeholder for Gallery/Image */}
                            <div className="h-[300px] bg-neutral-sage/30 rounded-2xl flex items-center justify-center text-neutral-brown/50">
                                Treatment Image Placeholder
                            </div>
                        </div>

                        <div className="lg:col-span-1">
                            <div className="bg-white p-6 rounded-xl shadow-lg sticky top-24 border border-primary/10">
                                <h3 className="font-serif text-xl font-bold text-primary-dark mb-6">Treatment Details</h3>

                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                            <Clock className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-neutral-brown/60 uppercase font-semibold">Duration</p>
                                            <p className="font-medium text-primary-dark">{service.duration}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                            <ShieldCheck className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-neutral-brown/60 uppercase font-semibold">Includes</p>
                                            <ul className="text-sm font-medium text-primary-dark space-y-1 mt-1">
                                                {service.includes.map((item: string, i: number) => (
                                                    <li key={i}>• {item}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    <div className="pt-4 border-t border-gray-100">
                                        <Button className="w-full h-12 text-lg">Book Consultation</Button>
                                        <p className="text-xs text-center text-neutral-brown/60 mt-3">
                                            Consultation required before treatment
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Container>
            </Section>
        </>
    );
}
