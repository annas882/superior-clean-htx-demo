import { Phone, MessageSquare, ChevronDown, Shield, Star, Droplets } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

export default function Hero() {
  const [ref, isVisible] = useReveal(0.1);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        {/* Deep gradient background simulating a professional exterior scene */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-primary-light" />
        
        {/* Overlay pattern */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='m36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm-6 60v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        {/* Gradient orbs for depth */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-32 w-[500px] h-[500px] bg-primary-light/20 rounded-full blur-[150px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-400/5 rounded-full blur-[200px]" />

        {/* Water drop particles */}
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white/10"
            style={{
              width: `${4 + Math.random() * 8}px`,
              height: `${4 + Math.random() * 8}px`,
              top: `${15 + Math.random() * 70}%`,
              left: `${10 + Math.random() * 80}%`,
              animation: `water-drop ${2 + Math.random() * 3}s ease-in-out ${Math.random() * 2}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 w-full">
        <div className="max-w-3xl">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full px-4 py-2 mb-8 transition-all duration-700 ${
              isVisible ? 'animate-fade-in-up' : 'opacity-0'
            }`}
          >
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-accent text-accent" />
              ))}
            </div>
            <span className="text-white/90 text-sm font-medium">4.9 Stars · Houston's Top Choice</span>
          </div>

          {/* Headline */}
          <h1
            className={`font-display font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-[1.08] mb-6 transition-all duration-700 delay-100 ${
              isVisible ? 'animate-fade-in-up' : 'opacity-0'
            }`}
          >
            Houston's Premier{' '}
            <span className="relative inline-block">
              <span className="gradient-text">Pressure Washing</span>
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                <path d="M2 8C60 2 180 2 298 8" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
              </svg>
            </span>{' '}
            Experts
          </h1>

          {/* Subheadline */}
          <p
            className={`text-lg sm:text-xl text-white/75 leading-relaxed mb-10 max-w-xl transition-all duration-700 delay-200 ${
              isVisible ? 'animate-fade-in-up' : 'opacity-0'
            }`}
          >
            Transform your property with professional-grade cleaning that makes driveways, 
            homes, and commercial spaces look brand new. Fully insured, locally owned, 
            and trusted by homeowners across Houston, TX.
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-4 mb-14 transition-all duration-700 delay-300 ${
              isVisible ? 'animate-fade-in-up' : 'opacity-0'
            }`}
          >
            <a
              href="tel:+13464460050"
              id="hero-call-btn"
              className="group flex items-center justify-center gap-3 bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-2xl text-lg font-bold transition-all duration-300 hover:scale-105 shadow-2xl shadow-accent/30 hover:shadow-accent/50 animate-pulse-glow"
            >
              <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              Call Now — Free Estimate
            </a>
            <a
              href="#contact"
              id="hero-quote-btn"
              className="group flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-2xl text-lg font-bold transition-all duration-300 hover:scale-105"
            >
              <MessageSquare className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Get Free Quote
            </a>
          </div>

          {/* Trust Indicators */}
          <div
            className={`flex flex-wrap gap-6 transition-all duration-700 delay-[400ms] ${
              isVisible ? 'animate-fade-in-up' : 'opacity-0'
            }`}
          >
            {[
              { icon: Shield, text: 'Fully Insured' },
              { icon: Droplets, text: 'Eco-Friendly' },
              { icon: Star, text: '4.9★ Rated' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-white/60">
                <Icon className="w-4 h-4 text-accent-light" />
                <span className="text-sm font-medium">{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative card floating on the right (desktop only) */}
        <div
          className={`hidden xl:block absolute right-8 top-1/2 -translate-y-1/2 transition-all duration-1000 delay-500 ${
            isVisible ? 'animate-slide-in-right' : 'opacity-0'
          }`}
        >
          <div className="glass rounded-3xl p-6 w-72 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-accent/20 rounded-2xl flex items-center justify-center">
                <Droplets className="w-6 h-6 text-accent-light" />
              </div>
              <div>
                <p className="text-white font-bold text-sm">Superior Results</p>
                <p className="text-white/50 text-xs">Every time, guaranteed</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-white/60">Customer Satisfaction</span>
                <span className="text-accent-light font-bold">98%</span>
              </div>
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-accent to-accent-light rounded-full" style={{ width: '98%' }} />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-white/60">On-Time Arrival</span>
                <span className="text-accent-light font-bold">100%</span>
              </div>
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-accent to-accent-light rounded-full" style={{ width: '100%' }} />
              </div>
            </div>
            <div className="pt-2 border-t border-white/10">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-light to-accent border-2 border-primary-dark flex items-center justify-center">
                      <span className="text-[10px] text-white font-bold">
                        {['J', 'M', 'S'][i - 1]}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-white/50 text-xs">
                  <span className="text-white font-semibold">10+</span> happy customers
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: '1.5s' }}>
        <span className="text-white/40 text-xs font-medium tracking-widest uppercase">Explore</span>
        <ChevronDown className="w-5 h-5 text-white/40 animate-bounce" />
      </div>
    </section>
  );
}
