export interface Service {
  slug: string;
  title: string;
  shortDesc: string;
  heroHeadline: string;
  heroSub: string;
  body: string;
  features: string[];
  faqs: { q: string; a: string }[];
  icon: string;
  image: string;
}

export interface Review {
  id: string;
  author: string;
  role: string;
  location: string;
  rating: number;
  date: string;
  text: string;
  featured: boolean;
  service: string;
  initials: string;
}

export interface Project {
  slug: string;
  title: string;
  location: string;
  service: string;
  duration: string;
  budgetRange: string;
  summary: string;
  before: string;
  after: string;
  images: string[];
  featured: boolean;
}

export interface ServiceArea {
  slug: string;
  city: string;
  county: string;
  lat: number;
  lng: number;
  projectCount: number;
  heroLine: string;
}
