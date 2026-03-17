"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, User, ArrowRight, Tag } from "lucide-react";
import Link from "next/link";

const blogPosts = [
    {
        slug: "ayurveda-for-diabetes",
        title: "10 Ayurvedic Tips for Managing Diabetes Naturally",
        excerpt: "Discover how ancient herbs and diet changes can help regulate blood sugar levels effectively without side effects.",
        author: "Dr. Anjali Deshmukh",
        date: "Jan 15, 2026",
        category: "Disease Management",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2670&auto=format&fit=crop"
    },
    {
        slug: "understanding-prakriti",
        title: "Understanding Your Prakriti: The Key to Health",
        excerpt: "Learn about Vata, Pitta, and Kapha doshas and how knowing your body type can transform your lifestyle.",
        author: "Dr. Rajesh Patil",
        date: "Jan 10, 2026",
        category: "Ayurvedic Wisdom",
        image: "https://images.unsplash.com/photo-1544367563-12123d8965cd?q=80&w=2670&auto=format&fit=crop"
    },
    {
        slug: "seasonal-eating",
        title: "Seasonal Eating According to Ayurveda",
        excerpt: "Why you should eat differently in summer vs winter. A complete guide to Ritucharya (seasonal regimen).",
        author: "Dr. Sneha Kulkarni",
        date: "Jan 05, 2026",
        category: "Nutrition & Diet",
        image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2670&auto=format&fit=crop"
    }
];

export default function BlogListingPage() {
    return (
        <>
            <Section background="sage" className="pb-0 pt-32">
                <Container>
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary-dark mb-4">Health Resources</h1>
                        <p className="text-lg text-neutral-brown/80">
                            Insights, tips, and wisdom from our experts to help you live a healthier, balanced life.
                        </p>
                    </div>
                </Container>
            </Section>

            <Section>
                <Container>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {blogPosts.map((post, index) => (
                            <article key={index} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col h-full group">
                                <div className="h-56 relative overflow-hidden">
                                    <div
                                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                        style={{ backgroundImage: `url("${post.image}")` }}
                                    />
                                    <div className="absolute top-4 left-4">
                                        <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary uppercase tracking-wide flex items-center gap-1">
                                            <Tag className="w-3 h-3" /> {post.category}
                                        </span>
                                    </div>
                                </div>

                                <div className="p-6 flex-grow flex flex-col">
                                    <div className="flex items-center gap-4 text-xs text-neutral-brown/60 mb-3">
                                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                                        <span className="flex items-center gap-1"><User className="w-3 h-3" /> {post.author}</span>
                                    </div>

                                    <h2 className="font-serif text-xl font-bold text-primary-dark mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                                    </h2>

                                    <p className="text-neutral-brown/80 text-sm line-clamp-3 mb-6 flex-grow">
                                        {post.excerpt}
                                    </p>

                                    <Link href={`/blog/${post.slug}`} className="inline-flex items-center text-sm font-bold text-accent-dark hover:text-primary transition-colors mt-auto">
                                        Read Full Article <ArrowRight className="ml-1 w-4 h-4" />
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </Container>
            </Section>
        </>
    );
}
