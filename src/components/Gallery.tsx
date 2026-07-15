import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ASSETS, BUSINESS_INFO } from '../data';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Instagram } from './InstagramIcon';

const GALLERY_IMAGES = [
  { src: ASSETS.hero, alt: 'Dark sports car exterior detailing finish' },
  { src: ASSETS.interior, alt: 'Detailed luxury car interior cleaning' },
  { src: ASSETS.paint, alt: 'Close-up of paint correction and polishing process' },
  { src: ASSETS.tint, alt: 'Window tinting on a sports car' },
  { src: ASSETS.starlight, alt: 'Custom starlight headliner installation' },
  { src: ASSETS.mobile, alt: 'Mobile auto detailing service in progress' },
];

export default function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev === GALLERY_IMAGES.length - 1 ? 0 : prev + 1));
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? GALLERY_IMAGES.length - 1 : prev - 1));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen]);

  // Lock body scroll
  useEffect(() => {
    if (lightboxOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [lightboxOpen]);

  return (
    <section id="gallery" className="py-20 md:py-28 lg:py-32 bg-altBackground">
      <div className="max-w-[1240px] mx-auto px-[18px] md:px-[24px] lg:px-[32px]">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-mainText mb-6"
          >
            See the Standard Behind the Service.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-mutedText"
          >
            Explore the care, precision, and finish that define the Exotic Auto Spa experience.
          </motion.p>
        </div>

        {/* Bento Grid Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[250px] md:auto-rows-[300px]">
          {GALLERY_IMAGES.map((img, index) => {
            // Make the first image span 2 columns and 2 rows on large screens
            const isLarge = index === 0;
            return (
              <motion.button
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => openLightbox(index)}
                className={`group relative overflow-hidden rounded-xl border border-softBorder block w-full h-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary ${
                  isLarge ? 'sm:col-span-2 sm:row-span-2' : ''
                }`}
                aria-label={`View larger image of ${img.alt}`}
              >
                <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </motion.button>
            );
          })}
        </div>

        {/* Instagram CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-mutedText mb-6">Want to see recent vehicle work? Follow {BUSINESS_INFO.instagramHandle} on Instagram.</p>
          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-elevated hover:bg-card border border-softBorder text-mainText font-semibold px-8 py-4 rounded-btn transition-colors focus-visible:ring-2 focus-visible:ring-primary outline-none"
          >
            <Instagram size={20} className="text-primary" />
            View Instagram
          </a>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label="Image gallery lightbox"
          >
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-mainText hover:text-primary transition-colors focus-visible:ring-2 focus-visible:ring-primary rounded p-2 outline-none z-50"
              aria-label="Close lightbox"
            >
              <X size={32} />
            </button>
            
            <button
              onClick={prevImage}
              className="absolute left-4 md:left-10 text-mainText hover:text-primary transition-colors focus-visible:ring-2 focus-visible:ring-primary rounded p-2 outline-none z-50"
              aria-label="Previous image"
            >
              <ChevronLeft size={48} />
            </button>

            <button
              onClick={nextImage}
              className="absolute right-4 md:right-10 text-mainText hover:text-primary transition-colors focus-visible:ring-2 focus-visible:ring-primary rounded p-2 outline-none z-50"
              aria-label="Next image"
            >
              <ChevronRight size={48} />
            </button>

            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-5xl max-h-[85vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={GALLERY_IMAGES[currentIndex].src}
                alt={GALLERY_IMAGES[currentIndex].alt}
                className="w-full h-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
              />
              <p className="text-center text-mutedText mt-4">
                {currentIndex + 1} / {GALLERY_IMAGES.length} - {GALLERY_IMAGES[currentIndex].alt}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
