import { Star, MapPin, Clock, Award } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import { config, formatRating } from '../config';

export default function TrustBar() {
  const [ref, isVisible] = useReveal(0.1);

  const trustItems = [
    {
      icon: Star,
      value: formatRating(config.rating),
      label: 'Star Rating',
      sublabel: `Based on ${config.reviewCount}+ Reviews`,
      bgColor: 'bg-amber-50',
      textColor: 'text-amber-600',
      showStars: true,
    },
    {
      icon: MapPin,
      value: 'Local',
      label: `${config.city} Business`,
      sublabel: `Proudly Serving ${config.state}`,
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600',
      showStars: false,
    },
    {
      icon: Clock,
      value: 'Fast',
      label: 'Response Time',
      sublabel: 'Same-Day Availability',
      bgColor: 'bg-emerald-50',
      textColor: 'text-emerald-600',
      showStars: false,
    },
    {
      icon: Award,
      value: '100%',
      label: 'Professional',
      sublabel: 'Licensed & Insured',
      bgColor: 'bg-violet-50',
      textColor: 'text-violet-600',
      showStars: false,
    },
  ];

  return (
    <section id="trust-bar" ref={ref} className="relative -mt-16 z-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl shadow-primary/8 border border-border/50 p-3 sm:p-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {trustItems.map(({ icon: Icon, value, label, sublabel, bgColor, textColor, showStars }, i) => (
              <div
                key={label}
                className={`group flex items-center gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl hover:bg-surface transition-all duration-500 cursor-default ${
                  isVisible ? 'animate-fade-in-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className={`shrink-0 w-12 h-12 sm:w-14 sm:h-14 ${bgColor} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-6 h-6 sm:w-7 sm:h-7 ${textColor}`} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display font-black text-xl sm:text-2xl text-text-primary">{value}</span>
                    {showStars && (
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, j) => (
                          <Star key={j} className="w-3 h-3 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-text-primary">{label}</p>
                  <p className="text-xs text-text-light hidden sm:block">{sublabel}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
