export interface CoachingOffering {
  id: string;
  title: string;
  tagline?: string;
  duration: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
}

export const WORK_WITH_ME_HERO = {
  heading: 'Work With Dr. Patrick Scott 1-on-1',
  subtitle:
    'Unlock Your Full Potential By Working With Dr. Patrick Scott One-on-One. Receive Personal Guidance, Tailored Support, Energy Healing, And Psychic Readings To Manifest Your Authentic Dream Life.',
  image: '/assets/images/work-hero.jpg',
  imageAlt: 'Dr. Patrick Scott working one-on-one with a coaching client',
  ctaLabel: 'Inquire Now',
  ctaHref: '/contact',
} as const;

export const COACHING_OFFERINGS: CoachingOffering[] = [
  {
    id: 'individual-transformation',
    title: 'Individual Transformation Packages',
    tagline: 'Clarity, Energy Healing & Breakthrough',
    duration: 'Tailored Private Sessions',
    description:
      "Get clarity and breakthrough into the heart of your life's next phase. Combining Huna Hawaiian energy work, psychic readings, and Dr. Patrick Scott's coaching, you'll eliminate the blocks preventing you from moving forward on your journey and manifesting. Bring your most pressing issues or challenges, and journey towards solutions and peace.",
    highlights: [
      'Huna Hawaiian energy work & deep block clearing',
      'Direct psychic readings & intuitive guidance',
      'Personalized coaching for your most pressing challenges',
      'Clear actionable movement toward peace and manifestation',
    ],
    image: '/assets/images/work-transformation.jpg',
    imageAlt: 'Individual Transformation Packages with Dr. Patrick Scott',
    ctaLabel: 'Inquire Now',
    ctaHref: '/contact',
  },
  {
    id: 'breakthrough-sessions',
    title: 'Breakthrough Sessions',
    tagline: 'A Deep Dive into Your Essence',
    duration: '1.5 Days Intensive (One-on-One)',
    description:
      'Especially tailored for those standing at pivotal moments—be it career shifts, health challenges, or relationship transitions—our Breakthrough Sessions span a day and a half of profound, one-on-one introspection and transformation. Dr. Patrick Scott delves deep into your personal history, shining a light on root causes, hidden traumas, and the unseen weights you carry. Pack years of transformation into just a day and a half.',
    highlights: [
      'Full 1.5 days of dedicated one-on-one immersion',
      'Uncovers root causes, hidden traumas, and unconscious blocks',
      'Designed for pivotal career, health, or relationship transitions',
      'Packs years of traditional therapeutic work into 36 transformative hours',
    ],
    image: '/assets/images/work-breakthrough.jpg',
    imageAlt: '1.5-Day Breakthrough Sessions with Dr. Patrick Scott',
    ctaLabel: 'Inquire Now',
    ctaHref: '/contact',
  },
  {
    id: 'executive-coaching',
    title: 'Executive Coaching with Dr. Patrick Scott',
    tagline: 'Crafting Legacies, Elevating Life',
    duration: 'Ongoing Partnership + Breakthrough Foundation',
    description:
      'With 30+ years of expertise, Dr. Patrick Scott has transformed the lives of billionaires, Fortune 50 leaders, spirited entrepreneurs, and soulful seekers alike. Opt for a holistic approach that combines the depth of a Breakthrough Session, the consistency of weekly interactions, and the unique offering of a Personal Evolution Plan, curated just for you.',
    highlights: [
      'Begins with the depth of a full Breakthrough Session',
      'Consistent weekly one-on-one executive & spiritual sessions',
      'Bespoke Personal Evolution Plan curated specifically for your goals',
      'Trusted by Fortune 50/100 executives, founders, and visionaries',
    ],
    image: '/assets/images/work-executive.jpg',
    imageAlt: 'Executive Coaching with Dr. Patrick Scott',
    ctaLabel: 'Inquire Now',
    ctaHref: '/contact',
  },
];
