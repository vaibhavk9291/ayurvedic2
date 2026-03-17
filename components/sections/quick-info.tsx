"use client";

import { Container } from "@/components/ui/container";
import { UserCheck, Calendar, Star, Leaf } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
    {
        icon: Calendar,
        value: "15+",
        label: "Years Experience",
    },
    {
        icon: UserCheck,
        value: "10,000+",
        label: "Happy Patients",
    },
    {
        icon: Star,
        value: "4.9/5",
        label: "Google Rating",
    },
    {
        icon: Leaf,
        value: "50+",
        label: "Therapies Offered",
    },
];

export function QuickInfo() {
    return (
        <div className="bg-primary shadow-xl relative z-30 -mt-10 md:-mt-16 mx-4 md:mx-auto max-w-6xl rounded-2xl overflow-hidden">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-primary-light/30">
                {stats.map((stat, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        className="p-6 md:p-8 flex flex-col items-center justify-center text-center group hover:bg-primary-light/10 transition-colors"
                    >
                        <div className="mb-3 p-3 bg-white/10 rounded-full text-accent group-hover:scale-110 transition-transform duration-300">
                            <stat.icon className="w-6 h-6" />
                        </div>
                        <h3 className="text-3xl font-serif font-bold text-white mb-1">{stat.value}</h3>
                        <p className="text-primary-foreground/80 text-sm uppercase tracking-wide font-medium">{stat.label}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
