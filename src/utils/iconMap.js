import {
  Home,
  Building2,
  Warehouse,
  CarFront,
  Footprints,
  Sun,
  TreePine,
  Sparkles,
  Droplets,
  Wrench,
  ShieldCheck,
  Users,
  ThumbsUp,
  BadgeDollarSign,
  Hammer,
  Leaf,
} from 'lucide-react';

const iconMap = {
  Home,
  Building2,
  Warehouse,
  CarFront,
  Footprints,
  Sun,
  TreePine,
  Sparkles,
  Droplets,
  Wrench,
  ShieldCheck,
  Users,
  ThumbsUp,
  BadgeDollarSign,
  Hammer,
  Leaf,
};

export function getIcon(name, fallback = Wrench) {
  return iconMap[name] ?? fallback;
}

export default iconMap;
