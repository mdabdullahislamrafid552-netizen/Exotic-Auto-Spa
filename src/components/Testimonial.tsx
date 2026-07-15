import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

export default function Testimonial() {
  return (
    <section className="py-20 md:py-28 bg-altBackground border-y border-softBorder relative overflow-hidden">
      {/* Decorative blurred glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-[1000px] mx-auto px-[18px] md:px-[24px] lg:px-[32px] relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="bg-card/50 backdrop-blur-md border border-softBorder rounded-[24px] p-8 md:p-16 text-center relative shadow-2xl"
        >
          <Quote size={48} className="text-primary/20 absolute top-8 left-8 md:top-12 md:left-12 rotate-180" />
          
          <div className="relative z-10">
            {/* replace or expand this section only with verified customer reviews */}
            <p className="text-2xl md:text-3xl lg:text-4xl font-heading font-medium text-mainText mb-8 leading-tight italic">
              “Oh yea, you did that bro.”
            </p>
            <div className="flex items-center justify-center gap-4">
              <div className="w-10 h-10 rounded-full bg-elevated border border-softBorder flex items-center justify-center text-mutedText">
                <span className="font-bold text-sm">C</span>
              </div>
              <div className="text-left">
                <p className="text-sm text-mutedText font-medium">First Exotic Auto Spa client • 2024</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
