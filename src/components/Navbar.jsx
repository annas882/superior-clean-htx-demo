import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { config, getPhoneHref } from '../config';
import { getIcon } from '../utils/iconMap';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-choose-us' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const BrandIcon = getIcon(config.brandIcon);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-lg shadow-primary/5 py-2'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 group">
            <div className={`p-2 rounded-xl transition-all duration-300 ${
              scrolled
                ? 'bg-primary text-white'
                : 'bg-white/15 backdrop-blur-sm text-white'
            } group-hover:scale-105`}>
              <BrandIcon className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className={`font-display font-bold text-lg leading-tight transition-colors duration-300 ${
                scrolled ? 'text-primary-dark' : 'text-white'
              }`}>
                {config.businessName}
              </span>
              <span className={`text-[10px] font-semibold tracking-[0.2em] uppercase transition-colors duration-300 ${
                scrolled ? 'text-accent' : 'text-accent-light'
              }`}>
                {config.businessTagline}
              </span>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105 ${
                  scrolled
                    ? 'text-text-secondary hover:text-primary hover:bg-primary/5'
                    : 'text-white/85 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href={getPhoneHref(config.phone)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
                scrolled
                  ? 'text-primary hover:bg-primary/5'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <Phone className="w-4 h-4" />
              {config.phone}
            </a>
            <a
              href="#contact"
              className="bg-accent hover:bg-accent-dark text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-accent/30"
            >
              Free Quote
            </a>
          </div>

          <button
            id="mobile-menu-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 rounded-xl transition-all duration-300 ${
              scrolled
                ? 'text-primary-dark hover:bg-primary/5'
                : 'text-white hover:bg-white/10'
            }`}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <div
        className={`lg:hidden fixed inset-0 top-0 bg-primary-dark/98 backdrop-blur-2xl transition-all duration-500 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{ zIndex: 100 }}
      >
        <div className="flex flex-col h-full pt-24 px-6 pb-8">
          <div className="flex flex-col gap-2">
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`text-white/90 hover:text-white text-2xl font-display font-semibold py-3 px-4 rounded-xl hover:bg-white/5 transition-all duration-300 ${
                  mobileOpen ? 'animate-fade-in-up' : ''
                }`}
                style={{ animationDelay: `${i * 80}ms` }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="mt-auto flex flex-col gap-3">
            <a
              href={getPhoneHref(config.phone)}
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-3 bg-white/10 text-white py-4 rounded-2xl text-lg font-bold hover:bg-white/20 transition-all duration-300"
            >
              <Phone className="w-5 h-5" />
              {config.phone}
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center bg-accent text-white py-4 rounded-2xl text-lg font-bold hover:bg-accent-dark transition-all duration-300"
            >
              Get Free Quote
            </a>
          </div>
        </div>

        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-6 right-6 p-2 text-white/80 hover:text-white rounded-xl hover:bg-white/10 transition-all"
          aria-label="Close menu"
        >
          <X className="w-7 h-7" />
        </button>
      </div>
    </nav>
  );
}
