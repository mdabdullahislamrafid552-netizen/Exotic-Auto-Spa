import React from 'react';
import { BUSINESS_INFO, ASSETS, SERVICES } from '../data';
import { Phone, Mail } from 'lucide-react';
import { Instagram } from './InstagramIcon';

export default function Footer() {
  const currentYear = new Date().getFullYear(); // Wait, the prompt said 2026 for the © text specifically.
  // I will hardcode 2026 as per requirement: "© 2026 Exotic Auto Spa. All rights reserved."

  return (
    <footer className="bg-background pt-20 pb-10 border-t border-softBorder">
      <div className="max-w-[1240px] mx-auto px-[18px] md:px-[24px] lg:px-[32px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Col 1: Brand */}
          <div className="flex flex-col items-start">
            <a href="#" className="mb-6 inline-block focus-visible:ring-2 focus-visible:ring-primary rounded outline-none">
              <img src={ASSETS.logoTransparent} alt="Exotic Auto Spa Logo" className="h-[48px] w-auto object-contain" />
            </a>
            <p className="text-primary font-bold text-sm tracking-wider uppercase mb-4">
              {BUSINESS_INFO.tagline}
            </p>
            <p className="text-mutedText text-sm leading-relaxed max-w-sm">
              Exotic Auto Spa delivers high-quality automotive detailing with precision, professionalism, and customer satisfaction at the center of every service.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-mainText font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'Services', 'About', 'Why Us', 'Gallery', 'FAQ'].map(link => (
                <li key={link}>
                  <a
                    href={link === 'Home' ? '#' : `#${link.toLowerCase().replace(' ', '-')}`}
                    className="text-mutedText hover:text-primary transition-colors text-sm focus-visible:ring-2 focus-visible:ring-primary rounded outline-none inline-block"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services */}
          <div>
            <h4 className="text-mainText font-bold mb-6">Services</h4>
            <ul className="space-y-3">
              {SERVICES.map(service => (
                <li key={service.id}>
                  <a
                    href={`#contact?service=${service.id}`}
                    className="text-mutedText hover:text-primary transition-colors text-sm focus-visible:ring-2 focus-visible:ring-primary rounded outline-none inline-block line-clamp-1"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h4 className="text-mainText font-bold mb-6">Contact</h4>
            <ul className="space-y-4">
              <li>
                <a href={BUSINESS_INFO.phoneLink} className="flex items-center gap-3 text-mutedText hover:text-primary transition-colors text-sm group focus-visible:ring-2 focus-visible:ring-primary rounded outline-none inline-flex">
                  <Phone size={16} className="text-primary" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a href={BUSINESS_INFO.emailLink} className="flex items-center gap-3 text-mutedText hover:text-primary transition-colors text-sm group focus-visible:ring-2 focus-visible:ring-primary rounded outline-none inline-flex">
                  <Mail size={16} className="text-primary" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
              </li>
              <li>
                <a href={BUSINESS_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-mutedText hover:text-primary transition-colors text-sm group focus-visible:ring-2 focus-visible:ring-primary rounded outline-none inline-flex">
                  <Instagram size={16} className="text-primary" />
                  <span>{BUSINESS_INFO.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="pt-8 border-t border-softBorder/50 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-mutedText text-sm">
            © 2026 {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p className="text-mutedText/50 text-xs">
            Website concept
          </p>
        </div>
      </div>
    </footer>
  );
}
