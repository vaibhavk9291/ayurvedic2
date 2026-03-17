import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Facebook, Instagram, Youtube, Linkedin, Twitter, MapPin, Phone, Mail, Clock } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-primary-dark text-white pt-16 pb-8">
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Column 1: About */}
                    <div className="space-y-4">
                        <div className="flex flex-col">
                            <span className="font-serif font-bold text-2xl text-accent">
                                Shree Vishwa Swasthya
                            </span>
                            <span className="text-xs uppercase tracking-wider opacity-80">
                                Ayurved & Panchakarma
                            </span>
                        </div>
                        <p className="text-white/80 text-sm leading-relaxed">
                            Experience the healing power of authentic Ayurveda. We provide personalized treatments for chronic ailments and holistic wellness solutions.
                        </p>
                        <div className="flex gap-4">
                            <Link href="#" className="p-2 bg-white/10 rounded-full hover:bg-accent hover:text-primary-dark transition-colors">
                                <Facebook className="w-4 h-4" />
                            </Link>
                            <Link href="#" className="p-2 bg-white/10 rounded-full hover:bg-accent hover:text-primary-dark transition-colors">
                                <Instagram className="w-4 h-4" />
                            </Link>
                            <Link href="#" className="p-2 bg-white/10 rounded-full hover:bg-accent hover:text-primary-dark transition-colors">
                                <Youtube className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h3 className="font-serif text-lg font-semibold mb-6 text-accent">Quick Links</h3>
                        <ul className="space-y-3 text-sm text-white/80">
                            <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
                            <li><Link href="/about" className="hover:text-accent transition-colors">About Us</Link></li>
                            <li><Link href="/services" className="hover:text-accent transition-colors">Services</Link></li>
                            <li><Link href="/doctors" className="hover:text-accent transition-colors">Our Doctors</Link></li>
                            <li><Link href="/blog" className="hover:text-accent transition-colors">Health Blog</Link></li>
                            <li><Link href="/contact" className="hover:text-accent transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Services */}
                    <div>
                        <h3 className="font-serif text-lg font-semibold mb-6 text-accent">Our Services</h3>
                        <ul className="space-y-3 text-sm text-white/80">
                            <li><Link href="/services/panchakarma" className="hover:text-accent transition-colors">Panchakarma Therapy</Link></li>
                            <li><Link href="/services/diabetes" className="hover:text-accent transition-colors">Diabetes Reversal</Link></li>
                            <li><Link href="/services/thyroid" className="hover:text-accent transition-colors">Thyroid Management</Link></li>
                            <li><Link href="/services/joint-pain" className="hover:text-accent transition-colors">Joint Pain & Arthritis</Link></li>
                            <li><Link href="/services/garbh-sanskar" className="hover:text-accent transition-colors">Garbh Sanskar</Link></li>
                            <li><Link href="/services/skin" className="hover:text-accent transition-colors">Skin Disorders</Link></li>
                        </ul>
                    </div>

                    {/* Column 4: Contact */}
                    <div>
                        <h3 className="font-serif text-lg font-semibold mb-6 text-accent">Contact Info</h3>
                        <ul className="space-y-4 text-sm text-white/80">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                                <span>123, Wellness Avenue, near Ayurveda College, Pune, Maharashtra 411001</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-accent shrink-0" />
                                <a href="tel:+919876543210" className="hover:text-accent">+91 98765 43210</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-accent shrink-0" />
                                <a href="mailto:info@vishwaswasthya.com" className="hover:text-accent">info@vishwaswasthya.com</a>
                            </li>
                            <li className="flex items-start gap-3">
                                <Clock className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                                <div>
                                    <p>Mon - Sat: 9:00 AM - 8:00 PM</p>
                                    <p>Sun: 10:00 AM - 2:00 PM</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/60">
                    <p>&copy; {new Date().getFullYear()} Shree Vishwa Swasthya. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-white">Terms & Conditions</Link>
                    </div>
                </div>
            </Container>
        </footer>
    );
}
