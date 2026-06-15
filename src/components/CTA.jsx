import { Phone, MessageSquare, ArrowRight, Sparkles } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import { config, getPhoneHref, formatRating } from '../config';

export default function CTA() {
  const [ref, isVisible] = useReveal(0.15);

  return (
    <section id="cta" ref={ref} className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-primary-light" />
      <div className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath fill-rule='evenodd' d='M0 0h20v20H0V0zm20 20h20v20H20V20z'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/15 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-400/10 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div
          className={`inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-4 py-2 mb-8 transition-all duration-700 ${
            isVisible ? 'animate-fade-in-up' : 'opacity-0'
          }`}
        >
          <Sparkles className="w-4 h-4 text-accent-light" />
          <span className="text-white/80 text-sm font-semibold">Limited Availability</span>
        </div>

        <h2
          className={`font-display font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6 transition-all duration-700 delay-100 ${
            isVisible ? 'animate-fade-in-up' : 'opacity-0'
          }`}
        >
          Ready to Transform{' '}
          <span className="text-accent-light">Your Property?</span>
        </h2>

        <p
          className={`text-white/65 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto mb-10 transition-all duration-700 delay-200 ${
            isVisible ? 'animate-fade-in-up' : 'opacity-0'
          }`}
        >
          Join {config.reviewCount}+ satisfied {config.city} customers. Get a free,
          no-obligation quote today and see why we're rated {formatRating(config.rating)} stars.
        </p>

        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-10 transition-all duration-700 delay-300 ${
            isVisible ? 'animate-fade-in-up' : 'opacity-0'
          }`}
        >
          <a
            href={getPhoneHref(config.phone)}
            id="cta-call-btn"
            className="group flex items-center gap-3 bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-2xl text-lg font-bold transition-all duration-300 hover:scale-105 shadow-2xl shadow-accent/25 hover:shadow-accent/40 w-full sm:w-auto justify-center"
          >
            <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            Call {config.phone}
          </a>
          <a
            href="#contact"
            id="cta-quote-btn"
            className="group flex items-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-2xl text-lg font-bold transition-all duration-300 hover:scale-105 w-full sm:w-auto justify-center"
          >
            Request a Quote
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <p
          className={`text-white/30 text-sm transition-all duration-700 delay-[400ms] ${
            isVisible ? 'animate-fade-in' : 'opacity-0'
          }`}
        >
          ✓ Free Estimates &nbsp;·&nbsp; ✓ No Obligation &nbsp;·&nbsp; ✓ Same-Day Response
        </p>
      </div>
    </section>
  );
}
