import React from 'react';
import { motion } from 'framer-motion';
import { ASSETS } from '../data';
import { CheckCircle2 } from 'lucide-react';

const FEATURES = [
  'Precision in every detail',
  'Convenient shop and mobile options',
  'Services tailored to the vehicle',
  'Results designed to speak for themselves',
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 lg:py-32 bg-altBackground relative overflow-hidden">
      {/* Decorative subtle gradient */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none"></div>

      <div className="max-w-[1240px] mx-auto px-[18px] md:px-[24px] lg:px-[32px] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Cyan Accent Line */}
            <div className="absolute -left-4 top-10 bottom-10 w-1 bg-primary/30 rounded-full hidden sm:block"></div>
            <div className="absolute -left-4 top-1/4 h-1/3 w-1 bg-primary rounded-full hidden sm:block shadow-[0_0_15px_rgba(52,198,204,0.6)]"></div>

            <div className="relative rounded-[20px] overflow-hidden border border-softBorder shadow-2xl">
              <img
                src={ASSETS.mobile}
                alt="Mobile auto detailing service"
                loading="lazy"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-4 sm:-right-8 bg-card border border-softBorder px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-primary animate-pulse"></div>
              <span className="font-bold text-mainText tracking-wider">SHOP + MOBILE</span>
            </div>
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-primary font-bold text-sm tracking-wider uppercase mb-4 flex items-center gap-2">
              <span className="w-8 h-px bg-primary hidden sm:block"></span>
              ABOUT EXOTIC AUTO SPA
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-mainText mb-6 text-balance">
              We Do Not Just Clean Vehicles. We Bring Them Back to Life.
            </h2>
            <div className="space-y-4 text-mutedText text-lg mb-8">
              <p>
                Founded in 2024, Exotic Auto Spa is dedicated to delivering high-quality automotive detailing with precision, professionalism, and customer satisfaction at the center of every service.
              </p>
              <p>
                We treat every vehicle with meticulous care, whether the work is completed at our shop or through our mobile service across Columbus and Central Ohio.
              </p>
            </div>
            
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {FEATURES.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-mainText font-medium">{feature}</span>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="inline-block bg-primary hover:bg-primaryLight text-background font-semibold px-8 py-4 rounded-btn transition-all focus-visible:ring-2 focus-visible:ring-white outline-none shadow-[0_0_15px_rgba(52,198,204,0.25)] hover:shadow-[0_0_25px_rgba(94,219,222,0.4)]"
            >
              Get Your Quote
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
