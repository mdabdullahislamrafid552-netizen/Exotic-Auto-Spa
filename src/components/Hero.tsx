import React from 'react';
import { motion } from 'framer-motion';
import { BUSINESS_INFO, ASSETS } from '../data';
import { Phone, Calendar, Star, Car } from 'lucide-react';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="home" className="relative w-full min-h-[620px] md:min-h-[680px] lg:min-h-[760px] flex items-center overflow-hidden pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="absolute inset-0"
        >
          <img
            src={ASSETS.hero}
            alt="Dark sports car detailing"
            className="w-full h-full object-cover object-[65%_center] md:object-right"
          />
        </motion.div>
        {/* Gradients for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent md:bg-gradient-to-r md:from-background md:via-background/90 md:to-transparent/20"></div>
        {/* Additional mobile darkening */}
        <div className="absolute inset-0 bg-background/40 md:hidden"></div>
      </div>

      <div className="relative z-10 w-full max-w-[1240px] mx-auto px-[18px] md:px-[24px] lg:px-[32px] pt-12 pb-24 md:py-20 flex flex-col justify-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-2xl"
        >
          <motion.p variants={itemVariants} className="text-primary font-bold text-sm tracking-wider uppercase mb-4 flex items-center gap-2">
            <span className="w-8 h-px bg-primary hidden sm:block"></span>
            PREMIUM AUTO DETAILING • COLUMBUS, OHIO
          </motion.p>
          
          <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl/tight font-bold text-mainText mb-6 text-balance">
            Your Car Deserves an <span className="text-transparent bg-clip-text bg-gradient-to-r from-primaryLight to-primaryDeep">Exotic Finish.</span>
          </motion.h1>
          
          <motion.p variants={itemVariants} className="text-lg text-mutedText mb-10 max-w-xl leading-relaxed">
            Shop-based and mobile detailing for drivers who expect precision, professionalism, and a finish that speaks for itself.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4 mb-12">
            <a
              href="#contact"
              className="w-full sm:w-auto text-center bg-primary hover:bg-primaryLight text-background font-semibold px-8 py-4 rounded-btn transition-all focus-visible:ring-2 focus-visible:ring-white outline-none shadow-[0_0_20px_rgba(52,198,204,0.25)] hover:shadow-[0_0_30px_rgba(94,219,222,0.4)]"
            >
              {BUSINESS_INFO.quoteCta}
            </a>
            <a
              href={BUSINESS_INFO.phoneLink}
              className="w-full sm:w-auto text-center flex items-center justify-center gap-2 bg-elevated hover:bg-card border border-softBorder text-mainText font-semibold px-8 py-4 rounded-btn transition-colors focus-visible:ring-2 focus-visible:ring-primary outline-none"
            >
              <Phone size={20} className="text-primary" />
              Call {BUSINESS_INFO.phoneDisplay}
            </a>
          </motion.div>
          
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <div className="flex items-center gap-2 text-sm text-mutedText font-medium bg-elevated/50 backdrop-blur-sm px-3 py-1.5 rounded-full border border-softBorder/50">
              <Car size={16} className="text-primary" />
              Shop + Mobile
            </div>
            <div className="flex items-center gap-2 text-sm text-mutedText font-medium bg-elevated/50 backdrop-blur-sm px-3 py-1.5 rounded-full border border-softBorder/50">
              <Calendar size={16} className="text-primary" />
              Available 7 Days
            </div>
            <div className="flex items-center gap-2 text-sm text-mutedText font-medium bg-elevated/50 backdrop-blur-sm px-3 py-1.5 rounded-full border border-softBorder/50">
              <Star size={16} className="text-primary" />
              5-Star Results
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Lower right visual label */}
      <div className="absolute bottom-8 right-8 z-10 hidden lg:block opacity-40">
        <p className="text-xs tracking-widest text-mainText font-bold uppercase rotate-[-90deg] origin-bottom-right translate-x-full">
          {BUSINESS_INFO.tagline}
        </p>
      </div>
    </section>
  );
}
