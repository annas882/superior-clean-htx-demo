import { useState } from 'react';
import { Camera } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import { config } from '../config';

function GalleryCard({ item }) {
  const [showAfter, setShowAfter] = useState(false);

  return (
    <div
      className="group relative rounded-2xl overflow-hidden cursor-pointer"
      onMouseEnter={() => setShowAfter(true)}
      onMouseLeave={() => setShowAfter(false)}
      onClick={() => setShowAfter(!showAfter)}
    >
      <div className={`aspect-[4/3] bg-gradient-to-br ${item.beforeColor} transition-opacity duration-700 ${showAfter ? 'opacity-0' : 'opacity-100'}`}>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-black/20 backdrop-blur-sm flex items-center justify-center">
              <Camera className="w-7 h-7 text-white/70" />
            </div>
            <p className="text-white/50 text-sm font-medium">Before</p>
          </div>
        </div>
      </div>

      <div className={`absolute inset-0 aspect-[4/3] bg-gradient-to-br ${item.afterColor} transition-opacity duration-700 ${showAfter ? 'opacity-100' : 'opacity-0'}`}>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center">
              <Camera className="w-7 h-7 text-primary/70" />
            </div>
            <p className="text-primary/50 text-sm font-medium">After</p>
          </div>
        </div>
      </div>

      <div className="absolute top-3 left-3 z-10">
        <span className={`px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm transition-all duration-500 ${
          showAfter
            ? 'bg-success/90 text-white'
            : 'bg-black/50 text-white'
        }`}>
          {showAfter ? '✓ AFTER' : 'BEFORE'}
        </span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-4 pt-10">
        <h3 className="text-white font-bold text-sm">{item.title}</h3>
        <p className="text-white/60 text-xs">{item.location}</p>
      </div>
    </div>
  );
}

export default function Gallery() {
  const [headerRef, headerVisible] = useReveal(0.2);

  return (
    <section id="gallery" className="py-24 sm:py-32 bg-surface-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={headerRef}
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${
            headerVisible ? 'animate-fade-in-up' : 'opacity-0'
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-6">
            <Camera className="w-4 h-4 text-accent" />
            <span className="text-sm font-semibold text-accent">Before & After</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white mb-5">
            See the{' '}
            <span className="gradient-text">Transformation</span>
          </h2>
          <p className="text-white/50 text-lg leading-relaxed">
            Real results from real projects in the {config.city} area. Hover or tap each image to reveal the dramatic before & after difference.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {config.gallery.map(item => (
            <GalleryCard key={item.id} item={item} />
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-white/40 text-sm mb-4">Want to see your property transformed?</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white px-8 py-3.5 rounded-xl font-bold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-accent/20"
          >
            Get Your Free Quote
          </a>
        </div>
      </div>
    </section>
  );
}
