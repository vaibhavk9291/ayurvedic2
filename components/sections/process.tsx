"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { ClipboardList, Stethoscope, HandHeart, Activity } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
    {
        icon: ClipboardList,
        title: "Initial Consultation",
        desc: "Detailed Prakriti assessment and diagnosis by our experts.",
    },
    {
        icon: Stethoscope,
        title: "Personalized Plan",
        desc: "Customized treatment plan designed specifically for your dosha.",
    },
    {
        icon: HandHeart,
        title: "Therapy Sessions",
        desc: "Authentic Panchakarma therapies and herbal medications.",
    },
    {
        icon: Activity,
        title: "Follow-up Care",
        desc: "Continuous monitoring and lifestyle guidance for sustained health.",
    },
];

export function ProcessSection() {
    return (
        <Section background="cream">
            <Container>
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-dark mb-4">Your Journey to Wellness</h2>
                    <p className="text-neutral-brown/80">
                        A structured path to holistic healing, ensuring every step is monitored for best results.
                    </p>
                </div>

                <div className="relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-primary/20 -translate-y-1/2 z-0" />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2, duration: 0.5 }}
                                className="bg-white p-8 rounded-xl shadow-lg border-2 border-transparent hover:border-primary/30 transition-all text-center flex flex-col items-center group"
                            >
                                <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center mb-6 text-2xl font-bold group-hover:scale-110 transition-transform duration-300">
                                    <step.icon className="w-8 h-8" />
                                </div>
                                <h3 className="font-serif font-bold text-xl text-primary-dark mb-3 leading-tight">
                                    {index + 1}. {step.title}
                                </h3>
                                <p className="text-sm text-neutral-brown/80">
                                    {step.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </Container>
        </Section>
    );
}
