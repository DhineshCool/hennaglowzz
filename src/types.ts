export type PageId = 'home' | 'lookbook' | 'cones' | 'book';

export type DesignCategory = 'All' | 'Bridal' | 'Arabic' | 'Minimalist' | 'Festive';

export interface HennaDesign {
  id: string;
  code: string;
  title: string;
  category: Exclude<DesignCategory, 'All'>;
  duration: string;
  image: string;
  alt: string;
  note: string;
}

export interface PackageTier {
  id: string;
  badge: string;
  name: string;
  subtitle: string;
  highlights: string[];
}

export interface AftercareStep {
  badge: string;
  icon: string;
  title: string;
  body: string;
  tip: string;
}

export interface TestimonialItem {
  name: string;
  occasion: string;
  source: 'Instagram' | 'WhatsApp';
  date?: string;
  quote: string;
  translation?: string;
  featured?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export type ConePreference = 'Natural Cones' | 'Synthetic Cones' | 'Open to Either';

export interface QuoteSelection {
  packageId: string;
  packageName: string;
  conePreference: ConePreference;
  includeFeet: boolean;
  guestHands: number;
  outstationTravel: boolean;
}
