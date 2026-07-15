import React, { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { Instagram } from './InstagramIcon';
import { motion, AnimatePresence } from 'framer-motion';
import { BUSINESS_INFO, ASSETS } from '../data';

const NAV_LINKS = [
  { label: 'Home', href: '#' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('Home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Highlight current section
      const sections = NAV_LINKS.map(link => link.href.substring(1)).filter(Boolean);
      let current = 'Home';
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && window.scrollY >= element.offsetTop - 100) {
          current = NAV_LINKS.find(l => l.href === `#${section}`)?.label || 'Home';
        }
      }
      if (window.scrollY < 100) current = 'Home';
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Trap focus & close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileMenuOpen]);

  return (
    <header className="fixed top-0 w-full z-40 flex flex-col">
      {/* Utility Bar */}
      <div className="hidden sm:flex h-[34px] bg-background border-b border-softBorder text-mutedText text-xs items-center justify-between px-8 md:px-8 xl:px-8 2xl:max-w-[1240px] 2xl:mx-auto 2xl:w-full 2xl:border-x">
        <div>Premium Auto Detailing in Columbus, Ohio</div>
        <div className="flex items-center gap-6">
          <a href={BUSINESS_INFO.phoneLink} className="flex items-center gap-2 hover:text-primary transition-colors focus-visible:ring-1 focus-visible:ring-primary rounded">
            <Phone size={12} />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>
          <a href={BUSINESS_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors focus-visible:ring-1 focus-visible:ring-primary rounded">
            <Instagram size={12} />
            <span>{BUSINESS_INFO.instagramHandle}</span>
          </a>
        </div>
      </div>

      {/* Main Nav */}
      <nav
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-background/80 backdrop-blur-md border-b border-softBorder py-2'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-[1240px] mx-auto px-[18px] md:px-[24px] lg:px-[32px] flex items-center justify-between">
          <a href="#" className="block focus-visible:ring-2 focus-visible:ring-primary rounded outline-none" aria-label="Exotic Auto Spa Home">
            <img
              src={ASSETS.logoTransparent}
              alt="Exotic Auto Spa Logo"
              className="w-auto h-[54px] md:h-[66px] object-contain"
            />
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className={`text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-primary rounded outline-none px-1 py-0.5
                      ${activeSection === link.label ? 'text-primary' : 'text-mainText hover:text-primaryLight'}
                    `}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="bg-primary hover:bg-primaryLight text-background font-semibold text-sm px-6 py-2.5 rounded-btn transition-all focus-visible:ring-2 focus-visible:ring-white outline-none shadow-[0_0_15px_rgba(52,198,204,0.3)] hover:shadow-[0_0_20px_rgba(94,219,222,0.5)]"
            >
              {BUSINESS_INFO.quoteCta}
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-mainText p-2 hover:text-primary transition-colors focus-visible:ring-2 focus-visible:ring-primary rounded outline-none"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileMenuOpen}
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-background/95 backdrop-blur-lg z-50 lg:hidden"
              aria-hidden="true"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-[80%] max-w-sm bg-elevated border-l border-softBorder z-50 p-6 flex flex-col lg:hidden shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
            >
              <div className="flex justify-between items-center mb-8">
                <img
                  src={ASSETS.logoTransparent}
                  alt="Exotic Auto Spa Logo"
                  className="w-auto h-[48px] object-contain"
                />
                <button
                  className="text-mainText p-2 hover:text-primary transition-colors focus-visible:ring-2 focus-visible:ring-primary rounded outline-none"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <X size={24} />
                </button>
              </div>

              <ul className="flex flex-col gap-4 flex-grow">
                {NAV_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block text-lg font-medium px-4 py-3 rounded-card transition-colors
                        ${activeSection === link.label ? 'bg-card text-primary border border-softBorder' : 'text-mainText hover:text-primaryLight hover:bg-card/50'}
                      `}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-4">
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="bg-primary text-background font-semibold text-center px-6 py-4 rounded-btn transition-colors hover:bg-primaryLight"
                >
                  {BUSINESS_INFO.quoteCta}
                </a>
                <div className="flex items-center justify-center gap-6 mt-4 text-mutedText">
                  <a href={BUSINESS_INFO.phoneLink} className="hover:text-primary transition-colors p-2" aria-label="Call us">
                    <Phone size={20} />
                  </a>
                  <a href={BUSINESS_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors p-2" aria-label="Instagram">
                    <Instagram size={20} />
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
