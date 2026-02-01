import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const params = [
    {
        question: "Is Nexus Edge compatible with iOS and Android?",
        answer: "Absolutely. Nexus Edge features universal bluetooth bridging technology, allowing seamless synchronization with the entire Apple ecosystem and Android 15+ devices."
    },
    {
        question: "What is the battery life expectancy?",
        answer: "Our graphene-core cell provides up to 72 hours of continuous active use, and a standby time of 14 days. Fast charging delivers 80% power in just 15 minutes."
    },
    {
        question: "Is the device water resistant?",
        answer: "Yes. Nexus Edge is IP68 rated, meaning it can withstand submersion in 1.5 meters of water for up to 30 minutes. It is built for every environment."
    },
    {
        question: "Does it come with a warranty?",
        answer: "Every unit includes our 2-Year 'Future-Proof' warranty. If any hardware component fails or degrades below 90% efficiency, we replace the unit immediately."
    },
];

const FAQItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-white/10">
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="w-full py-8 flex items-center justify-between text-left group"
            >
                <span className="text-xl md:text-2xl font-medium text-white group-hover:text-indigo-400 transition-colors pr-8">
                    {question}
                </span>
                <div className={`p-2 rounded-full border border-white/10 group-hover:bg-white/10 transition-all ${isOpen ? 'bg-white/10 text-indigo-400' : 'text-gray-500'}`}>
                    {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                </div>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        <p className="pb-8 text-gray-400 leading-relaxed text-lg max-w-3xl">
                            {answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const FAQSection = () => {
    return (
        <section className="min-h-screen w-full flex flex-col justify-center items-center snap-start relative px-6 py-24 bg-black/20">
            <div className="max-w-4xl mx-auto w-full z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <span className="text-indigo-400 font-mono tracking-widest text-sm uppercase mb-4 block">Common Queries</span>
                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                        System <span className="text-gray-600">Intelligence</span>
                    </h2>
                </motion.div>

                <div className="bg-black/40 backdrop-blur-xl border border-white/5 rounded-3xl p-8 md:p-12">
                    {params.map((item, i) => (
                        <FAQItem key={i} {...item} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQSection;
