"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { ArrowRight, CheckCircle } from "lucide-react";

// Simplified quiz logic for demonstration
const questions = [
    {
        id: 1,
        text: "How would you describe your body frame?",
        options: [
            { text: "Thin, lean, prominent joints", dosha: "vata" },
            { text: "Medium build, muscular", dosha: "pitta" },
            { text: "Large, sturdy, heavy build", dosha: "kapha" },
        ],
    },
    {
        id: 2,
        text: "How is your skin texture usually?",
        options: [
            { text: "Dry, rough, cool to touch", dosha: "vata" },
            { text: "Sensitive, reddish, warm", dosha: "pitta" },
            { text: "Oily, smooth, soft, cool", dosha: "kapha" },
        ],
    },
    {
        id: 3,
        text: "How is your digestion?",
        options: [
            { text: "Irregular, variable appetite", dosha: "vata" },
            { text: "Strong, sharp hunger, fast digestion", dosha: "pitta" },
            { text: "Slow, steady, can skip meals", dosha: "kapha" },
        ],
    },
    {
        id: 4,
        text: "How is your sleep pattern?",
        options: [
            { text: "Light, interrupted, trouble falling asleep", dosha: "vata" },
            { text: "Moderate, but sound", dosha: "pitta" },
            { text: "Deep, heavy, difficulty waking up", dosha: "kapha" },
        ],
    },
    {
        id: 5,
        text: "How do you react to stress?",
        options: [
            { text: "Anxious, fearful, worry a lot", dosha: "vata" },
            { text: "Irritable, angry, impatient", dosha: "pitta" },
            { text: "Calm, withdrawn, possessive", dosha: "kapha" },
        ],
    },
];

export default function PrakritiTestPage() {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState<Record<number, string>>({});
    const [result, setResult] = useState<string | null>(null);

    const handleAnswer = (dosha: string) => {
        const newAnswers = { ...answers, [questions[currentQuestion].id]: dosha };
        setAnswers(newAnswers);

        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
        } else {
            calculateResult(newAnswers);
        }
    };

    const calculateResult = (finalAnswers: Record<number, string>) => {
        const counts = { vata: 0, pitta: 0, kapha: 0 };
        Object.values(finalAnswers).forEach((dosha) => {
            counts[dosha as keyof typeof counts]++;
        });

        // Find the dominant dosha
        const max = Math.max(...Object.values(counts));
        const dominant = Object.keys(counts).find((key) => counts[key as keyof typeof counts] === max);
        setResult(dominant || "Tridosha");
    };

    return (
        <>
            <Section background="sage" className="pt-32 pb-12">
                <Container>
                    <div className="text-center max-w-2xl mx-auto">
                        <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary-dark mb-4">Prakriti Analysis</h1>
                        <p className="text-lg text-neutral-brown/80">
                            Discover your unique body constitution (Dosha) to guide your lifestyle and diet choices.
                        </p>
                    </div>
                </Container>
            </Section>

            <Section>
                <Container>
                    <div className="max-w-2xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-primary/10 min-h-[400px] flex flex-col justify-center">
                        {!result ? (
                            <div className="space-y-8 animate-fade-in">
                                <div className="flex justify-between items-center mb-6">
                                    <span className="text-sm font-bold text-primary uppercase tracking-wider">
                                        Question {currentQuestion + 1} of {questions.length}
                                    </span>
                                    <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-accent transition-all duration-500"
                                            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                                        />
                                    </div>
                                </div>

                                <h2 className="font-serif text-2xl font-bold text-neutral-brown mb-8 leading-relaxed">
                                    {questions[currentQuestion].text}
                                </h2>

                                <div className="space-y-4">
                                    {questions[currentQuestion].options.map((option, index) => (
                                        <button
                                            key={index}
                                            onClick={() => handleAnswer(option.dosha)}
                                            className="w-full text-left p-4 rounded-xl border border-gray-200 hover:border-primary hover:bg-primary/5 transition-all duration-200 group flex justify-between items-center"
                                        >
                                            <span className="text-neutral-brown group-hover:text-primary-dark font-medium">{option.text}</span>
                                            <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-primary opacity-0 group-hover:opacity-100 transition-all" />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className="text-center space-y-6 animate-fade-in">
                                <div className="w-20 h-20 bg-primary text-white rounded-full flex items-center justify-center mx-auto text-3xl font-bold capitalize shadow-lg mb-6">
                                    {result[0]}
                                </div>

                                <h2 className="font-serif text-4xl font-bold text-primary-dark capitalize">
                                    You are {result} Predominant!
                                </h2>

                                <p className="text-lg text-neutral-brown/80 leading-relaxed max-w-lg mx-auto">
                                    {result === 'vata' && "Your constitution is dominated by Air and Ether elements. You are creative, energetic, but prone to anxiety and dryness."}
                                    {result === 'pitta' && "Your constitution is dominated by Fire and Water elements. You are intelligent, determined, but prone to anger and inflammation."}
                                    {result === 'kapha' && "Your constitution is dominated by Earth and Water elements. You are calm, loving, strong, but prone to lethargy and weight gain."}
                                    {result === 'Tridosha' && "You have a balanced constitution of all three doshas, which is rare and excellent!"}
                                </p>

                                <div className="pt-8 space-y-4">
                                    <Button className="w-full sm:w-auto h-12 px-8">Book a Consultation for Detailed Analysis</Button>
                                    <p className="text-xs text-neutral-brown/60">
                                        *This is a simplified assessment. Pulse diagnosis is required for accuracy.
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </Container>
            </Section>
        </>
    );
}
