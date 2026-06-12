import { Star, MapPin, Clock, Award } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const trustItems = [
  {
    icon: Star,
    value: '4.9',
    label: 'Star Rating',
    sublabel: 'Based on 10+ Reviews',
    color: 'from-amber-400 to-orange-500',
    bgColor: 'bg-amber-50',
    textColor: 'text-amber-600',
  },
  {
    icon: MapPin,
    value: 'Local',
    label: 'Houston Business',
    sublabel: 'Proudly Serving HTX',
    color: 'from-blue-400 to-blue-600',
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-600',
  },
  {
    icon: Clock,
    value: 'Fast',
    label: 'Response Time',
    sublabel: 'Same-Day Availability',
    color: 'from-emerald-400 to-teal-600',
    bgColor: 'bg-emerald-50',
    textColor: 'text-emerald-600',
  },
  {
    icon: Award,
    value: '100%',
    label: 'Professional',
    sublabel: 'Licensed & Insured',
    color: 'from-violet-400 to-purple-600',
    bgColor: 'bg-violet-50',
    textColor: 'text-violet-600',
  },
];

export default function TrustBar() {
  const [ref, isVisible] = useReveal(0.1);

  return (
    <section id="trust-bar" ref={ref} className="relative -mt-16 z-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl shadow-primary/8 border border-border/50 p-3 sm:p-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {trustItems.map(({ icon: Icon, value, label, sublabel, color, bgColor, textColor }, i) => (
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
                    {value === '4.9' && (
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
