import { ShieldCheck, CheckCircle } from 'lucide-react';
import { useStaggerReveal, useReveal } from '../hooks/useReveal';
import { config, formatRating } from '../config';
import { getIcon } from '../utils/iconMap';

export default function WhyChooseUs() {
  const [headerRef, headerVisible] = useReveal(0.2);
  const [refs, visibleItems] = useStaggerReveal(config.benefits.length, 150);

  return (
    <section id="why-choose-us" className="py-24 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={headerRef}
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${
            headerVisible ? 'animate-fade-in-up' : 'opacity-0'
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-accent/10 rounded-full px-4 py-2 mb-6">
            <ShieldCheck className="w-4 h-4 text-accent-dark" />
            <span className="text-sm font-semibold text-accent-dark">Why Choose Us</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-text-primary mb-5">
            Why {config.city} Customers{' '}
            <span className="gradient-text">Trust {config.businessName}</span>
          </h2>
          <p className="text-text-secondary text-lg leading-relaxed">
            We're not just another service company. We're your neighbors — committed
            to delivering professional results with integrity, reliability, and care.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {config.benefits.map((reason, i) => {
            const Icon = getIcon(reason.icon);
            const isVis = visibleItems.has(i);
            return (
              <div
                key={reason.title}
                ref={el => (refs.current[i] = el)}
                className={`group relative bg-surface rounded-3xl p-8 border border-border/50 hover:border-primary/15 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 ${
                  isVis ? 'animate-fade-in-up' : 'opacity-0'
                }`}
              >
                <div className="flex items-start gap-5">
                  <div className={`shrink-0 w-16 h-16 ${reason.bgColor} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-8 h-8 ${reason.iconColor}`} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-bold text-xl text-text-primary mb-2 group-hover:text-primary transition-colors duration-300">
                      {reason.title}
                    </h3>
                    <p className="text-text-secondary text-sm leading-relaxed mb-4">
                      {reason.description.replace('{rating}', formatRating(config.rating))}
                    </p>

                    <div className="space-y-2">
                      {reason.highlights.map(h => (
                        <div key={h} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-success shrink-0" />
                          <span className="text-sm font-medium text-text-primary">
                            {h.replace('{rating}', formatRating(config.rating))}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
