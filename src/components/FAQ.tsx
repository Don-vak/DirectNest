"use client";

import { useState } from 'react';

const faqData = [
    {
        question: "Will guests actually trust a website they don't recognise?",
        answer: "Absolutely — when it's built properly. Every DirectNest site includes SSL security, professional design, secure payment processing through Stripe, clear cancellation policies, and a verified host profile. Guests who already stayed with you or found you through Google are already warm to you personally. The website just gives them a trusted place to book.",
    },
    {
        question: "Is this allowed by Airbnb and Vrbo?",
        answer: "Yes, completely. We are not helping you divert guests who found you on Airbnb — that would violate platform terms and we'd never recommend it. We build a parallel direct booking channel through Google, social media, repeat guests, and referrals. All above board. All legitimate.",
    },
    {
        question: "I'm not technical at all. Can I still do this?",
        answer: "That's exactly who we built this for. You fill out one onboarding form. We handle every technical element — design, development, booking engine, payment, SEO, launch. After launch, your ongoing involvement is logging into a simple dashboard to manage bookings. Nothing more.",
    },
    {
        question: "How long does it actually take?",
        answer: "7 days from the moment we receive your completed onboarding form to the moment your site goes live. We've built our entire process around this timeline.",
    },
    {
        question: "What happens after launch? Am I on my own?",
        answer: "Not at all. Your monthly fee covers ongoing hosting, maintenance, security updates, and a monthly check-in where we look at your traffic and booking performance together. We're invested in your results because your results are our best marketing.",
    },
    {
        question: "How many direct bookings do I need to break even?",
        answer: "It depends on your nightly rate, but for most hosts it's 4–6 direct bookings. Book your free audit and we'll calculate your exact breakeven number in the first 10 minutes of the call.",
    }
];

function FAQItem({ question, answer, isOpen, onClick }: { question: string, answer: string, isOpen: boolean, onClick: () => void }) {
    return (
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-sm overflow-hidden transition-colors">
            <button
                onClick={onClick}
                className="w-full text-left p-6 flex justify-between items-center focus:outline-none"
                aria-expanded={isOpen}
            >
                <h3 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 font-display pr-8">{question}</h3>
                <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-300 ${isOpen ? 'bg-neutral-100 dark:bg-neutral-800 border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-neutral-100 rotate-180' : 'bg-transparent border-neutral-200 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800/50'}`}>
                    <iconify-icon icon="solar:alt-arrow-down-linear" width="20"></iconify-icon>
                </div>
            </button>
            <div
                className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
                <div className="overflow-hidden">
                    <div className="p-6 pt-0">
                        <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed border-t border-neutral-100 dark:border-neutral-800 pt-4">
                            {answer}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0); // First one open by default

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="max-w-[1000px] mx-auto px-6 lg:px-12 mb-24">
            <div className="text-center mb-16 space-y-4">
                <span className="text-[#84cc16] font-semibold tracking-wide text-xs uppercase font-display">Common Questions</span>
                <h2 className="text-4xl lg:text-5xl font-medium text-neutral-900 dark:text-neutral-100 tracking-tight font-display">Everything You Want to Know</h2>
            </div>

            <div className="space-y-4">
                {faqData.map((faq, index) => (
                    <FAQItem
                        key={index}
                        question={faq.question}
                        answer={faq.answer}
                        isOpen={openIndex === index}
                        onClick={() => toggleFAQ(index)}
                    />
                ))}
            </div>
        </section>
    );
}
