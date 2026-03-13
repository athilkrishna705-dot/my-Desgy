import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

function FaqSection() {
    const faqData = [
        {
            question: "Can you design my site?",
            answer:
                "Craven omni memoria patriae zombieland clarivius narcisse religionis sunt diri undead historiarum. Golums, zombies unrelenting et Raimi fascinati beheading.",
        },
        {
            question: "Can you code my site?",
            answer:
                "Yes, I can design and develop your site using modern technologies like React, Tailwind CSS, and responsive best practices.",
        },
        {
            question: "Where are you located?",
            answer:
                "I can work remotely from anywhere and collaborate with clients worldwide.",
        },
    ];

    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFaq = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="bg-white px-4 py-10 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-6xl">
                <div className="relative overflow-hidden rounded-3xl bg-[#1E63F0] px-4 py-14 sm:px-8 md:px-12 lg:px-20 lg:py-24">
                    {/* Background blur shapes */}
                    <div className="absolute inset-0">
                        <div className="absolute -left-10 bottom-0 h-72 w-72 rounded-full bg-cyan-400/60 blur-3xl"></div>
                        <div className="absolute left-20 bottom-10 h-64 w-64 rounded-full bg-pink-500/40 blur-3xl"></div>
                        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-orange-500/70 blur-3xl"></div>
                        <div className="absolute right-24 top-10 h-72 w-40 rotate-12 rounded-full bg-black/60 blur-2xl"></div>
                        <div className="absolute bottom-0 left-1/4 h-56 w-56 rounded-full bg-red-500/40 blur-3xl"></div>
                    </div>

                    {/* Content */}
                    <div className="relative z-10">
                        {/* Heading */}
                        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
                            <p className="mb-4 text-sm font-medium uppercase tracking-wide text-white/90">
                                FAQ
                            </p>
                            <h2 className="text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl">
                                Frequently asked
                                <br />
                                questions.
                            </h2>
                        </div>

                        {/* FAQ List */}
                        <div className="mx-auto max-w-5xl space-y-5">
                            {faqData.map((item, index) => {
                                const isOpen = openIndex === index;

                                return (
                                    <div
                                        key={index}
                                        className="rounded-2xl bg-[#F3F3F3] p-4 sm:p-6 md:p-8 shadow-sm"
                                    >
                                        <button
                                            onClick={() => toggleFaq(index)}
                                            className={`flex w-full items-center justify-between gap-4 rounded-xl text-left ${isOpen
                                                ? "border border-black/80 px-4 py-3"
                                                : "px-2 py-2 sm:px-0"
                                                }`}
                                        >
                                            <span className="text-xl font-medium text-black sm:text-2xl">
                                                {item.question}
                                            </span>

                                            {isOpen ? (
                                                <ChevronDown className="h-5 w-5 shrink-0 text-black" />
                                            ) : (
                                                <ChevronUp className="h-5 w-5 shrink-0 text-black" />
                                            )}
                                        </button>

                                        {isOpen && (
                                            <div className="px-4 pt-4 sm:pt-5">
                                                <p className="max-w-3xl text-base leading-8 text-gray-500 sm:text-lg">
                                                    {item.answer}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
export default FaqSection;