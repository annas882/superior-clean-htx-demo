import { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  User,
  MessageSquare,
  Loader2,
  Home,
} from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const serviceOptions = [
  'Residential Pressure Washing',
  'Commercial Pressure Washing',
  'House Washing',
  'Driveway Cleaning',
  'Sidewalk Cleaning',
  'Patio Cleaning',
  'Deck Cleaning',
  'Exterior Surface Cleaning',
  'Other',
];

const serviceAreas = [
  'Houston',
  'Katy',
  'Sugar Land',
  'Pearland',
  'The Woodlands',
  'Spring',
  'Cypress',
  'Missouri City',
  'League City',
  'Pasadena',
  'Baytown',
  'Humble',
];

export default function Contact() {
  const [headerRef, headerVisible] = useReveal(0.1);
  const [formRef, formVisible] = useReveal(0.1);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate form submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-surface water-texture">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${
            headerVisible ? 'animate-fade-in-up' : 'opacity-0'
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-primary/5 rounded-full px-4 py-2 mb-6">
            <Mail className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-primary">Contact Us</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-text-primary mb-5">
            Get Your{' '}
            <span className="gradient-text">Free Quote</span>{' '}
            Today
          </h2>
          <p className="text-text-secondary text-lg leading-relaxed">
            Ready to make your property shine? Fill out the form below or call us directly.
            We respond to all inquiries within 2 hours during business hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Phone Card */}
            <a
              href="tel:+13464460050"
              className="group flex items-start gap-4 bg-white rounded-2xl p-6 border border-border/50 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <Phone className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
              </div>
              <div>
                <p className="font-bold text-text-primary mb-0.5">Call Us Now</p>
                <p className="text-primary font-bold text-lg">(346) 446-0050</p>
                <p className="text-text-light text-sm mt-1">Tap to call — Free estimates</p>
              </div>
            </a>

            {/* Hours Card */}
            <div className="bg-white rounded-2xl p-6 border border-border/50">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <p className="font-bold text-text-primary mb-2">Business Hours</p>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between gap-6">
                      <span className="text-text-secondary">Mon – Fri</span>
                      <span className="font-semibold text-text-primary">7:00 AM – 7:00 PM</span>
                    </div>
                    <div className="flex justify-between gap-6">
                      <span className="text-text-secondary">Saturday</span>
                      <span className="font-semibold text-text-primary">8:00 AM – 5:00 PM</span>
                    </div>
                    <div className="flex justify-between gap-6">
                      <span className="text-text-secondary">Sunday</span>
                      <span className="font-semibold text-text-primary">By Appointment</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Location Card */}
            <div className="bg-white rounded-2xl p-6 border border-border/50">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="font-bold text-text-primary mb-2">Service Area</p>
                  <p className="text-text-secondary text-sm mb-3">
                    Proudly serving the Greater Houston metropolitan area
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {serviceAreas.map(area => (
                      <span
                        key={area}
                        className="text-xs font-medium text-primary/70 bg-primary/5 px-2.5 py-1 rounded-lg"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div
            ref={formRef}
            className={`lg:col-span-3 transition-all duration-700 ${
              formVisible ? 'animate-slide-in-right' : 'opacity-0'
            }`}
          >
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-border/50 shadow-xl shadow-primary/3">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-success" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-text-primary mb-3">
                    Quote Request Received!
                  </h3>
                  <p className="text-text-secondary max-w-md mx-auto mb-6">
                    Thank you for contacting Superior Clean HTX. We'll get back to you within 
                    2 hours with a detailed estimate. Want faster service?
                  </p>
                  <a
                    href="tel:+13464460050"
                    className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-xl font-bold transition-all duration-300 hover:scale-105"
                  >
                    <Phone className="w-4 h-4" />
                    Call Now — (346) 446-0050
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-semibold text-text-primary mb-2">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-light" />
                        <input
                          id="contact-name"
                          type="text"
                          required
                          placeholder="John Smith"
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-surface text-text-primary placeholder:text-text-light focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-300"
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <label htmlFor="contact-phone" className="block text-sm font-semibold text-text-primary mb-2">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-light" />
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          placeholder="(346) 555-0123"
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-surface text-text-primary placeholder:text-text-light focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-300"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-semibold text-text-primary mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-light" />
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="john@example.com"
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-surface text-text-primary placeholder:text-text-light focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-300"
                      />
                    </div>
                  </div>

                  {/* Address */}
                  <div>
                    <label htmlFor="contact-address" className="block text-sm font-semibold text-text-primary mb-2">
                      Property Address
                    </label>
                    <div className="relative">
                      <Home className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-light" />
                      <input
                        id="contact-address"
                        type="text"
                        placeholder="123 Main St, Houston, TX"
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-surface text-text-primary placeholder:text-text-light focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-300"
                      />
                    </div>
                  </div>

                  {/* Service */}
                  <div>
                    <label htmlFor="contact-service" className="block text-sm font-semibold text-text-primary mb-2">
                      Service Needed *
                    </label>
                    <select
                      id="contact-service"
                      required
                      defaultValue=""
                      className="w-full px-4 py-3 rounded-xl border border-border bg-surface text-text-primary focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-300 appearance-none"
                    >
                      <option value="" disabled>Select a service...</option>
                      {serviceOptions.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-semibold text-text-primary mb-2">
                      Additional Details
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3.5 top-3.5 w-4 h-4 text-text-light" />
                      <textarea
                        id="contact-message"
                        rows={4}
                        placeholder="Tell us about your property, approximate square footage, and any specific concerns..."
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-surface text-text-primary placeholder:text-text-light focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-300 resize-none"
                      />
                    </div>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    id="contact-submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-3 bg-accent hover:bg-accent-dark disabled:bg-accent/50 text-white py-4 rounded-2xl text-lg font-bold transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-accent/20 disabled:hover:scale-100"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Request Free Quote
                      </>
                    )}
                  </button>

                  <p className="text-center text-text-light text-xs">
                    By submitting, you agree to be contacted about your quote request.
                    We never share your information.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
