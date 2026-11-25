export interface NavChild {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

export interface BrandValue {
  title: string;
  description: string;
}

export interface SupportPathway {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  ctaLabel: string;
  href: string;
  image: string;
  imageAlt: string;
}

export interface FormerClient {
  name: string;
  logo: string;
  alt: string;
}

export interface SocialLink {
  platform: 'Facebook' | 'Instagram' | 'YouTube';
  href: string;
  handle: string;
}

export const SITE_INFO = {
  name: 'Dr. Patrick Scott',
  organization: 'Integral Life Systems',
  credentials: 'PhD, LCSW, Kumu of Huna',
  tagline: 'Awaken the Brilliance Already Within You',
  domain: 'https://drpatrickscott.com',
  email: 'info@drpatrickscott.com',
  phone: '702-792-7080',
  phoneHref: 'tel:+17027927080',
  address: {
    street: '2881 S. Valley View Blvd',
    cityStateZip: 'Las Vegas, NV 89102',
    full: '2881 S. Valley View Blvd, Las Vegas, NV 89102',
  },
  copyright: '© 2026 Dr. Patrick Scott · Integral Life Systems. All rights reserved.',
  brandAssets: {
    logoCircle: '/assets/brand/ILS-FINAL-LOGO-CIRCLE.png',
    logoMarkSvg: '/assets/brand/Group-1.svg',
    orbitalMotifLight: '/assets/brand/Untitled-design-4.png',
    orbitalMotifAccent: '/assets/brand/Untitled-design-6.png',
  },
  contactImage: '/assets/images/contact-patrick.jpg',
  orchidLeiImage: '/assets/images/orchid-lei.jpg',
  storeUrl: 'https://store.drpatrickscott.com/',
  waitlistUrl: 'https://classes.drpatrickscott.com/',
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: 'Facebook',
    href: 'https://www.facebook.com/patrickrossscott/',
    handle: '@patrickrossscott',
  },
  {
    platform: 'Instagram',
    href: 'https://www.instagram.com/dr.patrickscott?igsh=MWNhbXB0YXpyaGFuZw==',
    handle: '@dr.patrickscott',
  },
  {
    platform: 'YouTube',
    href: 'https://www.youtube.com/@PatrickScottPhDLCSW',
    handle: '@PatrickScottPhDLCSW',
  },
];

export const NAVIGATION: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  {
    label: 'Learn With Me',
    href: '/online-programs',
    children: [
      {
        label: 'All Online Programs',
        href: '/online-programs',
        description: 'Explore all guided programs, workshops, and master classes.',
      },
      {
        label: 'Chakra Clearing Meditation',
        href: '/chakra-clearing-meditation',
        description: '19-minute Mana-infused Huna healing meditation & guide ($27).',
      },
      {
        label: "Ho'o Ku'u",
        href: '/hoo-kuu',
        description: 'Monthly live confidential release sessions for deep clearing.',
      },
      {
        label: 'Huna (Levels 1–3)',
        href: '/huna',
        description: '28th-generation ancient Hawaiian shamanistic healing arts.',
      },
      {
        label: 'STFU! & Realm Travels',
        href: '/stfu',
        description: 'Quiet the noise, awaken intuition, and connect with Higher Self.',
      },
      {
        label: 'Integral Life Master Class',
        href: '/integral-life-master-class',
        description: 'Ongoing monthly advanced practitioner master classes.',
      },
    ],
  },
  { label: 'Live Events', href: '/live-events' },
  {
    label: 'Media',
    href: '/media',
    children: [
      {
        label: 'Media & Photo Archive',
        href: '/media',
        description: 'Workshop galleries, event albums, and video highlights.',
      },
      {
        label: 'Testimonials',
        href: '/testimonials',
        description: 'Client stories and 9 video testimonials from students.',
      },
    ],
  },
  {
    label: 'Work With Me',
    href: '/work-with-me',
    children: [
      {
        label: '1-on-1 Coaching & Breakthroughs',
        href: '/work-with-me',
        description: 'Individual packages, 1.5-day Breakthroughs, and Executive Coaching.',
      },
      {
        label: 'Inquire & Connect',
        href: '/contact',
        description: 'Reach out directly to Dr. Patrick Scott and team.',
      },
    ],
  },
];

export const HERO_CONTENT = {
  headline: 'Awaken the Brilliance Already Within You',
  subheadline:
    'Dr. Patrick Scott is empowering individuals to enlighten. By combining Ancient Hawaiian Spiritual Teachings, Eastern philosophy, and Executive Coaching, we can get over our biggest blocks and manifest our authentic dream lives.',
  videoSrc: '/assets/video/hero-hawaii.mp4',
  posterSrc: '/assets/images/home-cosmos-bg.jpg',
  primaryCta: { label: 'Explore Programs', href: '/online-programs' },
  secondaryCta: { label: 'Work With Dr. Patrick', href: '/work-with-me' },
} as const;

export const MISSION_AND_VISION = {
  missionTitle: 'My Mission',
  missionStatement:
    'Dr. Patrick Scott is devoted to raising the vibration of the planet through empowering individuals to enlighten.',
  visionTitle: 'My Vision',
  visionStatement:
    'We empower the world to be fully responsible for creating enlightened lives – spiritually, mentally, emotionally and physically – spreading the tools, teachings and frameworks to be widespread in common culture.',
  visionHighlight:
    'Weaving Western psychology seamlessly with energetic, Hawaiian, and holistic modalities so real transformation becomes accessible in everyday life.',
  workshopPhoto: '/assets/images/huna-l2-vegas-607.jpg',
  workshopPhotoAlt: 'Dr. Patrick Scott leading an immersive Huna workshop in Las Vegas',
  communityPhoto: '/assets/images/huna-l3-sd-group.jpg',
  communityPhotoAlt: 'Huna Level 3 San Diego gathering with Kumu Patrick Scott',
} as const;

export const VALUES: BrandValue[] = [
  {
    title: 'Integrity',
    description: 'Being whole, solid and intact, like the hull of a ship.',
  },
  {
    title: 'Excellence',
    description: 'Being the BEST version of ourselves we can be.',
  },
  {
    title: 'Service',
    description: 'Being of contribution to the greater good.',
  },
  {
    title: 'Love',
    description: 'Being Congruent and Aloha.',
  },
];

export const SUPPORT_PATHWAYS: SupportPathway[] = [
  {
    id: 'online-programs',
    title: 'Online Programs',
    description:
      'Experience transformational teachings from anywhere, anytime, at your own pace. Connect with your Inner Self and Manifest Your Dreams through Guided Online programs.',
    ctaLabel: "Let's Connect",
    href: '/online-programs',
    image: '/assets/images/home-online-pathway.jpg',
    imageAlt: 'Online transformational teachings and guided programs',
  },
  {
    id: 'live-events',
    title: 'Live Events',
    subtitle: 'Immerse yourself in empowering gatherings.',
    description:
      "Join Dr. Patrick Scott's Live Events for Energy-Based Transformational Experiences. Connect with Like-Minded Souls, Deepen Your Spirituality, And Awaken Your True Potential.",
    ctaLabel: 'Learn More',
    href: '/live-events',
    image: '/assets/images/home-live-events-pathway.jpg',
    imageAlt: 'Live energy-based transformational workshop led by Dr. Patrick Scott',
  },
  {
    id: 'work-with-me',
    title: 'Work With Me One-On-One',
    description:
      'Unlock your full potential by working with Dr. Patrick Scott One-on-One. Receive personal guidance, tailored support, Energy Healing, And Psychic Readings to manifest your authentic dream life.',
    ctaLabel: 'Learn More',
    href: '/work-with-me',
    image: '/assets/images/home-one-on-one-pathway.jpg',
    imageAlt: 'One-on-one executive coaching and healing with Dr. Patrick Scott',
  },
];

export const FORMER_CLIENTS_SECTION = {
  title: 'Former Clients',
  description:
    'From Billionaires And Fortune 50 Executives To Entrepreneurs, Individual Practitioners, And Spiritual Seekers, Dr. Patrick Scott Brings Over 35 Years Of Experience To Help You Transform In Record Time.',
  clients: [
    {
      name: 'Reebok',
      logo: '/assets/brand/R-1-1-Traced.svg',
      alt: 'Reebok logo',
    },
    {
      name: 'HBO',
      logo: '/assets/brand/Group.svg',
      alt: 'HBO logo',
    },
    {
      name: 'Time Warner',
      logo: '/assets/brand/purepng-1-Traced.svg',
      alt: 'Time Warner logo',
    },
    {
      name: 'Procter & Gamble',
      logo: '/assets/brand/PG_logo-1-Traced.svg',
      alt: 'Procter & Gamble logo',
    },
  ] as FormerClient[],
};

export const NEWSLETTER_CONTENT = {
  heading: 'Join Our Community Newsletter!',
  description:
    "Our newsletter is a gateway to inspirations, guidance and empowerment, delivered straight to your inbox. Stay connected, receive your free Ho'oponopono download — one of the most powerful techniques for forgiveness and inner peace — and join a community that is dedicated to your spiritual growth and transformation.",
  ctaLabel: 'Sign Up Now',
  image: '/assets/images/newsletter-community.jpg',
  imageAlt: 'Dr. Patrick Scott with community members at a transformational retreat',
  elite360FormUrl: 'https://link.elite360.io/widget/form/IGUKAhX3Cba2fgiKoYCR',
} as const;

export const MOUSE_TRAIL_PHOTOS: string[] = [
  '/assets/images/huna-l2-vegas-607.jpg',
  '/assets/images/mosaic-01-huna-233.jpg',
  '/assets/images/mosaic-04-april-0008.jpg',
  '/assets/images/mosaic-08-stfu-147.jpg',
  '/assets/images/huna-l1-group.jpg',
  '/assets/images/mosaic-14-april-0021.jpg',
  '/assets/images/huna-kona-055.jpg',
  '/assets/images/live-events-featured.jpg',
  '/assets/images/mosaic-18-jan-0035.jpg',
];
