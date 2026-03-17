"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
    return (
        <>
            <Section background="sage" className="pb-0 pt-32">
                <Container>
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary-dark mb-6">Contact Us</h1>
                        <p className="text-lg text-neutral-brown/80 leading-relaxed">
                            We are here to help you on your journey to wellness. Reach out to us for appointments, inquiries, or just to say hello.
                        </p>
                    </div>
                </Container>
            </Section>

            <Section>
                <Container>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Info */}
                        <div className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Card className="p-6 border-none shadow-md bg-white hover:shadow-lg transition-shadow">
                                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
                                        <Phone className="w-5 h-5" />
                                    </div>
                                    <h3 className="font-serif font-bold text-lg text-primary-dark mb-2">Phone</h3>
                                    <p className="text-neutral-brown/80">+91 98765 43210</p>
                                    <p className="text-neutral-brown/80">+91 020 1234 5678</p>
                                </Card>

                                <Card className="p-6 border-none shadow-md bg-white hover:shadow-lg transition-shadow">
                                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <h3 className="font-serif font-bold text-lg text-primary-dark mb-2">Email</h3>
                                    <p className="text-neutral-brown/80">info@vishwaswasthya.com</p>
                                    <p className="text-neutral-brown/80">support@vishwaswasthya.com</p>
                                </Card>
                            </div>

                            <Card className="p-6 border-none shadow-md bg-white hover:shadow-lg transition-shadow">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                                        <MapPin className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="font-serif font-bold text-lg text-primary-dark mb-2">Visit Us</h3>
                                        <p className="text-neutral-brown/80 leading-relaxed">
                                            123, Wellness Avenue, Near Ayurveda College,<br />
                                            Shivajinagar, Pune, Maharashtra 411005
                                        </p>
                                    </div>
                                </div>
                            </Card>

                            <Card className="p-6 border-none shadow-md bg-white hover:shadow-lg transition-shadow">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                                        <Clock className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="font-serif font-bold text-lg text-primary-dark mb-2">Clinic Hours</h3>
                                        <div className="space-y-1 text-neutral-brown/80">
                                            <div className="flex justify-between w-full max-w-xs">
                                                <span>Mon - Sat:</span>
                                                <span>9:00 AM - 8:00 PM</span>
                                            </div>
                                            <div className="flex justify-between w-full max-w-xs">
                                                <span>Sunday:</span>
                                                <span>10:00 AM - 2:00 PM</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </div>

                        {/* Contact Form */}
                        <div className="bg-white p-8 rounded-2xl shadow-lg border border-primary/10">
                            <h2 className="font-serif text-2xl font-bold text-primary-dark mb-6">Send us a Message</h2>
                            <form className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-neutral-brown">First Name</label>
                                        <input type="text" className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="John" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-neutral-brown">Last Name</label>
                                        <input type="text" className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="Doe" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-neutral-brown">Email</label>
                                    <input type="email" className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="john@example.com" />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-neutral-brown">Phone</label>
                                    <input type="tel" className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="+91 98765 43210" />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-neutral-brown">Subject</label>
                                    <select className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all bg-white">
                                        <option>General Inquiry</option>
                                        <option>Appointment Request</option>
                                        <option>Treatment Information</option>
                                        <option>Feedback</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-neutral-brown">Message</label>
                                    <textarea rows={4} className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="How can we help you?" />
                                </div>

                                <Button type="submit" className="w-full h-12 text-lg">Send Message</Button>
                            </form>
                        </div>
                    </div>
                </Container>
            </Section>

            {/* Map Section */}
            <section className="h-[400px] w-full bg-gray-200 relative">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.245805565538!2d73.8450043152063!3d18.51775798741065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c079147eb6b7%3A0xb3656bf8f47fa3cb!2sShivajinagar%2C%20Pune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1676964245645!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                />
            </section>
        </>
    );
}
