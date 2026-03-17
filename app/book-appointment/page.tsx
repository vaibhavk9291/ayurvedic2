"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon, Clock, User, CheckCircle } from "lucide-react";
import { useState } from "react";

export default function BookAppointmentPage() {
    const [step, setStep] = useState(1);
    const [selectedDate, setSelectedDate] = useState<string | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);

    const timeSlots = [
        "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
        "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM"
    ];

    return (
        <>
            <Section background="cream" className="pt-32 pb-12">
                <Container>
                    <div className="text-center max-w-2xl mx-auto">
                        <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary-dark mb-4">Book Appointment</h1>
                        <p className="text-lg text-neutral-brown/80">
                            Schedule your consultation with our expert Ayurvedic doctors.
                        </p>
                    </div>
                </Container>
            </Section>

            <Section className="py-8">
                <Container>
                    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row min-h-[600px]">
                        {/* Sidebar / Progress */}
                        <div className="w-full md:w-1/3 bg-primary p-8 text-white">
                            <h3 className="font-serif text-2xl font-bold mb-8">Booking Details</h3>
                            <div className="space-y-8 relative">
                                {/* Step 1 */}
                                <div className={`flex gap-4 relative z-10 ${step >= 1 ? "opacity-100" : "opacity-50"}`}>
                                    <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold shrink-0 ${step > 1 ? "bg-accent border-accent text-primary-dark" : "border-white"}`}>
                                        {step > 1 ? <CheckCircle className="w-5 h-5" /> : "1"}
                                    </div>
                                    <div>
                                        <h4 className="font-bold">Date & Time</h4>
                                        <p className="text-sm text-white/70">Select your preferred slot</p>
                                    </div>
                                </div>

                                {/* Step 2 */}
                                <div className={`flex gap-4 relative z-10 ${step >= 2 ? "opacity-100" : "opacity-50"}`}>
                                    <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold shrink-0 ${step > 2 ? "bg-accent border-accent text-primary-dark" : "border-white"}`}>
                                        {step > 2 ? <CheckCircle className="w-5 h-5" /> : "2"}
                                    </div>
                                    <div>
                                        <h4 className="font-bold">Personal Info</h4>
                                        <p className="text-sm text-white/70">Fill in your details</p>
                                    </div>
                                </div>

                                {/* Step 3 */}
                                <div className={`flex gap-4 relative z-10 ${step >= 3 ? "opacity-100" : "opacity-50"}`}>
                                    <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold shrink-0 ${step === 3 ? "bg-accent border-accent text-primary-dark" : "border-white"}`}>
                                        3
                                    </div>
                                    <div>
                                        <h4 className="font-bold">Confirmation</h4>
                                        <p className="text-sm text-white/70">Review and book</p>
                                    </div>
                                </div>

                                {/* Connector Line */}
                                <div className="absolute top-4 left-4 w-[2px] h-[calc(100%-32px)] bg-white/30 z-0" />
                            </div>

                            {selectedDate && selectedTime && (
                                <div className="mt-12 p-4 bg-white/10 rounded-lg">
                                    <p className="text-sm text-accent mb-2 font-bold uppercase tracking-wider">Your Selection</p>
                                    <div className="flex items-center gap-2 mb-1">
                                        <CalendarIcon className="w-4 h-4" />
                                        <span className="text-sm">{new Date().toLocaleDateString()}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Clock className="w-4 h-4" />
                                        <span className="text-sm">{selectedTime}</span>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Form Area */}
                        <div className="w-full md:w-2/3 p-8 md:p-12 overflow-y-auto">
                            {step === 1 && (
                                <div className="space-y-8 animate-fade-in">
                                    <div>
                                        <h3 className="font-serif text-2xl font-bold text-primary-dark mb-4">Select Date</h3>
                                        <div className="p-4 border rounded-xl bg-gray-50 text-center text-neutral-brown/60">
                                            Calendar Component Placeholder
                                            {/* In a real app, use react-day-picker here */}
                                            <div className="mt-4 flex justify-center gap-2">
                                                {[1, 2, 3].map((d) => (
                                                    <button
                                                        key={d}
                                                        onClick={() => setSelectedDate(new Date().toISOString())}
                                                        className={`px-4 py-2 rounded-lg border ${selectedDate ? "bg-primary text-white border-primary" : "bg-white hover:border-primary"}`}
                                                    >
                                                        {new Date().getDate() + d}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="font-serif text-2xl font-bold text-primary-dark mb-4">Select Time</h3>
                                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                                            {timeSlots.map((time) => (
                                                <button
                                                    key={time}
                                                    onClick={() => setSelectedTime(time)}
                                                    className={`py-2 px-3 rounded-lg text-sm font-medium border transition-all ${selectedTime === time ? "bg-primary text-white border-primary" : "bg-white hover:border-primary text-neutral-brown"}`}
                                                >
                                                    {time}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="pt-4 flex justify-end">
                                        <Button
                                            onClick={() => setStep(2)}
                                            disabled={!selectedDate || !selectedTime}
                                            className="w-full sm:w-auto"
                                        >
                                            Continue
                                        </Button>
                                    </div>
                                </div>
                            )}

                            {step === 2 && (
                                <div className="space-y-6 animate-fade-in">
                                    <h3 className="font-serif text-2xl font-bold text-primary-dark mb-6">Patient Details</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">First Name</label>
                                            <input type="text" className="w-full p-2 border rounded-md" placeholder="John" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Last Name</label>
                                            <input type="text" className="w-full p-2 border rounded-md" placeholder="Doe" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Phone Number</label>
                                        <input type="tel" className="w-full p-2 border rounded-md" placeholder="+91 98765 43210" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Email (Optional)</label>
                                        <input type="email" className="w-full p-2 border rounded-md" placeholder="john@example.com" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Reason for Visit</label>
                                        <textarea className="w-full p-2 border rounded-md" rows={3} placeholder="Briefly describe your health concern..." />
                                    </div>

                                    <div className="pt-4 flex justify-between">
                                        <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
                                        <Button onClick={() => setStep(3)}>Continue</Button>
                                    </div>
                                </div>
                            )}

                            {step === 3 && (
                                <div className="space-y-6 animate-fade-in text-center">
                                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <CheckCircle className="w-8 h-8" />
                                    </div>
                                    <h3 className="font-serif text-3xl font-bold text-primary-dark">Almost Done!</h3>
                                    <p className="text-neutral-brown/80">Please review your appointment details before confirming.</p>

                                    <div className="bg-gray-50 p-6 rounded-xl text-left space-y-3 max-w-sm mx-auto border border-gray-100">
                                        <p><span className="font-semibold">Date:</span> {selectedDate ? new Date().toLocaleDateString() : "-"}</p>
                                        <p><span className="font-semibold">Time:</span> {selectedTime}</p>
                                        <p><span className="font-semibold">Doctor:</span> Dr. Anjali Deshmukh</p>
                                        <p><span className="font-semibold">Treatment:</span> General Consultation</p>
                                    </div>

                                    <div className="pt-8 flex justify-between gap-4">
                                        <Button variant="outline" onClick={() => setStep(2)}>Edit</Button>
                                        <Button className="flex-1 bg-accent hover:bg-accent-dark text-primary-dark">Confirm Appointment</Button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </Container>
            </Section>
        </>
    );
}
