/**
 * Local Service Business Demo — Site Configuration
 * ================================================
 * Customize this file to instantly rebrand the entire website.
 * Update business details, services, hero copy, and more in one place.
 */

export const config = {
  businessName: 'Your Business Name',
  phone: 'Your Phone Number',
  email: 'Your Email',
  city: 'Your City',
  state: 'Your State',
  rating: 4.9,
  reviewCount: 127,

  heroTitle: "Your City's Trusted Local Service Professionals",
  heroDescription:
    'Transform your property with reliable, professional service you can count on. Fully insured, locally owned, and dedicated to delivering exceptional results for homeowners and businesses in your area.',

  /** Lucide icon name for logo (e.g. Droplets, Wrench, TreePine, Home) */
  brandIcon: 'Wrench',

  /** Short tagline shown under the business name in the navbar/footer */
  businessTagline: 'Professional Local Services',

  /** Primary industry label used in section headings */
  industryLabel: 'Local Services',

  services: [
    {
      icon: 'Home',
      title: 'Residential Services',
      description:
        'Complete solutions for your home. We handle every job with care — restoring curb appeal and protecting your investment.',
      tags: ['Homes', 'Apartments'],
    },
    {
      icon: 'Building2',
      title: 'Commercial Services',
      description:
        'Keep your business looking professional and inviting. We serve storefronts, offices, warehouses, and multi-unit properties.',
      tags: ['Offices', 'Retail'],
    },
    {
      icon: 'Warehouse',
      title: 'Exterior Care',
      description:
        "Expert techniques tailored to your property's exterior. We eliminate buildup, stains, and wear without causing damage.",
      tags: ['Vinyl', 'Brick', 'Stucco'],
    },
    {
      icon: 'CarFront',
      title: 'Driveway & Hardscape',
      description:
        'Remove stains, marks, and embedded grime from concrete, pavers, and stone surfaces. See the dramatic before & after difference.',
      tags: ['Concrete', 'Pavers'],
    },
    {
      icon: 'Footprints',
      title: 'Walkway Services',
      description:
        'Restore walkways and paths to like-new condition. Eliminate slippery buildup and unsightly discoloration.',
      tags: ['Walkways', 'Paths'],
    },
    {
      icon: 'Sun',
      title: 'Outdoor Living Spaces',
      description:
        'Revitalize patios, decks, and outdoor areas of all materials — from natural stone to stamped concrete.',
      tags: ['Patios', 'Decks'],
    },
    {
      icon: 'TreePine',
      title: 'Landscape & Grounds',
      description:
        'Professional care for lawns, beds, trees, and outdoor features that keep your property looking its best year-round.',
      tags: ['Lawns', 'Trees'],
    },
    {
      icon: 'Sparkles',
      title: 'Specialty Services',
      description:
        'Fences, roofs, garage doors, and more. If it needs expert attention, we deliver results that last.',
      tags: ['Roofing', 'Repairs'],
    },
  ],

  serviceAreas: [
    'Downtown',
    'North Side',
    'South Side',
    'East End',
    'West End',
    'Suburbs',
    'Surrounding Counties',
  ],

  testimonials: [
    {
      name: 'Marcus Johnson',
      location: 'Local Homeowner',
      rating: 5,
      text: "I couldn't believe the difference! Years of buildup and wear were gone in under two hours. The crew was extremely professional and showed up right on time. Already booked them for another project.",
      service: 'Residential Service',
      date: 'March 2025',
      initials: 'MJ',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      name: 'Sarah Mitchell',
      location: 'Verified Customer',
      rating: 5,
      text: 'We had a problem that had been building for years. These folks handled the whole job and it looks like the day we moved in. Fair price, incredible results. Would recommend to anyone in the area!',
      service: 'Exterior Care',
      date: 'April 2025',
      initials: 'SM',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      name: 'Robert Garcia',
      location: 'Property Manager',
      rating: 5,
      text: 'As a property manager, I need reliable vendors. This team has been outstanding — they handle all of my commercial properties. Always consistent, always professional. Top-notch service every time.',
      service: 'Commercial Service',
      date: 'May 2025',
      initials: 'RG',
      color: 'from-violet-500 to-purple-500',
    },
    {
      name: 'Jennifer Lee',
      location: 'Verified Customer',
      rating: 5,
      text: 'Our outdoor space was worn and unsafe from years of weather exposure. They brought it back to life! Everything looks great again and we feel much safer. Worth every penny.',
      service: 'Outdoor Living',
      date: 'February 2025',
      initials: 'JL',
      color: 'from-amber-500 to-orange-500',
    },
    {
      name: 'David Thompson',
      location: 'Local Homeowner',
      rating: 5,
      text: 'Called on a Monday, they were out by Wednesday. The crew was courteous, thorough, and even cleaned up after themselves. Best service experience I have had in years.',
      service: 'Specialty Service',
      date: 'January 2025',
      initials: 'DT',
      color: 'from-rose-500 to-pink-500',
    },
  ],

  gallery: [
    {
      id: 1,
      title: 'Driveway Transformation',
      location: 'Residential Project',
      beforeColor: 'from-stone-500 via-stone-400 to-stone-600',
      afterColor: 'from-slate-200 via-gray-100 to-slate-200',
      description: 'Heavy stains and years of grime removed',
    },
    {
      id: 2,
      title: 'Exterior Refresh',
      location: 'Home Service',
      beforeColor: 'from-green-800/40 via-stone-400 to-stone-500',
      afterColor: 'from-sky-100 via-white to-sky-50',
      description: 'Buildup and discoloration eliminated',
    },
    {
      id: 3,
      title: 'Patio Restoration',
      location: 'Outdoor Project',
      beforeColor: 'from-stone-600 via-amber-900/30 to-stone-500',
      afterColor: 'from-amber-200 via-orange-100 to-amber-100',
      description: 'Moss and discoloration completely removed',
    },
    {
      id: 4,
      title: 'Commercial Property',
      location: 'Business Client',
      beforeColor: 'from-gray-600 via-gray-500 to-gray-700',
      afterColor: 'from-gray-200 via-gray-100 to-gray-200',
      description: 'Stains and heavy foot traffic grime removed',
    },
    {
      id: 5,
      title: 'Deck & Outdoor Space',
      location: 'Residential Project',
      beforeColor: 'from-gray-500 via-stone-500 to-gray-600',
      afterColor: 'from-amber-300 via-yellow-200 to-amber-200',
      description: 'Weathering stripped, natural finish restored',
    },
    {
      id: 6,
      title: 'Pool & Patio Area',
      location: 'Home Service',
      beforeColor: 'from-green-700/30 via-stone-400 to-stone-500',
      afterColor: 'from-stone-200 via-gray-100 to-stone-100',
      description: 'Slippery buildup removed for safety',
    },
  ],

  benefits: [
    {
      icon: 'Users',
      title: 'Experienced Team',
      description:
        'Our skilled technicians bring years of hands-on expertise to every project. We use the right approach, tools, and techniques for every job.',
      highlights: ['Trained professionals', 'Proven methods', 'Ongoing education'],
      iconColor: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: 'ShieldCheck',
      title: 'Reliable Service',
      description:
        'We show up on time, every time. You get transparent pricing, clear communication, and work done right the first time — no surprises.',
      highlights: ['On-time guarantee', 'Transparent quotes', 'Consistent quality'],
      iconColor: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
    },
    {
      icon: 'ThumbsUp',
      title: 'Customer Satisfaction',
      description:
        'Our ratings speak for themselves. We build lasting relationships through exceptional service and results that exceed expectations.',
      highlights: ['Top-rated service', '100% satisfaction goal', 'Follow-up support'],
      iconColor: 'text-amber-600',
      bgColor: 'bg-amber-50',
    },
    {
      icon: 'BadgeDollarSign',
      title: 'Fair Pricing',
      description:
        'Quality service does not have to break the bank. We offer competitive local pricing with free estimates and no hidden fees — ever.',
      highlights: ['Free estimates', 'No hidden fees', 'Competitive rates'],
      iconColor: 'text-violet-600',
      bgColor: 'bg-violet-50',
    },
  ],

  businessHours: {
    weekdays: { label: 'Mon – Fri', hours: '7:00 AM – 7:00 PM' },
    saturday: { label: 'Saturday', hours: '8:00 AM – 5:00 PM' },
    sunday: { label: 'Sunday', hours: 'By Appointment' },
  },

  footerDescription:
    'Your trusted local service provider. We deliver professional results for residential and commercial properties with quality you can count on.',
};

/** Convert display phone to tel: href (strips non-digits, assumes US +1) */
export function getPhoneHref(phone) {
  const digits = phone.replace(/\D/g, '');
  if (!digits || digits.length < 10) return '#contact';
  return digits.length === 10 ? `tel:+1${digits}` : `tel:+${digits}`;
}

/** Format rating for display */
export function formatRating(rating) {
  return Number(rating).toFixed(1);
}
