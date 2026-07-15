import React, { useState } from 'react';
import { FAQS } from '../data';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="py-20 md:py-28 bg-background">
      <div className="max-w-[800px] mx-auto px-[18px] md:px-[24px] lg:px-[32px]">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-mainText mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-mutedText">
            Everything you need to know about the Exotic Auto Spa experience.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-elevated border border-softBorder rounded-xl overflow-hidden transition-colors hover:border-primary/50"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus-visible:outline-none focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-primary focus-visible:-outline-offset-2"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  id={`faq-question-${index}`}
                >
                  <span className="font-semibold text-mainText pr-8">{faq.question}</span>
                  <ChevronDown
                    size={20}
                    className={`text-primary transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${index}`}
                      role="region"
                      aria-labelledby={`faq-question-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 pt-2 text-mutedText text-sm leading-relaxed border-t border-softBorder/30">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
