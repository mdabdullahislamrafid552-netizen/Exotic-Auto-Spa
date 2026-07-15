import React from 'react';
import { SERVICES } from '../data';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28 lg:py-32 bg-background">
      <div className="max-w-[1240px] mx-auto px-[18px] md:px-[24px] lg:px-[32px]">
        <div className="max-w-3xl mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold text-sm tracking-wider uppercase mb-4"
          >
            WHAT WE DO
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-mainText mb-6"
          >
            Detailing That Goes Beyond Clean.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-mutedText"
          >
            From deep interior care to head-turning exterior upgrades, every service is handled with the same focus on precision and customer satisfaction.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="group flex flex-col bg-card rounded-card overflow-hidden border border-softBorder hover:border-primary/50 transition-all duration-300 shadow-lg"
            >
              <div className="relative h-56 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent z-10"></div>
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col flex-grow p-6 relative z-20 -mt-6">
                <h3 className="text-xl font-bold text-mainText mb-3">{service.title}</h3>
                <p className="text-mutedText text-sm mb-6 flex-grow">{service.description}</p>
                <ul className="flex flex-col gap-2 mb-8">
                  {service.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-mainText">
                      <CheckCircle2 size={16} className="text-primary mt-0.5 flex-shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={`#contact?service=${service.id}`}
                  onClick={(e) => {
                    // Smooth scroll to contact section, query params handle selection
                    const el = document.getElementById('contact');
                    if(el) {
                       el.scrollIntoView({ behavior: 'smooth' });
                       // Update URL to let form read it
                       window.history.pushState({}, '', `#contact?service=${service.id}`);
                       // Dispatch custom event to let form know immediately
                       window.dispatchEvent(new Event('hashchange'));
                    }
                  }}
                  className="inline-flex items-center gap-2 text-primary font-semibold text-sm group/btn focus-visible:ring-2 focus-visible:ring-primary rounded outline-none"
                >
                  Request This Service
                  <ArrowRight size={16} className="transition-transform group-hover/btn:translate-x-1" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
