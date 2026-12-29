export const SITE_CONFIG = {
  brandName: 'HennaGlowzz',
  artistName: 'Angelin',
  tagline: 'Bridal & Festive Mehndi Artistry',
  /**
   * Loaded from environment variables (.env locally, Vercel Project Settings in prod)
   * so personal phone/email values are never committed to Git.
   */
  whatsappNumber: (import.meta.env.VITE_WHATSAPP_NUMBER ?? '').replace(/\D/g, ''),
  email: (import.meta.env.VITE_CONTACT_EMAIL ?? '').trim(),
  instagramHandle: '@hennaglowzz',
  instagramUrl: 'https://instagram.com/hennaglowzz',
  locationHint: 'Chennai / Tamil Nadu & Destination Bookings',
  bookingYear: '2027',
  storageKey: 'hennaglowzz_saved_moodboard_v2',
  heroImage: '/images/henna-09.jpg',
  heroInsetImage: '/images/henna-15.webp',
  logoCircle: '/images/logo-circle.png',
  logoSquare: '/images/logo-square.png',
  organicConesFan: '/images/organic-cones-fan.jpg',
  organicConesPack: '/images/organic-cones-pack.jpg',
} as const;
