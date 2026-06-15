import { Sparkles, ArrowRight } from 'lucide-react';
import { useStaggerReveal } from '../hooks/useReveal';
import { config } from '../config';
import { getIcon } from '../utils/iconMap';

export default function Services() {
  const [refs, visibleItems] = useStaggerReveal(config.services.length, 80);

  return (
    <section id="services" className="py-24 sm:py-32 bg-surface water-texture">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/5 rounded-full px-4 py-2 mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-primary">Our Services</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-text-primary mb-5">
            Professional {config.industryLabel}{' '}
            <span className="gradient-text">in {config.city}</span>
          </h2>
          <p className="text-text-secondary text-lg leading-relaxed">
            From residential projects to large commercial properties, we deliver outstanding
            results with professional equipment and proven techniques.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {config.services.map((service, i) => {
            const Icon = getIcon(service.icon);
            const isVis = visibleItems.has(i);
            return (
              <div
                key={service.title}
                ref={el => (refs.current[i] = el)}
                className={`group relative bg-white rounded-2xl p-6 border border-border/50 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 hover:-translate-y-1 cursor-default ${
                  isVis ? 'animate-fade-in-up' : 'opacity-0'
                }`}
              >
                <div className="w-14 h-14 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <Icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" />
                </div>

                <h3 className="font-display font-bold text-lg text-text-primary mb-2 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-4">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {service.tags.map(tag => (
                    <span
                      key={tag}
                      className="text-xs font-medium text-primary/70 bg-primary/5 px-2.5 py-1 rounded-lg"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0"
                >
                  Get Quote
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
