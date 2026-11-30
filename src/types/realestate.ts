export interface Property {
  id: string;
  slug: string;
  title: string;
  status: 'For Sale' | 'For Rent';
  type: 'House' | 'Villa' | 'Townhouse' | 'Farmhouse';
  neighborhood: string;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  gallery: string[];
  description: string;
  featured?: boolean;
}

export interface NeighborhoodPin {
  id: string;
  code: string; // e.g. "01 / 05"
  name: string;
  region: string;
  homesCount: number;
  villasCount: number;
  summary: string;
  image: string;
  xPercent: number; // 0 to 100 for absolute positioning on vector map
  yPercent: number;
}

export interface ServiceSlide {
  id: string;
  stepNumber: string; // "01 / 04"
  badge: string;
  title: string;
  description: string;
  image: string;
  checklist: string[];
  metrics: { value: string; label: string }[];
  ctaText: string;
  ctaLink: string;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  territory: string;
  phone: string;
  email: string;
  image: string;
}

export interface Testimonial {
  id: string;
  rating: number;
  quote: string;
  author: string;
  role: string;
  location: string;
  avatar: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
