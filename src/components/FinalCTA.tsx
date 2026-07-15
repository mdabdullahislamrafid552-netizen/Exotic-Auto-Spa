import React from 'react';
import { motion } from 'framer-motion';
import { ASSETS, BUSINESS_INFO } from '../data';
import { Phone } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden border-t border-softBorder">
      {/* Background Image with Parallax effect */}
      <div className="absolute inset-0 z-0">
        <img
          src={ASSETS.hero}
          alt="Dark sports car"
          loading="lazy"
          className="w-full h-full object-cover object-[50%_70%] scale-105"
        />
        {/* Strong dark overlay */}
        <div className="absolute inset-0 bg-background/90 md:bg-background/80"></div>
      </div>

      <div className="relative z-10 max-w-[800px] mx-auto px-[18px] md:px-[24px] lg:px-[32px] text-center flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-primary font-bold text-sm tracking-wider uppercase mb-4"
        >
          READY FOR THE EXOTIC FINISH?
        </motion.p>
        
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-mainText mb-6"
        >
          Bring Your Vehicle Back to Life.
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-mutedText mb-10 max-w-2xl text-balance"
        >
          Tell us what your vehicle needs and receive a tailored quote for shop-based or mobile service.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <a
            href="#contact"
            className="w-full sm:w-auto text-center bg-primary hover:bg-primaryLight text-background font-semibold px-10 py-4 rounded-btn transition-all focus-visible:ring-2 focus-visible:ring-white outline-none shadow-[0_0_20px_rgba(52,198,204,0.3)] hover:shadow-[0_0_30px_rgba(94,219,222,0.5)]"
          >
            {BUSINESS_INFO.quoteCta}
          </a>
          <a
            href={BUSINESS_INFO.phoneLink}
            className="w-full sm:w-auto text-center flex items-center justify-center gap-2 bg-transparent hover:bg-card border border-softBorder text-mainText font-semibold px-10 py-4 rounded-btn transition-colors focus-visible:ring-2 focus-visible:ring-primary outline-none"
          >
            <Phone size={20} className="text-primary" />
            Call Now
          </a>
        </motion.div>
      </div>
    </section>
  );
}
