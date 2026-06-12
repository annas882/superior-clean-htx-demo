import { useState } from 'react';
import { Camera, ChevronLeft, ChevronRight } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const galleryItems = [
  {
    id: 1,
    title: 'Concrete Driveway Revival',
    location: 'Heights, Houston TX',
    beforeColor: 'from-stone-500 via-stone-400 to-stone-600',
    afterColor: 'from-slate-200 via-gray-100 to-slate-200',
    beforeLabel: 'Before',
    afterLabel: 'After',
    description: 'Heavy oil stains and years of grime removed',
  },
  {
    id: 2,
    title: 'Vinyl Siding House Wash',
    location: 'Katy, TX',
    beforeColor: 'from-green-800/40 via-stone-400 to-stone-500',
    afterColor: 'from-sky-100 via-white to-sky-50',
    beforeLabel: 'Before',
    afterLabel: 'After',
    description: 'Algae and mildew eliminated with soft wash',
  },
  {
    id: 3,
    title: 'Brick Patio Restoration',
    location: 'Sugar Land, TX',
    beforeColor: 'from-stone-600 via-amber-900/30 to-stone-500',
    afterColor: 'from-amber-200 via-orange-100 to-amber-100',
    beforeLabel: 'Before',
    afterLabel: 'After',
    description: 'Moss and discoloration completely removed',
  },
  {
    id: 4,
    title: 'Commercial Sidewalk',
    location: 'Downtown Houston, TX',
    beforeColor: 'from-gray-600 via-gray-500 to-gray-700',
    afterColor: 'from-gray-200 via-gray-100 to-gray-200',
    beforeLabel: 'Before',
    afterLabel: 'After',
    description: 'Gum, stains, and foot traffic grime removed',
  },
  {
    id: 5,
    title: 'Wood Deck Cleaning',
    location: 'The Woodlands, TX',
    beforeColor: 'from-gray-500 via-stone-500 to-gray-600',
    afterColor: 'from-amber-300 via-yellow-200 to-amber-200',
    beforeLabel: 'Before',
    afterLabel: 'After',
    description: 'Gray weathering stripped, natural wood restored',
  },
  {
    id: 6,
    title: 'Pool Deck Deep Clean',
    location: 'Pearland, TX',
    beforeColor: 'from-green-700/30 via-stone-400 to-stone-500',
    afterColor: 'from-stone-200 via-gray-100 to-stone-100',
    beforeLabel: 'Before',
    afterLabel: 'After',
    description: 'Slippery algae removed for safety',
  },
];

function GalleryCard({ item }) {
  const [showAfter, setShowAfter] = useState(false);

  return (
    <div
      className="group relative rounded-2xl overflow-hidden cursor-pointer"
      onMouseEnter={() => setShowAfter(true)}
      onMouseLeave={() => setShowAfter(false)}
      onClick={() => setShowAfter(!showAfter)}
    >
      {/* Before Image Placeholder */}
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

      {/* After Image Placeholder */}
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

      {/* Label Badge */}
      <div className="absolute top-3 left-3 z-10">
        <span className={`px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm transition-all duration-500 ${
          showAfter
            ? 'bg-success/90 text-white'
            : 'bg-black/50 text-white'
        }`}>
          {showAfter ? '✓ AFTER' : 'BEFORE'}
        </span>
      </div>

      {/* Info Overlay */}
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
        {/* Header */}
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
            Real results from real Houston properties. Hover or tap each image to reveal the dramatic before & after difference.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {galleryItems.map(item => (
            <GalleryCard key={item.id} item={item} />
          ))}
        </div>

        {/* Bottom CTA */}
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
