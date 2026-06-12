import { useState, useEffect, useCallback } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const testimonials = [
  {
    name: 'Marcus Johnson',
    location: 'Heights, Houston',
    rating: 5,
    text: 'I couldn\'t believe the difference! My driveway had years of oil stains and grime — Superior Clean made it look brand new in under two hours. Extremely professional crew, showed up right on time. Already booked them for my back patio.',
    service: 'Driveway Cleaning',
    date: 'March 2025',
    initials: 'MJ',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    name: 'Sarah Mitchell',
    location: 'Katy, TX',
    rating: 5,
    text: 'We had green algae covering the entire north side of our house. These guys soft-washed the whole exterior and it looks like the day we moved in. Fair price, incredible results. 10/10 would recommend to anyone in the Houston area!',
    service: 'House Washing',
    date: 'April 2025',
    initials: 'SM',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    name: 'Robert Garcia',
    location: 'Sugar Land, TX',
    rating: 5,
    text: 'As a property manager, I need reliable vendors. Superior Clean HTX has been outstanding — they handle all 12 of my commercial properties. Always consistent, always professional. Their commercial pressure washing is top-notch.',
    service: 'Commercial Pressure Washing',
    date: 'May 2025',
    initials: 'RG',
    color: 'from-violet-500 to-purple-500',
  },
  {
    name: 'Jennifer Lee',
    location: 'The Woodlands, TX',
    rating: 5,
    text: 'Our wooden deck was gray and slippery from years of Houston weather. Superior Clean brought it back to life! The natural wood grain is visible again and it\'s no longer a slip hazard. Worth every penny.',
    service: 'Deck Cleaning',
    date: 'February 2025',
    initials: 'JL',
    color: 'from-amber-500 to-orange-500',
  },
  {
    name: 'David Thompson',
    location: 'Pearland, TX',
    rating: 5,
    text: 'Called on a Monday, they were out by Wednesday. Cleaned my entire patio, sidewalks, and pool deck. The crew was courteous and even moved my planters back after. Best pressure washing experience I\'ve had in Houston.',
    service: 'Patio & Sidewalk Cleaning',
    date: 'January 2025',
    initials: 'DT',
    color: 'from-rose-500 to-pink-500',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [headerRef, headerVisible] = useReveal(0.2);

  const next = useCallback(() => {
    setCurrent(prev => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent(prev => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section id="testimonials" className="py-24 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${
            headerVisible ? 'animate-fade-in-up' : 'opacity-0'
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-primary/5 rounded-full px-4 py-2 mb-6">
            <Star className="w-4 h-4 text-primary fill-primary" />
            <span className="text-sm font-semibold text-primary">Customer Reviews</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-text-primary mb-5">
            What Our Houston{' '}
            <span className="gradient-text">Customers Say</span>
          </h2>
          <p className="text-text-secondary text-lg leading-relaxed">
            Don't just take our word for it — hear from homeowners and business owners
            who've experienced the Superior Clean difference.
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          {/* Card */}
          <div className="relative overflow-hidden rounded-3xl bg-surface border border-border/50 p-8 sm:p-12 min-h-[320px]">
            {/* Quote Icon */}
            <Quote className="absolute top-6 right-6 w-16 h-16 text-primary/5" />

            {testimonials.map((t, i) => (
              <div
                key={i}
                className={`transition-all duration-700 ${
                  i === current
                    ? 'opacity-100 translate-x-0'
                    : 'opacity-0 translate-x-8 absolute inset-0 p-8 sm:p-12 pointer-events-none'
                }`}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-text-primary text-lg sm:text-xl leading-relaxed mb-8 font-medium">
                  "{t.text}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center`}>
                    <span className="text-white font-bold text-sm">{t.initials}</span>
                  </div>
                  <div>
                    <p className="font-bold text-text-primary">{t.name}</p>
                    <p className="text-text-light text-sm">{t.location} · {t.service}</p>
                  </div>
                  <div className="ml-auto hidden sm:block">
                    <span className="text-xs text-text-light bg-surface-dark/5 px-3 py-1 rounded-full">
                      {t.date}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6">
            <button
              onClick={prev}
              id="testimonial-prev"
              className="p-3 rounded-xl bg-surface border border-border/50 text-text-secondary hover:text-primary hover:border-primary/20 hover:shadow-lg transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-500 ${
                    i === current ? 'w-8 bg-primary' : 'w-2 bg-border hover:bg-text-light'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              id="testimonial-next"
              className="p-3 rounded-xl bg-surface border border-border/50 text-text-secondary hover:text-primary hover:border-primary/20 hover:shadow-lg transition-all duration-300"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
