import { Users, ShieldCheck, ThumbsUp, BadgeDollarSign, CheckCircle } from 'lucide-react';
import { useStaggerReveal, useReveal } from '../hooks/useReveal';

const reasons = [
  {
    icon: Users,
    title: 'Experienced Team',
    description:
      'Our skilled technicians bring years of pressure washing expertise to every project. We know the right technique, pressure, and solution for every surface type in Houston\'s unique climate.',
    highlights: ['Factory-trained techs', 'Surface-specific methods', 'Ongoing education'],
    iconColor: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    icon: ShieldCheck,
    title: 'Reliable Service',
    description:
      'We show up on time, every time. With Superior Clean HTX, you get transparent pricing, clear communication, and work that\'s done right the first time — no surprises.',
    highlights: ['On-time guarantee', 'Transparent quotes', 'Consistent quality'],
    iconColor: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
  },
  {
    icon: ThumbsUp,
    title: 'Customer Satisfaction',
    description:
      'Our 4.9-star rating speaks for itself. We don\'t just clean — we build relationships with our Houston neighbors through exceptional service and results that exceed expectations.',
    highlights: ['4.9★ average rating', '100% satisfaction goal', 'Follow-up inspections'],
    iconColor: 'text-amber-600',
    bgColor: 'bg-amber-50',
  },
  {
    icon: BadgeDollarSign,
    title: 'Affordable Pricing',
    description:
      'Premium pressure washing doesn\'t have to break the bank. We offer competitive Houston-area pricing with free estimates and no hidden fees — ever.',
    highlights: ['Free estimates', 'No hidden fees', 'Competitive rates'],
    iconColor: 'text-violet-600',
    bgColor: 'bg-violet-50',
  },
];

export default function WhyChooseUs() {
  const [headerRef, headerVisible] = useReveal(0.2);
  const [refs, visibleItems] = useStaggerReveal(reasons.length, 150);

  return (
    <section id="why-choose-us" className="py-24 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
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
            Why Houston Homeowners{' '}
            <span className="gradient-text">Trust Superior Clean</span>
          </h2>
          <p className="text-text-secondary text-lg leading-relaxed">
            We're not just another pressure washing company. We're your neighbors — committed
            to making Houston properties shine with professionalism, integrity, and results.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {reasons.map((reason, i) => {
            const Icon = reason.icon;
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
                  {/* Icon */}
                  <div className={`shrink-0 w-16 h-16 ${reason.bgColor} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-8 h-8 ${reason.iconColor}`} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-bold text-xl text-text-primary mb-2 group-hover:text-primary transition-colors duration-300">
                      {reason.title}
                    </h3>
                    <p className="text-text-secondary text-sm leading-relaxed mb-4">
                      {reason.description}
                    </p>

                    {/* Highlights */}
                    <div className="space-y-2">
                      {reason.highlights.map(h => (
                        <div key={h} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-success shrink-0" />
                          <span className="text-sm font-medium text-text-primary">{h}</span>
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
