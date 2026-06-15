import { Phone, Mail, MapPin, ArrowUp, Globe, Share2 } from 'lucide-react';
import { config, getPhoneHref } from '../config';
import { getIcon } from '../utils/iconMap';

const quickLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const BrandIcon = getIcon(config.brandIcon);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="bg-surface-dark text-white relative">
      <div className="h-1 bg-gradient-to-r from-primary via-accent to-primary-light" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-5 group">
              <div className="p-2 rounded-xl bg-primary group-hover:scale-105 transition-transform">
                <BrandIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="font-display font-bold text-lg text-white block leading-tight">{config.businessName}</span>
                <span className="text-[10px] font-semibold tracking-[0.2em] text-accent-light uppercase">{config.businessTagline}</span>
              </div>
            </a>
            <p className="text-white/50 text-sm leading-relaxed mb-5">
              {config.footerDescription}
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="w-10 h-10 bg-white/5 hover:bg-primary rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Globe className="w-5 h-5" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="w-10 h-10 bg-white/5 hover:bg-primary rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Share2 className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold text-white mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/50 hover:text-accent-light text-sm transition-colors duration-300 hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-white mb-5">Our Services</h3>
            <ul className="space-y-3">
              {config.services.map(s => (
                <li key={s.title}>
                  <a
                    href="#services"
                    className="text-white/50 hover:text-accent-light text-sm transition-colors duration-300 hover:translate-x-1 inline-block"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-white mb-5">Get In Touch</h3>
            <div className="space-y-4">
              <a href={getPhoneHref(config.phone)} className="flex items-center gap-3 text-white/50 hover:text-accent-light text-sm transition-colors duration-300">
                <Phone className="w-4 h-4 shrink-0" />
                {config.phone}
              </a>
              <a href={`mailto:${config.email}`} className="flex items-center gap-3 text-white/50 hover:text-accent-light text-sm transition-colors duration-300">
                <Mail className="w-4 h-4 shrink-0" />
                {config.email}
              </a>
              <div className="flex items-start gap-3 text-white/50 text-sm">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{config.city}, {config.state}<br />Serving surrounding areas</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-sm text-center sm:text-left">
            © {new Date().getFullYear()} {config.businessName}. All rights reserved. {config.city}, {config.state}.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-white/30 hover:text-white/60 text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/30 hover:text-white/60 text-xs transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>

      <button
        onClick={scrollToTop}
        id="back-to-top"
        className="fixed bottom-6 right-6 z-40 w-12 h-12 bg-primary hover:bg-primary-dark text-white rounded-full shadow-xl shadow-primary/30 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-2xl"
        aria-label="Back to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </footer>
  );
}
