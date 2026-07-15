import React from 'react';
import { Calendar, MapPin, Car, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const TRUST_ITEMS = [
  { icon: Calendar, text: 'Founded in 2024' },
  { icon: MapPin, text: 'Columbus & Central Ohio' },
  { icon: Car, text: 'Shop-Based + Mobile' },
  { icon: ShieldCheck, text: 'Detail-Driven Service' },
];

export default function TrustStrip() {
  return (
    <section className="w-full bg-elevated border-y border-softBorder py-6 lg:py-8">
      <div className="max-w-[1240px] mx-auto px-[18px] md:px-[24px] lg:px-[32px]">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {TRUST_ITEMS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-card border border-softBorder flex items-center justify-center text-primary">
                  <Icon size={20} />
                </div>
                <div className="flex items-center min-h-[40px]">
                  <p className="text-sm font-semibold text-mainText">{item.text}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
