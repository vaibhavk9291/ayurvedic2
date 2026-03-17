"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Calendar, User, ArrowLeft, Share2, Clock } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function BlogPostPage() {
    const params = useParams();
    const slug = params.slug as string;

    // Placeholder data - In real app, fetch based on slug
    const post = {
        title: "10 Ayurvedic Tips for Managing Diabetes Naturally",
        author: "Dr. Anjali Deshmukh",
        date: "Jan 15, 2026",
        category: "Disease Management",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2670&auto=format&fit=crop",
        content: (
            <div className="space-y-6 text-neutral-brown/80 leading-relaxed">
                <p>Diabetes Mellitus (Madhumeha) is becoming a global epidemic. In Ayurveda, it is classified under Vataja Prameha. While modern medicine focuses on managing blood sugar levels, Ayurveda aims to treat the root cause—metabolic imbalance and insulin resistance.</p>

                <h3 className="text-2xl font-serif font-bold text-primary-dark mt-8 mb-4">1. Use Turmeric and Amla</h3>
                <p>A mix of Turmeric (Haldi) and Indian Gooseberry (Amla) juice is considered one of the most potent remedies for diabetes. It helps boost immunity and regulates insulin sensitivity.</p>

                <h3 className="text-2xl font-serif font-bold text-primary-dark mt-8 mb-4">2. Manage Stress (Manas Chikitsa)</h3>
                <p>Stress aggravates Vata and imbalances digestion. Regular practice of Pranayama (Anulom Vilom) and meditation can significantly lower stress hormones.</p>

                <h3 className="text-2xl font-serif font-bold text-primary-dark mt-8 mb-4">3. Cinnamon Tea</h3>
                <p>Cinnamon improves glucose uptake by cells. Drinking cinnamon tea post-meals can prevent blood sugar spikes.</p>

                <p className="mt-8 italic font-medium p-4 bg-primary/5 border-l-4 border-primary rounded-r-lg">
                    Note: These tips are supportive measures. Please consult a qualified Ayurvedic physician before stopping any ongoing medication.
                </p>
            </div>
        )
    };

    return (
        <>
            <div className="relative h-[60vh] min-h-[400px]">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url("${post.image}")` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                <Container className="relative h-full flex flex-col justify-end pb-12 z-10 text-white">
                    <Link href="/blog" className="inline-flex items-center text-white/80 hover:text-white mb-6">
                        <ArrowLeft className="mr-2 w-4 h-4" /> Back to Resources
                    </Link>

                    <div className="flex items-center gap-4 text-sm mb-4">
                        <span className="bg-accent text-primary-dark px-3 py-1 rounded-full font-bold uppercase tracking-wider text-xs">
                            {post.category}
                        </span>
                        <span className="flex items-center gap-1 opacity-80"><Calendar className="w-4 h-4" /> {post.date}</span>
                        <span className="flex items-center gap-1 opacity-80"><Clock className="w-4 h-4" /> 5 Min Read</span>
                    </div>

                    <h1 className="font-serif text-4xl md:text-6xl font-bold leading-tight max-w-4xl">
                        {post.title}
                    </h1>

                    <div className="flex items-center gap-4 mt-6">
                        <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur border border-white/30 flex items-center justify-center">
                            <User className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="font-bold text-lg">{post.author}</p>
                            <p className="text-sm opacity-70">Senior Ayurvedic Physician</p>
                        </div>
                    </div>
                </Container>
            </div>

            <Section>
                <Container>
                    <div className="max-w-3xl mx-auto">
                        <article className="prose prose-lg prose-headings:font-serif prose-headings:text-primary-dark prose-p:text-neutral-brown/80 mb-12">
                            {post.content}
                        </article>

                        <div className="border-t border-gray-200 pt-8 flex justify-between items-center">
                            <div>
                                <p className="text-sm text-neutral-brown/60 mb-2">Share this article</p>
                                <div className="flex gap-2">
                                    <Button size="sm" variant="outline" className="rounded-full"><Share2 className="w-4 h-4 mr-2" /> Share</Button>
                                </div>
                            </div>
                        </div>

                        <div className="mt-16 bg-cream rounded-2xl p-8 text-center border border-primary/10 bg-neutral-cream">
                            <h3 className="font-serif text-2xl font-bold text-primary-dark mb-4">Have Questions?</h3>
                            <p className="text-neutral-brown/80 mb-6">
                                Book a consultation with {post.author} to discuss your health concerns in detail.
                            </p>
                            <Button size="lg" className="bg-primary text-white">Book Appointment</Button>
                        </div>
                    </div>
                </Container>
            </Section>
        </>
    );
}
