import type {
  AftercareStep,
  FaqItem,
  HennaDesign,
  PackageTier,
  TestimonialItem,
} from '../types';

export const DESIGN_CATEGORIES = ['All', 'Bridal', 'Arabic', 'Minimalist', 'Festive'] as const;

export const DESIGNS: HennaDesign[] = [
  {
    id: 'HG-BR01',
    code: '#HG-BR01',
    title: 'Royal Lotus & Elephant Cuff',
    category: 'Bridal',
    duration: '4–5 hrs',
    image: '/images/henna-01.jpg',
    alt: 'Detailed bridal forearm henna featuring lotus petals, jaali mesh, and elephant motifs',
    note: 'Precision lotus borders paired with traditional elephant procession bands.',
  },
  {
    id: 'HG-BR02',
    code: '#HG-BR02',
    title: 'Temple Domes & Peacock Story',
    category: 'Bridal',
    duration: '5–6 hrs',
    image: '/images/henna-08.jpg',
    alt: 'Full elbow bridal mehndi with temple domes, ceremonial elephants, and twin peacocks',
    note: 'Architectural domes, sacred vessels, and twin peacock palms.',
  },
  {
    id: 'HG-BR03',
    code: '#HG-BR03',
    title: 'Kalyan Bells & Arch Bridal',
    category: 'Bridal',
    duration: '5 hrs',
    image: '/images/henna-14.webp',
    alt: 'Full arm custom bridal mehndi with names, wedding date, jhumka bells, and draped bow motif',
    note: 'Custom couple names & date woven inside temple arches and jhumka rows.',
  },
  {
    id: 'HG-BR04',
    code: '#HG-BR04',
    title: 'Peacock Feather Bridal Motif',
    category: 'Bridal',
    duration: '4 hrs',
    image: '/images/henna-16.webp',
    alt: 'Intricate peacock henna artwork photographed beside real peacock feathers',
    note: 'Layered lotus and peacock medallions with crisp shading.',
  },
  {
    id: 'HG-BR05',
    code: '#HG-BR05',
    title: 'Custom Tamil Script Bridal',
    category: 'Bridal',
    duration: '4.5 hrs',
    image: '/images/henna-05.jpg',
    alt: 'Bespoke bridal mehndi featuring Tamil script inside a floral medallion and dove motif',
    note: 'Personalized Tamil calligraphy, holding-hands emblem, and peace dove.',
  },
  {
    id: 'HG-BR06',
    code: '#HG-BR06',
    title: 'Storybook Couple & Jhumka',
    category: 'Bridal',
    duration: '5 hrs',
    image: '/images/henna-03.jpg',
    alt: 'Double-hand bridal mehndi with cute couple characters, initials, jhumka bells, and elephants',
    note: 'Playful personalized storytelling balanced with classic bridal jaali.',
  },
  {
    id: 'HG-AR01',
    code: '#HG-AR01',
    title: 'Intricate Rose & Jaali Palm',
    category: 'Arabic',
    duration: '1.5–2 hrs',
    image: '/images/henna-10.webp',
    alt: 'Dense rose and floral swirl palm henna with delicate dotted mesh',
    note: 'Rich botanical shading with bold negative space for dramatic depth.',
  },
  {
    id: 'HG-AR02',
    code: '#HG-AR02',
    title: 'Flowing Floral Back-Hand',
    category: 'Arabic',
    duration: '1.5 hrs',
    image: '/images/henna-07.jpg',
    alt: 'Symmetrical blooming rose back-hand henna stain in deep brown-maroon',
    note: 'Romantic layered roses cascading into refined finger tips.',
  },
  {
    id: 'HG-MN01',
    code: '#HG-MN01',
    title: 'Tropical Vine & Geometric',
    category: 'Minimalist',
    duration: '45 mins',
    image: '/images/henna-15.webp',
    alt: 'Fresh minimalist diagonal floral and diamond henna photographed against lush green banana leaves',
    note: 'Airy diagonal vine designed for effortless modern elegance.',
  },
  {
    id: 'HG-MN02',
    code: '#HG-MN02',
    title: 'Delicate Leaf Stain Back-Hand',
    category: 'Minimalist',
    duration: '45 mins',
    image: '/images/henna-17.webp',
    alt: 'Mature deep mahogany geometric leaf stain on back of hand against tropical foliage',
    note: 'Fine leaf-lattice back-hand showcasing peak henna stain maturity.',
  },
  {
    id: 'HG-FS01',
    code: '#HG-FS01',
    title: 'Golden Anklet Side-Foot Vine',
    category: 'Festive',
    duration: '1 hr',
    image: '/images/henna-13.webp',
    alt: 'Graceful swirling floral henna trailing along both feet beside gold anklets',
    note: 'Slender sweeping arches that pair beautifully with traditional payal.',
  },
  {
    id: 'HG-FS02',
    code: '#HG-FS02',
    title: 'Baby Shower & Family Tribute',
    category: 'Festive',
    duration: '3–4 hrs',
    image: '/images/henna-12.jpg',
    alt: 'Collage of bespoke maternity and family tribute mehndi designs with Mom, Dad, and Baby motifs',
    note: 'Heartfelt custom lettering for valaikappu, baby showers & anniversaries.',
  },
];

export const STAIN_STAGE_PHOTOS = [
  {
    hour: 0,
    label: '0h Fresh Paste',
    image: '/images/henna-02.jpg',
    alt: 'Freshly piped olive-green henna paste resting on arm',
  },
  {
    hour: 24,
    label: '24h Oxidizing',
    image: '/images/henna-17.webp',
    alt: 'Maturing warm terracotta-orange henna stain on hand',
  },
  {
    hour: 48,
    label: '48h Peak Maroon',
    image: '/images/henna-09.jpg',
    alt: 'Peak dark mahogany bridal henna stain paired with red saree and gold bangles',
  },
];

export const PACKAGE_TIERS: PackageTier[] = [
  {
    id: 'intimate-bridal',
    badge: 'Most Popular',
    name: 'Intimate Bridal',
    subtitle: 'Mid-forearm intricate bridal artistry for both hands.',
    highlights: [
      'Custom motif consultation with Angelin',
      'Choice of natural or synthetic henna cones',
      'Complimentary lemon-sugar seal & care card',
    ],
  },
  {
    id: 'royal-full-bridal',
    badge: 'Signature',
    name: 'Royal Full Bridal',
    subtitle: 'Elbow-length storytelling, script lettering, domes & peacocks.',
    highlights: [
      'Personalized names, dates & couple motifs',
      'Dense jaali, lotus borders & shaded roses',
      'Priority slot & full aftercare kit',
    ],
  },
  {
    id: 'sangeet-guest',
    badge: 'Party & Festive',
    name: 'Sangeet / Guest',
    subtitle: 'Quick, crisp Arabic, floral & minimalist strips for family guests.',
    highlights: [
      'Ideal for sangeet, engagement & baby showers',
      'Seamless guest flow with rich dark-staining cones',
      'Flexible group & hourly booking options',
    ],
  },
  {
    id: 'custom-design',
    badge: 'Bespoke',
    name: 'Custom Design',
    subtitle: 'Your own reference photo, theme, script, or story crafted from scratch.',
    highlights: [
      'Names, dates, portraits & Tamil/custom calligraphy',
      'Match your outfit, jewelry, or wedding theme',
      'Share reference photos directly with Angelin on WhatsApp',
    ],
  },
];

export const AFTERCARE_STEPS: AftercareStep[] = [
  {
    badge: '0–6 Hours',
    icon: '🌿',
    title: 'Paste Drying & Body Warmth',
    body: 'Allow your henna paste to dry naturally on the skin (about 30–40 minutes). For natural cones, keep your hands warm and away from direct AC or harsh fan drafts so the stain deepens richly.',
    tip: 'Sip warm herbal tea and stay cozy to boost circulation and stain depth.',
  },
  {
    badge: '6–8 Hours',
    icon: '🍋',
    title: 'Lemon-Sugar Seal & Dry Scraping',
    body: 'Dab gently with our lemon-sugar syrup to keep the paste tacky and locked to your skin. After 6–8 hours (or overnight), scrape off dried flakes using a blunt edge or warm coconut oil—never wash off with water.',
    tip: 'Wrapping hands gently in breathable paper tape helps retain warmth overnight.',
  },
  {
    badge: '24 Hours',
    icon: '💧',
    title: 'Avoid Water & Apply Aftercare Balm',
    body: 'Water slows down natural oxidation during the first day. Keep soap and scrubbing away for 24 hours, and coat your design with natural clove-shea balm or coconut oil before showering.',
    tip: 'If using natural cones, a bright orange tone right after removal is completely normal.',
  },
  {
    badge: '48 Hours',
    icon: '✨',
    title: 'Peak Deep Mahogany Stain',
    body: 'By 48 hours, your HennaGlowzz stain deepens into its richest espresso-maroon hue, lasting 10–14 days with gentle moisturization. Plan bridal mehndi 2 days before your ceremony.',
    tip: 'Avoid chlorinated pools and harsh exfoliants to keep your stain photo-ready longer.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Kavi',
    occasion: 'Custom Dudu Bubu Design',
    source: 'Instagram',
    date: '5 Dec',
    featured: true,
    quote:
      'I came across your mehendi designs on Instagram and decided to book you—so happy that I did! At the last minute, I requested a Dudu Bubu design, and without any hesitation you happily agreed and created it exactly the way I wanted. Seeing my imagination come to life made me so happy. Your patience, creativity, and dedication truly deserve appreciation.',
  },
  {
    name: 'Bhargavi Dhanasekar',
    occasion: 'Detailed Bridal Work',
    source: 'Instagram',
    date: '22 Sep',
    featured: true,
    quote:
      'A budding mehendi artist with truly extraordinary work! Your creativity, precision, and beautiful detailing are absolutely amazing. Keep shining and creating magic—do check her page @hennaglowzz.',
  },
  {
    name: 'Pavi',
    occasion: 'Bridal Mehndi',
    source: 'Instagram',
    date: '13 Dec',
    quote:
      'Thank you so much! I really loved your work. The mehendi design was so beautiful, and you made my special day even more memorable. Highly satisfied with your service!',
  },
  {
    name: 'Kaviya',
    occasion: 'Bridal Stain & Fine Work',
    source: 'WhatsApp',
    quote:
      'Mehandi nalla irrundhudu maa. Stain nalla achu, after wash even two days ku nalla stained aah irrundhudu. I liked the designs—it was very minute and great work.',
    translation:
      'The mehndi turned out great! The stain darkened well and stayed rich even two days after washing.',
  },
  {
    name: 'Verified Bridal Client',
    occasion: 'Bridal Mehndi',
    source: 'Instagram',
    date: '5 Dec',
    quote:
      "I'm extremely happy with the mehandi work. They did an amazing job exactly as I had expected. The designs were beautiful, neat, and perfectly done. Truly satisfied and highly recommended!",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What types of henna cones do you use?',
    answer:
      'We offer both natural henna cones and synthetic/instant cone options. Choose natural cones for classic bridal wear that deepens over 48 hours, or synthetic cones when you need faster, same-day color for events and guest bookings. Let us know your preference—or any skin sensitivities—when inquiring.',
  },
  {
    question: 'Why don’t you list fixed prices on the website?',
    answer:
      'Every bridal story, sleeve length, script detail, and guest count is unique. Share your selected tier, saved design codes, and event date on WhatsApp so Angelin can send you a tailored quote with the best available pricing.',
  },
  {
    question: 'When should I schedule my bridal mehndi before the wedding?',
    answer:
      'For natural henna cones, we recommend booking 2 full days before your main ceremony so the stain has 48 hours to reach peak deep mahogany. For synthetic/instant cones, you can schedule much closer to your event—ask Angelin during inquiry!',
  },
  {
    question: 'Do you accept custom designs or reference photos?',
    answer:
      'Yes! We happily recreate or blend your own reference photos, couple initials, wedding dates, portraits, Tamil/custom calligraphy, baby shower themes, and outfit-inspired motifs. Send your reference pictures to Angelin on WhatsApp for a tailored quote.',
  },
  {
    question: 'Do you travel to wedding venues or outstation locations?',
    answer:
      'Yes! Select the “Outstation Venue Travel” option in the package builder and include your city/venue in your WhatsApp inquiry for travel coordination.',
  },
];
