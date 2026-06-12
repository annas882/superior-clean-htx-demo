import {
  Home,
  Building2,
  Warehouse,
  CarFront,
  Footprints,
  Sun,
  TreePine,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { useStaggerReveal } from '../hooks/useReveal';

const services = [
  {
    icon: Home,
    title: 'Residential Pressure Washing',
    description:
      'Complete exterior cleaning for your home. We safely remove years of dirt, mildew, and staining from every surface — restoring your home\'s curb appeal.',
    tags: ['Homes', 'Apartments'],
  },
  {
    icon: Building2,
    title: 'Commercial Pressure Washing',
    description:
      'Keep your business looking professional and inviting. We clean storefronts, parking garages, office buildings, and more with commercial-grade equipment.',
    tags: ['Offices', 'Retail'],
  },
  {
    icon: Warehouse,
    title: 'House Washing',
    description:
      'Soft wash and pressure wash techniques tailored to your home\'s exterior. We eliminate algae, mold, and grime without damaging paint or siding.',
    tags: ['Vinyl', 'Brick', 'Stucco'],
  },
  {
    icon: CarFront,
    title: 'Driveway Cleaning',
    description:
      'Remove oil stains, tire marks, and embedded grime from concrete and paver driveways. See the dramatic before & after difference.',
    tags: ['Concrete', 'Pavers'],
  },
  {
    icon: Footprints,
    title: 'Sidewalk Cleaning',
    description:
      'Restore walkways and sidewalks to like-new condition. Eliminate slippery algae buildup and unsightly discoloration.',
    tags: ['Walkways', 'Paths'],
  },
  {
    icon: Sun,
    title: 'Patio Cleaning',
    description:
      'Revitalize your outdoor living space. We deep-clean patios of all materials — from natural stone to stamped concrete.',
    tags: ['Stone', 'Concrete'],
  },
  {
    icon: TreePine,
    title: 'Deck Cleaning',
    description:
      'Extend the life of your wood or composite deck with professional cleaning that removes gray weathering, mold, and slippery buildup.',
    tags: ['Wood', 'Composite'],
  },
  {
    icon: Sparkles,
    title: 'Exterior Surface Cleaning',
    description:
      'Fences, retaining walls, gutters, and more. If it\'s outside and dirty, we can make it look brand new with our surface cleaning services.',
    tags: ['Fences', 'Walls'],
  },
];

export default function Services() {
  const [refs, visibleItems] = useStaggerReveal(services.length, 80);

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
            Professional Pressure Washing{' '}
            <span className="gradient-text">Services in Houston</span>
          </h2>
          <p className="text-text-secondary text-lg leading-relaxed">
            From residential driveways to large commercial properties, we deliver spotless
            results with industry-leading equipment and eco-friendly cleaning solutions.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, i) => {
            const Icon = service.icon;
            const isVis = visibleItems.has(i);
            return (
              <div
                key={service.title}
                ref={el => (refs.current[i] = el)}
                className={`group relative bg-white rounded-2xl p-6 border border-border/50 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 hover:-translate-y-1 cursor-default ${
                  isVis ? 'animate-fade-in-up' : 'opacity-0'
                }`}
              >
                {/* Icon */}
                <div className="w-14 h-14 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <Icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" />
                </div>

                {/* Content */}
                <h3 className="font-display font-bold text-lg text-text-primary mb-2 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-4">
                  {service.description}
                </p>

                {/* Tags */}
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

                {/* Link */}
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
