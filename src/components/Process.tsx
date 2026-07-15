import React from 'react';
import { PROCESS_STEPS } from '../data';
import { motion } from 'framer-motion';

export default function Process() {
  return (
    <section className="py-20 md:py-28 lg:py-32 bg-background">
      <div className="max-w-[1240px] mx-auto px-[18px] md:px-[24px] lg:px-[32px]">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-mainText"
          >
            A Better Finish in Three Simple Steps.
          </motion.h2>
        </div>

        <div className="relative">
          {/* Desktop connecting line */}
          <div className="hidden md:block absolute top-10 left-10 right-10 h-[2px] bg-softBorder" aria-hidden="true">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1, delay: 0.2 }}
              className="h-full bg-primary/50 origin-left"
            ></motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 relative z-10">
            {PROCESS_STEPS.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                className="flex flex-col items-center md:items-start text-center md:text-left relative"
              >
                {/* Mobile connecting line */}
                {index !== PROCESS_STEPS.length - 1 && (
                  <div className="md:hidden absolute top-20 left-1/2 w-[2px] h-20 bg-softBorder -translate-x-1/2" aria-hidden="true"></div>
                )}
                
                <div className="w-20 h-20 rounded-full bg-elevated border-2 border-primary flex items-center justify-center text-2xl font-bold text-primary mb-6 shadow-[0_0_15px_rgba(52,198,204,0.2)] bg-background">
                  {index + 1}
                </div>
                <h3 className="text-xl font-bold text-mainText mb-3">{step.title}</h3>
                <p className="text-mutedText leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
