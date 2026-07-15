import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Map, MessageSquare, Gem } from 'lucide-react';

const FEATURES = [
  {
    icon: Sparkles,
    title: 'Meticulous Care',
    description: 'Every panel, surface, seam, and finishing detail receives focused attention.',
  },
  {
    icon: Map,
    title: 'Flexible Service',
    description: 'Choose shop-based service or ask about mobile detailing in your area.',
  },
  {
    icon: MessageSquare,
    title: 'Clear Communication',
    description: 'Share your vehicle and service needs, then receive a tailored quote.',
  },
  {
    icon: Gem,
    title: 'Premium Results',
    description: 'The goal is a cleaner, sharper, more refined vehicle every time.',
  },
];

export default function WhyUs() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="why-us" className="py-20 md:py-28 lg:py-32 bg-background border-y border-softBorder">
      <div className="max-w-[1240px] mx-auto px-[18px] md:px-[24px] lg:px-[32px]">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold text-sm tracking-wider uppercase mb-4"
          >
            WHY EXOTIC AUTO SPA
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-mainText"
          >
            Care You Can See in Every Reflection.
          </motion.h2>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div key={index} variants={itemVariants} className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-elevated border border-softBorder flex items-center justify-center text-primary mb-6 shadow-[0_0_15px_rgba(52,198,204,0.1)]">
                  <Icon size={28} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-bold text-mainText mb-3">{feature.title}</h3>
                <p className="text-mutedText leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
