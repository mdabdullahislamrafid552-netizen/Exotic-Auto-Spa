import React, { useState, useEffect } from 'react';
import { BUSINESS_INFO, SERVICES } from '../data';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Map, Calendar, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Instagram } from './InstagramIcon';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    vehicle: '',
    service: '',
    serviceOption: 'Shop-Based',
    location: '',
    date: '',
    message: '',
    consent: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success'>('idle');

  // Pre-select service from URL
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.includes('?service=')) {
        const serviceId = hash.split('?service=')[1];
        if (SERVICES.find(s => s.id === serviceId)) {
          setFormData(prev => ({ ...prev, service: serviceId }));
        }
      }
    };
    
    // Initial check
    handleHashChange();
    
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.vehicle.trim()) newErrors.vehicle = 'Vehicle details are required';
    if (!formData.service) newErrors.service = 'Please select a service';
    if (formData.serviceOption === 'Mobile' && !formData.location.trim()) {
      newErrors.location = 'City or ZIP code is required for mobile service';
    }
    if (!formData.message.trim()) newErrors.message = 'Please provide vehicle condition details';
    if (!formData.consent) newErrors.consent = 'You must agree to be contacted';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    // In a real production environment, you would connect this to Formspree, Netlify Forms, or your own API here.
    // Example: fetch('https://formspree.io/f/YOUR_FORM_ID', { method: 'POST', body: JSON.stringify(formData) })

    setTimeout(() => {
      // Fallback: Mailto link generation
      const subject = encodeURIComponent(`Quote Request: ${formData.service} for ${formData.vehicle}`);
      const body = encodeURIComponent(`
Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email || 'N/A'}

Vehicle: ${formData.vehicle}
Service Requested: ${SERVICES.find(s => s.id === formData.service)?.title || formData.service}
Service Option: ${formData.serviceOption}
Location (if mobile): ${formData.location || 'N/A'}
Preferred Date: ${formData.date || 'Flexible'}

Message/Condition:
${formData.message}
      `);

      window.location.href = `mailto:${BUSINESS_INFO.email}?subject=${subject}&body=${body}`;
      
      setIsSubmitting(false);
      setSubmitStatus('success');
      
      // Reset after 5 seconds
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    
    setFormData(prev => ({ ...prev, [name]: val }));
    
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 lg:py-32 bg-altBackground border-y border-softBorder">
      <div className="max-w-[1240px] mx-auto px-[18px] md:px-[24px] lg:px-[32px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Left Column: Contact Info */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="sticky top-32"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-mainText mb-6">
                Request a Quote
              </h2>
              <p className="text-lg text-mutedText mb-10">
                Ready to elevate your vehicle's appearance? Reach out to {BUSINESS_INFO.name} for a tailored detailing quote.
              </p>

              <div className="space-y-6">
                <a href={BUSINESS_INFO.phoneLink} className="flex items-start gap-4 p-4 rounded-xl hover:bg-card border border-transparent hover:border-softBorder transition-colors group focus-visible:ring-2 focus-visible:ring-primary outline-none">
                  <div className="w-12 h-12 rounded-full bg-elevated border border-softBorder flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-mutedText font-medium mb-1">Call Us</p>
                    <p className="text-lg font-semibold text-mainText group-hover:text-primary transition-colors">{BUSINESS_INFO.phoneDisplay}</p>
                  </div>
                </a>
                
                <a href={BUSINESS_INFO.emailLink} className="flex items-start gap-4 p-4 rounded-xl hover:bg-card border border-transparent hover:border-softBorder transition-colors group focus-visible:ring-2 focus-visible:ring-primary outline-none">
                  <div className="w-12 h-12 rounded-full bg-elevated border border-softBorder flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-mutedText font-medium mb-1">Email</p>
                    <p className="text-lg font-semibold text-mainText group-hover:text-primary transition-colors">{BUSINESS_INFO.email}</p>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-4 rounded-xl">
                  <div className="w-12 h-12 rounded-full bg-elevated border border-softBorder flex items-center justify-center text-primary flex-shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-mutedText font-medium mb-1">Location</p>
                    <p className="text-lg font-semibold text-mainText">{BUSINESS_INFO.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl">
                  <div className="w-12 h-12 rounded-full bg-elevated border border-softBorder flex items-center justify-center text-primary flex-shrink-0">
                    <Map size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-mutedText font-medium mb-1">Service Area</p>
                    <p className="text-lg font-semibold text-mainText">{BUSINESS_INFO.serviceArea}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl">
                  <div className="w-12 h-12 rounded-full bg-elevated border border-softBorder flex items-center justify-center text-primary flex-shrink-0">
                    <Calendar size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-mutedText font-medium mb-1">Availability</p>
                    <p className="text-lg font-semibold text-mainText">{BUSINESS_INFO.availability}</p>
                  </div>
                </div>
                
                <a href={BUSINESS_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 p-4 rounded-xl hover:bg-card border border-transparent hover:border-softBorder transition-colors group focus-visible:ring-2 focus-visible:ring-primary outline-none">
                  <div className="w-12 h-12 rounded-full bg-elevated border border-softBorder flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <Instagram size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-mutedText font-medium mb-1">Follow Us</p>
                    <p className="text-lg font-semibold text-mainText group-hover:text-primary transition-colors">{BUSINESS_INFO.instagramHandle}</p>
                  </div>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Quote Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card border border-softBorder rounded-[24px] p-6 md:p-10 shadow-2xl"
            >
              {submitStatus === 'success' ? (
                <div className="flex flex-col items-center justify-center py-20 text-center h-full">
                  <CheckCircle2 size={64} className="text-primary mb-6" />
                  <h3 className="text-2xl font-bold text-mainText mb-4">Opening Email Client</h3>
                  <p className="text-mutedText max-w-sm">
                    Your quote request is being prepared in your email app. Please hit send to complete the request to {BUSINESS_INFO.email}.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-mainText mb-2">Full Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full bg-elevated border ${errors.name ? 'border-red-500' : 'border-softBorder'} rounded-xl px-4 py-3 text-mainText placeholder-mutedText/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
                        placeholder="John Doe"
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                      />
                      {errors.name && <p id="name-error" className="mt-2 text-sm text-red-400 flex items-center gap-1"><AlertCircle size={14}/> {errors.name}</p>}
                    </div>

                    {/* Phone */}
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-mainText mb-2">Phone Number *</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className={`w-full bg-elevated border ${errors.phone ? 'border-red-500' : 'border-softBorder'} rounded-xl px-4 py-3 text-mainText placeholder-mutedText/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
                        placeholder="(614) 000-0000"
                        aria-invalid={!!errors.phone}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                      />
                      {errors.phone && <p id="phone-error" className="mt-2 text-sm text-red-400 flex items-center gap-1"><AlertCircle size={14}/> {errors.phone}</p>}
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-mainText mb-2">Email Address (Optional)</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-elevated border border-softBorder rounded-xl px-4 py-3 text-mainText placeholder-mutedText/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      placeholder="john@example.com"
                    />
                  </div>

                  {/* Vehicle */}
                  <div>
                    <label htmlFor="vehicle" className="block text-sm font-medium text-mainText mb-2">Vehicle Year, Make, & Model *</label>
                    <input
                      type="text"
                      id="vehicle"
                      name="vehicle"
                      value={formData.vehicle}
                      onChange={handleChange}
                      className={`w-full bg-elevated border ${errors.vehicle ? 'border-red-500' : 'border-softBorder'} rounded-xl px-4 py-3 text-mainText placeholder-mutedText/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
                      placeholder="e.g. 2023 Porsche 911"
                      aria-invalid={!!errors.vehicle}
                      aria-describedby={errors.vehicle ? 'vehicle-error' : undefined}
                    />
                    {errors.vehicle && <p id="vehicle-error" className="mt-2 text-sm text-red-400 flex items-center gap-1"><AlertCircle size={14}/> {errors.vehicle}</p>}
                  </div>

                  {/* Service & Option */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="service" className="block text-sm font-medium text-mainText mb-2">Service Requested *</label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className={`w-full bg-elevated border ${errors.service ? 'border-red-500' : 'border-softBorder'} rounded-xl px-4 py-3 text-mainText focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all appearance-none`}
                        aria-invalid={!!errors.service}
                        aria-describedby={errors.service ? 'service-error' : undefined}
                      >
                        <option value="" disabled>Select a service</option>
                        {SERVICES.map(s => (
                          <option key={s.id} value={s.id}>{s.title}</option>
                        ))}
                        <option value="other">Other / Multiple</option>
                      </select>
                      {errors.service && <p id="service-error" className="mt-2 text-sm text-red-400 flex items-center gap-1"><AlertCircle size={14}/> {errors.service}</p>}
                    </div>

                    <div>
                      <label htmlFor="serviceOption" className="block text-sm font-medium text-mainText mb-2">Service Option</label>
                      <select
                        id="serviceOption"
                        name="serviceOption"
                        value={formData.serviceOption}
                        onChange={handleChange}
                        className="w-full bg-elevated border border-softBorder rounded-xl px-4 py-3 text-mainText focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all appearance-none"
                      >
                        <option value="Shop-Based">Shop-Based</option>
                        <option value="Mobile">Mobile (At your location)</option>
                        <option value="Not Sure">Not Sure</option>
                      </select>
                    </div>
                  </div>

                  {/* Location (Conditionally required for mobile) & Date */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className={`transition-all duration-300 ${formData.serviceOption !== 'Mobile' ? 'opacity-50' : ''}`}>
                      <label htmlFor="location" className="block text-sm font-medium text-mainText mb-2">
                        City or ZIP Code {formData.serviceOption === 'Mobile' ? '*' : '(Optional)'}
                      </label>
                      <input
                        type="text"
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        className={`w-full bg-elevated border ${errors.location ? 'border-red-500' : 'border-softBorder'} rounded-xl px-4 py-3 text-mainText placeholder-mutedText/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
                        placeholder="e.g. Dublin or 43016"
                        aria-invalid={!!errors.location}
                        aria-describedby={errors.location ? 'location-error' : undefined}
                      />
                      {errors.location && <p id="location-error" className="mt-2 text-sm text-red-400 flex items-center gap-1"><AlertCircle size={14}/> {errors.location}</p>}
                    </div>

                    <div>
                      <label htmlFor="date" className="block text-sm font-medium text-mainText mb-2">Preferred Date (Optional)</label>
                      <input
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full bg-elevated border border-softBorder rounded-xl px-4 py-3 text-mainText focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        style={{ colorScheme: 'dark' }}
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-mainText mb-2">Vehicle Condition & Details *</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className={`w-full bg-elevated border ${errors.message ? 'border-red-500' : 'border-softBorder'} rounded-xl px-4 py-3 text-mainText placeholder-mutedText/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-y`}
                      placeholder="Please describe the current condition of your vehicle and any specific areas of focus..."
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                    ></textarea>
                    {errors.message && <p id="message-error" className="mt-2 text-sm text-red-400 flex items-center gap-1"><AlertCircle size={14}/> {errors.message}</p>}
                  </div>

                  {/* Consent */}
                  <div className="flex items-start gap-3">
                    <div className="flex items-center h-6">
                      <input
                        type="checkbox"
                        id="consent"
                        name="consent"
                        checked={formData.consent}
                        onChange={handleChange}
                        className="w-5 h-5 bg-elevated border-softBorder rounded text-primary focus:ring-primary focus:ring-2 focus:ring-offset-2 focus:ring-offset-card cursor-pointer"
                        aria-invalid={!!errors.consent}
                        aria-describedby={errors.consent ? 'consent-error' : undefined}
                      />
                    </div>
                    <div>
                      <label htmlFor="consent" className="text-sm text-mutedText cursor-pointer">
                        I agree to be contacted about this quote request. *
                      </label>
                      {errors.consent && <p id="consent-error" className="mt-1 text-sm text-red-400 flex items-center gap-1"><AlertCircle size={14}/> {errors.consent}</p>}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full flex items-center justify-center bg-primary hover:bg-primaryLight text-background font-bold px-8 py-4 rounded-btn transition-all focus-visible:ring-2 focus-visible:ring-white outline-none ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'shadow-[0_0_15px_rgba(52,198,204,0.2)] hover:shadow-[0_0_25px_rgba(94,219,222,0.4)]'}`}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-background" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Preparing Request...
                      </span>
                    ) : (
                      'Submit Quote Request'
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
