export interface ProgramCard {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  priceSummary: string;
  format: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  ctaLabel: string;
  storeUrl?: string;
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  billingNote: string;
  badge?: string;
  description?: string;
  checkoutUrl: string;
  ctaLabel: string;
}

export interface ChakraCenter {
  number: number;
  name: string;
  sanskrit: string;
  theme: string;
  location: string;
  represents: string;
  imbalancedAttributes: string;
  colorHex: string;
  image: string;
}

export interface HunaLevel {
  level: number;
  title: string;
  schedule: string;
  pricing?: { label: string; price: string }[];
  prerequisites: string;
  description: string[];
  notes?: string[];
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaUrl: string;
}

export const ONLINE_PROGRAMS_HERO = {
  heading: 'Learn With Me',
  subtitle:
    'Experience Transformational Teachings From Anywhere, Anytime, At Your Own Pace. Connect with Your Inner Self and Manifest Your Dreams Through Guided Online Programs.',
  youtubeId: 'rwnkCzzauIo',
  ctaLabel: 'Inquire Now',
  ctaHref: '/contact',
} as const;

export const PROGRAMS_OVERVIEW: ProgramCard[] = [
  {
    id: 'chakra-clearing-meditation',
    slug: 'chakra-clearing-meditation',
    title: 'Chakra Clearing Meditation',
    tagline: 'A full healing session in just 19 minutes a day.',
    priceSummary: '$27 One-Time',
    format: 'Digital Audio & Fast Start PDF',
    description:
      "This Chakra Clearing is a special kind of meditation that's designed to heal manifestation blocks in your energy centers throughout the body — and attract the love, abundance, and health you want in just 19 minutes a day. Because the real secret to manifestation has nothing to do with staying positive, endless affirmations, exhausting visualizations or vision boards — it's about removing manifestation blocks in your energy that repel what you want to manifest. The Hawaiian Huna energy work, hypnosis, and visualization in the meditation guarantee you'll clear your blocks.",
    image: '/assets/images/chakra-product-mockup.png',
    imageAlt: 'Chakra Clearing Meditation digital program by Dr. Patrick Scott',
    href: '/chakra-clearing-meditation',
    ctaLabel: 'Explore Chakra Clearing',
    storeUrl: 'https://store.drpatrickscott.com/product-details/product/6941c5a0030ea6ad0e1d5b9d',
  },
  {
    id: 'hoo-kuu',
    slug: 'hoo-kuu',
    title: "Live Ho'o Ku'u",
    tagline: 'Ancient Hawaiian deep energetic release — completely private on Zoom.',
    priceSummary: 'From $97/mo or $121 drop-in',
    format: 'Monthly Live Zoom Webinar + Recordings',
    description:
      "Ho'o Ku'u clears your biggest core wounds, negative emotions, past traumas, and any kind of energetic blocks in the mind, body and spirit holding you back. As an executive coach for over 30 years, Ho'o Ku'u is what I use with my $60,000 per year clients, and is the most powerful technique I've ever found. In this program, we get on live Zoom webinars to use the technique and clear out your biggest blocks. It's totally private — no one on the call can see one another.",
    image: '/assets/images/hookuu-hero.jpg',
    imageAlt: "Live Ho'o Ku'u guided release session",
    href: '/hoo-kuu',
    ctaLabel: "Explore Ho'o Ku'u",
    storeUrl: 'https://store.drpatrickscott.com/product-details/product/6941c5bb620b5c5e606ca002',
  },
  {
    id: 'huna',
    slug: 'huna',
    title: 'Huna (Levels 1, 2 & 3)',
    tagline: '28th-generation Ancient Hawaiian System of Transformation & Elevation.',
    priceSummary: 'From $1,995 virtual / $2,995 in-person',
    format: 'In-Person & Virtual Immersions',
    description:
      "Huna is a modern or Western label given to an ancient system of transformation and elevation originally called Ho'omana — Ho'o meaning to make, while Mana refers to life's energy (Ki, Chi, Shakti). Huna is about empowerment, increasing your spirituality, energy and healing power, and radically benefiting your life through your own Higher Power.",
    image: '/assets/images/huna-l1-group.jpg',
    imageAlt: 'Huna Level 1 group immersion with Kumu Patrick Scott',
    href: '/huna',
    ctaLabel: 'Explore Huna Levels 1–3',
  },
  {
    id: 'stfu',
    slug: 'stfu',
    title: 'STFU! & Realm Travels',
    tagline: 'How to manifest brilliant abundance by getting out of your own way.',
    priceSummary: '3-Day Weekend ($150 Bundle Savings)',
    format: 'In-Person (Portland) & Live via Zoom',
    description:
      'Create wealth, abundance and the life of your dreams by surrendering to the power of your own intuitive abilities. Strengthen your connection to spirit and be guided to living your unique purpose! Includes Friday evening Realm Travels, the 2-day STFU! Workshop, and eligibility for the 6-month STFU! Executive Coaching cohort.',
    image: '/assets/images/stfu-workshop-0272.jpg',
    imageAlt: 'STFU! and Realm Travels live workshop',
    href: '/stfu',
    ctaLabel: 'Explore STFU! & Realm Travels',
    storeUrl: 'https://store.drpatrickscott.com/product-details/product/6af3bcad1a94c38cb9960979',
  },
  {
    id: 'integral-life-master-class',
    slug: 'integral-life-master-class',
    title: 'Integral Life Master Class',
    tagline: 'Ongoing monthly advanced practitioner master classes via Zoom.',
    priceSummary: '$200/month or $900 for 6 months',
    format: 'Monthly 2-Hour Live Zoom + Recordings',
    description:
      "Born out of a recent Huna Level 4 (Advanced Practitioner) Training, this ongoing monthly series dives into clearing spaces, advanced de-possession, soul retrieval, past life regression, connecting to soul's purpose, communicating with guides, Awaiku, Higher Council, opening and closing your psychic aperture at will, and interpreting dreams.",
    image: '/assets/images/program-masterclass-card.jpg',
    imageAlt: 'Integral Life Master Class advanced training',
    href: '/integral-life-master-class',
    ctaLabel: 'Explore Master Class',
    storeUrl: 'https://store.drpatrickscott.com/product-details/product/694c047858f370363c449783',
  },
  {
    id: 'psychic-development-recording',
    slug: 'psychic-development',
    title: 'Psychic Development Workshop Recording',
    tagline: 'Discover the 4 Steps to Psychic Development — a potent energy transmission.',
    priceSummary: 'Contact for Access',
    format: 'On-Demand Transmission Recording',
    description:
      'This is no ordinary recording — this is a potent energy transmission and activation. By combining meditations and visualizations with the energy of Huna, our 28th-generation Hawaiian Shamanism and Healing Arts Lineage, this recording will clear negative emotions, limiting beliefs, strengthen your connection with your higher self, and quantum leap your intuitive abilities. Meets the prerequisite requirement for STFU! Coaching.',
    image: '/assets/images/program-psychic-dev.png',
    imageAlt: 'Psychic Development Workshop Recording',
    href: '/stfu',
    ctaLabel: 'Learn More & Inquire',
  },
];

// =============================================================================
// 1. CHAKRA CLEARING MEDITATION
// =============================================================================
export const CHAKRA_PROGRAM = {
  title: 'Chakra Clearing Meditation',
  subtitle: 'A Mana-Infused 19-Minute Daily Healing Session',
  price: '$27',
  checkoutUrl: 'https://store.drpatrickscott.com/product-details/product/6941c5a0030ea6ad0e1d5b9d',
  ctaLabel: 'Access All Tools & Content for $27',
  heroImage: '/assets/images/chakra-hero.jpg',
  teacherImage: '/assets/images/chakra-teacher.jpg',
  workshopImage: '/assets/images/huna-l2-vegas-607.jpg',
  videos: {
    introYoutubeId: 'uDQjJCp1uko',
    deepDiveYoutubeId: 'saU9DQfnZ9s',
  },
  whatAreChakras: {
    heading: 'What exactly are the chakras and how do they affect me?',
    lead: 'Chakras are not physical structures but rather areas where energy gathers and flows. They are believed to influence our physical health, emotions, and spiritual state. When a chakra is blocked or imbalanced, it can manifest as physical or emotional symptoms.',
    pillars: [
      {
        title: 'Number and Location',
        body: 'The seven main chakras are arranged vertically along the spine, from the base to the crown of the head.',
      },
      {
        title: 'Meaning and Function',
        body: 'Each chakra is associated with specific organs, emotions, and aspects of life. For example, the root chakra (Muladhara) at the base of the spine is linked to grounding and security, while the crown chakra (Sahasrara) at the top of the head is associated with spirituality and connection to the divine.',
      },
      {
        title: 'Balancing Chakras',
        body: 'Practices like yoga, meditation, and mindful breathing are used to balance and align the chakras, promoting overall well-being.',
      },
      {
        title: 'Blocked Chakras',
        body: 'When a chakra is blocked or imbalanced, it can manifest as physical or emotional symptoms and repel what you are trying to manifest.',
      },
    ],
  },
  whoAmI: {
    heading: 'Who am I to teach this?',
    quote: '“Think not all wisdom is in your school.”',
    paragraphs: [
      'There is a saying in the Huna tradition that shapes how I see the world and how I help others. Huna, which I have been studying for over 20 years, is a Polynesian approach to energy work and offers tools that I use personally in everyday life.',
      'This motif has shaped my approach to working with people in a way that helps them in the short term while giving them the tools and practices to continue their journey. Yes, I have a long list of Western credentials and formal degrees, yet what separates me is pulling from multiple modalities and schools of thought — merging the Eastern, Hawaiian, and Western approaches to healing to create something truly unique.',
      'This is not a “canned” meditation. I have personally infused it with Mana (energy) and combined the most effective aspects of all types of teachings to provide the most impactful results and growth. You can use it as a standalone practice and achieve noticeable results. You will hear chanting in Hawaiian, and will feel energy come through as you navigate your way through this meditation.',
      'Please relax, open and enjoy, and I look forward to hearing your successes and breakthroughs while walking this path alongside you. We do not say “goodbye” in the Hawaiian tradition; instead we express gratitude and “SEE” the other person. With that in mind, I leave you with a heartfelt: “Mahalo!”',
    ],
  },
  chakras: [
    {
      number: 1,
      name: 'The First or Root Chakra',
      sanskrit: 'Muladhara',
      theme: 'Stability, Groundedness & Foundation',
      location: 'Base of the spine',
      represents: 'Provides the foundation on which we build our life, representing safety, security, and stability.',
      imbalancedAttributes: 'Scattered energies, anxiety, and fear.',
      colorHex: '#C83E37',
      image: '/assets/images/chakra-1-root.jpg',
    },
    {
      number: 2,
      name: 'The Second or Sacral Chakra',
      sanskrit: 'Svadhisthana',
      theme: 'Sex, Intimacy, Relationships & Creativity',
      location: 'Below the navel',
      represents: 'Creative and sexual energies, emotional flow, and connection.',
      imbalancedAttributes: 'Lack of or repressed creativity, sexual dysfunction, withheld intimacy, and emotional isolation.',
      colorHex: '#E07A2F',
      image: '/assets/images/chakra-2-sacral.jpg',
    },
    {
      number: 3,
      name: 'The Third or Solar Plexus Chakra',
      sanskrit: 'Manipura',
      theme: 'Self-Esteem, Belonging, Worthiness & Drive',
      location: 'Below the chest',
      represents: 'Self-esteem, pleasure, willpower, and personal responsibility.',
      imbalancedAttributes: 'Low self-esteem, control issues, manipulative tendencies, and misuse of power.',
      colorHex: '#D8A82E',
      image: '/assets/images/chakra-3-solar-plexus.jpg',
    },
    {
      number: 4,
      name: 'The Fourth or Heart Chakra',
      sanskrit: 'Anahata',
      theme: 'Love, Gratitude & the Most Powerful Energy Center in the Body',
      location: 'Center of the chest',
      represents: 'Love, self-love, compassion, and governs our relationships.',
      imbalancedAttributes: 'Depression, difficulty in relationships, and lack of self-discipline.',
      colorHex: '#3A8F5C',
      image: '/assets/images/chakra-4-heart.jpg',
    },
    {
      number: 5,
      name: 'The Fifth or Throat Chakra',
      sanskrit: 'Vissudha',
      theme: 'Your Voice, Boundaries & Expression in the World',
      location: 'Center of the neck',
      represents: 'The ability to speak and communicate clearly, authentically, and effectively.',
      imbalancedAttributes: 'Shyness, being withdrawn, arrogance, and increased anxiety.',
      colorHex: '#2E7DA6',
      image: '/assets/images/chakra-5-throat.jpg',
    },
    {
      number: 6,
      name: 'The Sixth or Third Eye Chakra',
      sanskrit: 'Ajna',
      theme: 'Intuition & Visionary Abilities',
      location: 'Center of the forehead, between the eyebrows',
      represents: 'Intuition, foresight, and is driven by openness and imagination.',
      imbalancedAttributes: 'Lack of direction and lack of clarity.',
      colorHex: '#4F4A9C',
      image: '/assets/images/chakra-6-third-eye.jpg',
    },
    {
      number: 7,
      name: 'The Seventh or Crown Chakra',
      sanskrit: 'Sahasrara',
      theme: 'Connection to Source & Energy',
      location: 'Top of the head',
      represents: 'States of higher consciousness and divine connection.',
      imbalancedAttributes: 'Cynicism, disregarding what is sacred, closed-mindedness, and disconnection with spirit.',
      colorHex: '#7A4CA8',
      image: '/assets/images/chakra-7-crown.jpg',
    },
  ] as ChakraCenter[],
  includedTools: [
    {
      title: 'Chakra Clearing Fast Start PDF',
      description:
        'How to identify what blocks are currently repelling your manifestations, so you call in your goals and intentions with ease, flow, and grace.',
      image: '/assets/images/chakra-fast-start-pdf.png',
    },
    {
      title: 'Chakra Clearing Meditation (19-Minute Audio)',
      description:
        'Clears the manifestation blocks in your chakras preventing you from being aligned and manifesting. Become peaceful, healed, and irresistibly magnetic to your desires!',
      image: '/assets/images/chakra-product-mockup.png',
    },
  ],
  closingNote:
    'I have personally designed this meditation to go beyond traditional and generic practices to deliver real and lasting balance. Combining guided meditation, Huna chanting, and Mana transmission, this daily practice supports improved emotional stability, increased mental clarity, enhanced physical well-being, and a greater sense of inner peace and spiritual connection.',
} as const;

// =============================================================================
// 2. HO'O KU'U
// =============================================================================
export const HOOKUU_PROGRAM = {
  title: "Ho'o Ku'u",
  hawaiianMeaning: '“To Make Release”',
  subtitle: 'Monthly Confidential Live Online Clearing Webinars',
  heroImage: '/assets/images/hookuu-hero.jpg',
  workshopImage: '/assets/images/hookuu-workshop.jpg',
  sessionImage: '/assets/images/hookuu-session.jpg',
  secondaryWorkshopImage: '/assets/images/huna-l2-vegas-162.jpg',
  replacedWorkshopImage: '/assets/images/huna-l2-vegas-607.jpg',
  videos: {
    overviewYoutubeId: 'kPsK3LQtMwQ',
    moreInfoYoutubeId: 'FLtrXrXDtkA',
  },
  paragraphs: [
    'Also from the shamanistic tradition of the ancient Hawaiians, this powerful technique literally means “to make release.” Using the power of chanting, ancient symbology and guided meditation including the partnership between the unconscious mind and the Higher Self, this hour-long monthly online program removes blockages in your neurology that may be getting in your way.',
    'I have had coaching clients who work with me in person, one-on-one, say the anonymity and intimacy of this online program is actually MORE powerful than some in-person sessions. From powerful trauma recovery to lingering negative emotions, limiting beliefs, karmic patterns, internal conflicts and core wounds, this meditation is a must for those committed to a more peaceful and enlightened path. This is something I do every day, sometimes twice a day.',
    'Each meeting is recorded and sent to you to practice between sessions. Not your typical Zoom webinar — your confidentiality is completely protected, and you are NOT on camera or audio, making this a very private, personal meeting to clear out old baggage no longer needed by the body.',
  ],
  pricingTiers: [
    {
      id: 'hookuu-monthly',
      name: 'Monthly Membership',
      price: '$97',
      billingNote: 'per month · Minimum 6-month commitment',
      badge: 'Most Popular',
      description: 'Includes live monthly clearing webinars, Q&A coaching, recordings, and 90-day money-back guarantee.',
      checkoutUrl: 'https://store.drpatrickscott.com/product-details/product/6941c5bb620b5c5e606ca002',
      ctaLabel: 'Start Monthly ($97/mo)',
    },
    {
      id: 'hookuu-annual',
      name: 'Annual Membership',
      price: '$597',
      billingNote: 'per year · Best value (save $567/yr)',
      badge: 'Best Value',
      description: 'Full year of monthly live Ho’o Ku’u webinars, recordings, reflection guides, and live Q&A.',
      checkoutUrl:
        'https://store.drpatrickscott.com/product-details/product/6941c5bb620b5c5e606ca002/?variant=6945509f5e233f3a00fae474',
      ctaLabel: 'Join Annual ($597/yr)',
    },
    {
      id: 'hookuu-single',
      name: 'Try It Out Monthly',
      price: '$121',
      billingNote: 'one-time · Non-subscription single webinar',
      description: 'Experience one full confidential live release webinar with recording included.',
      checkoutUrl:
        'https://store.drpatrickscott.com/product-details/product/6941c5bb620b5c5e606ca002/?variant=6941c5bb620b5c685e6ca007',
      ctaLabel: 'Try One Session ($121)',
    },
  ] as PricingTier[],
  subscriptionDisclaimer:
    'Subscriptions continue monthly or annually until written notice of termination.',
  membershipIncludes: [
    {
      title: 'Monthly Block Clearing Session',
      description:
        "We'll clear your blocks with energy work live on Zoom Webinars once a month. Get over the blocks preventing you from manifesting your goals in health, wealth, and relationships.",
    },
    {
      title: 'Q&A and Coaching',
      description:
        'After we clear your blocks, you have the opportunity to ask any questions you want. Clients normally pay thousands of dollars to get access to Dr. Patrick — included with your membership.',
    },
    {
      title: 'Recordings of All Monthly Webinars',
      description:
        "Even if you can't make the webinars live, you'll never miss any content we cover. Access and recordings are emailed directly to you.",
    },
    {
      title: '“Deep Dive Discovery Questions”',
      description:
        'Powerful reflection questions that help you release deeper and deeper blocks and get crystal clear on your goals.',
    },
    {
      title: 'Recording of the Full Ho’o Ku’u Process',
      description:
        'Use this focused recording to clear any blocks that pop up between monthly webinars. The more blocks you clear, the faster you grow and evolve.',
    },
    {
      title: '90-Day Money-Back Guarantee',
      description:
        "So you don't have any risk on your shoulders. Feel completely confident signing up for Monthly Ho'o Ku'u.",
    },
  ],
  signOff: 'A Hui Hou — Until We Meet Again',
} as const;

// =============================================================================
// 3. HUNA (LEVELS 1, 2 & 3)
// =============================================================================
export const HUNA_PROGRAM = {
  title: 'Huna',
  subtitle: 'Modern Application of the Ancient Hawaiian System of Total Empowerment',
  lead: 'Huna is the shamanistic tools of the ancient Hawaiians. There are 18 aspects to this course of study, and one I have been learning and teaching for almost 20 years.',
  heroImage: '/assets/images/huna-hawaii-sunset.jpg',
  beachImage: '/assets/images/huna-sandiego-beach.jpg',
  videos: {
    hunaShortYoutubeId: 'rwnkCzzauIo',
  },
  waitlistFormUrl: 'https://link.elite360.io/widget/form/aX9cTAsirTn7IbTNLYf3',
  fiveElements: [
    {
      hawaiian: 'Ahi',
      english: 'Fire',
      essence: 'Transformation, willpower, decisive action, and burning away what no longer serves.',
    },
    {
      hawaiian: 'Makani',
      english: 'Air',
      essence: 'Clarity of mind, breath (Hā), inspired vision, and effortless communication.',
    },
    {
      hawaiian: 'Wai',
      english: 'Water',
      essence: 'Emotional flow, deep cleansing, adaptability, and healing through compassion.',
    },
    {
      hawaiian: 'ʻĀina',
      english: 'Earth',
      essence: 'Grounding, physical vitality, stewardship, and manifesting abundance in form.',
    },
    {
      hawaiian: 'Keawe',
      english: 'Source',
      essence: 'Higher Self (ʻAumakua), divine alignment, and direct connection to infinite Mana.',
    },
  ],
  sixLifeAreas: [
    'Career & Money',
    'Relationships',
    'Family',
    'Personal Development',
    'Physical Health',
    'Spirituality',
  ],
  hawaiiHeroStack: [
    {
      src: '/assets/images/huna-oct-2026-04.jpg',
      alt: 'Kumu Dr. Patrick Scott wearing traditional Hawaiian kapa cloth and kukui nut lei beside tropical anthuriums and Aloha art',
      caption: 'Kumu Dr. Patrick Scott — Living Aloha & 28th-Generation Lineage',
    },
    {
      src: '/assets/images/huna-hawaii-honi-sunset.png',
      alt: 'Traditional Hawaiian honi forehead-to-forehead greeting along the rocky ocean shoreline at sunset',
      caption: 'Honi — Sharing the Sacred Breath of Life (Hā) at Sunset',
    },
    {
      src: '/assets/images/huna-oct-2026-03.jpg',
      alt: 'Traditional Hawaiian ipu heke gourd drums and ti-leaf hoʻokupu offering during outdoor Huna ceremony with Kumu Patrick Scott',
      caption: 'Ipu Heke Drumming & Sacred Ti-Leaf Hoʻokupu Ceremony',
    },
    {
      src: '/assets/images/huna-hawaii-hula-lei.jpg',
      alt: 'Hawaiian hula movement wearing a vibrant orange and gold floral lei poʻo against tropical foliage',
      caption: 'Hula & Lei Poʻo — Embodying Hawaiian Cultural Immersion',
    },
    {
      src: '/assets/images/huna-hawaii-panorama.jpg',
      alt: 'Meditators seated along a volcanic ocean cliff on Hawaiʻi Island beneath ironwood trees',
      caption: 'Kona, Hawaiʻi Island — Meditation Above the Pacific',
    },
  ],
  hawaiiGallery: [
    {
      image: '/assets/images/huna-hawaii-honi-sunset.png',
      title: 'Sacred Honi at Sunset',
      caption: 'Sharing the breath of life along the Hawaiian shoreline',
    },
    {
      image: '/assets/images/huna-oct-2026-03.jpg',
      title: 'Ipu Heke & Hoʻokupu',
      caption: 'Traditional Hawaiian gourd drums & sacred ti-leaf ceremony',
    },
    {
      image: '/assets/images/huna-hawaii-panorama.jpg',
      title: 'Hawaiʻi Island Sanctuary',
      caption: 'Cliffside ocean meditation in Kona, Hawaiʻi',
    },
    {
      image: '/assets/images/huna-oct-2026-04.jpg',
      title: 'Kumu Patrick in Kapa',
      caption: 'Traditional Hawaiian kapa cloth, kukui lei & Aloha',
    },
    {
      image: '/assets/images/huna-hawaii-hula-lei.jpg',
      title: 'Hula & Floral Lei Poʻo',
      caption: 'Honoring movement, chant & Hawaiian heritage',
    },
    {
      image: '/assets/images/huna-hawaii-sunset.jpg',
      title: 'Pacific Twilight Mana',
      caption: 'Golden sunset light rolling over volcanic lava rock',
    },
    {
      image: '/assets/images/orchid-lei.jpg',
      title: 'Orchid Lei of Aloha',
      caption: 'Living symbol of spiritual lineage and grace',
    },
    {
      image: '/assets/images/huna-kona-055.jpg',
      title: 'Ohana Connection',
      caption: 'Heartfelt warmth inside a Huna immersion gathering',
    },
    {
      image: '/assets/images/huna-oct-2026-01.jpg',
      title: 'The Huna Ohana',
      caption: 'Levels 1 & 2 practitioners celebrating in kukui leis',
    },
    {
      image: '/assets/images/huna-oct-2026-02.jpg',
      title: 'Fresh Island Blossoms',
      caption: 'Sharing blossoms and joy during initiation',
    },
    {
      image: '/assets/images/huna-class-energy.jpg',
      title: 'Hands-On Mana Work',
      caption: 'Experiential energy healing and clearing practice',
    },
    {
      image: '/assets/images/huna-l3-sd-group.jpg',
      title: 'Halau Celebration',
      caption: 'Community gathered at the ocean edge in ceremony',
    },
  ],
  components: [
    'Working with energy and the five elements (fire, air, water, earth, keawe / source)',
    'Meditation, chanting, and breathwork',
    'Symbols and energy work (similar to Reiki)',
    'The laws of the universe (the Law of Attraction is one of them — plus 4 other laws of Huna needed to truly activate it)',
    'Dream Interpretation',
    'Working with your conscious mind, unconscious mind, and higher self, along with spirit guides',
    'Numerology, astrology, and other forms of divination',
  ],
  philosophy: {
    heading: 'What Makes Huna Different?',
    notAReligion:
      'Huna is not a religion, but it is a spiritual practice. Students from Christian, Hindu, Buddhist, Muslim, Mormon, and secular backgrounds all find that Huna adds to their empowerment across the six areas of life: career & money, relationships, family, personal development, physical health, and spirituality.',
    beDoHave: [
      'Western culture taught us a cycle centered around HAVING things — the house, the car, the image — chasing someone else’s ladder up the wrong building.',
      'Huna teaches the reverse: it starts with who you want to BE.',
      'Who you are BEing determines what you DO. And when you are doing what you are meant to be doing, the sky is the limit on what you deserve to HAVE.',
    ],
  },
  curriculumTopics: [
    {
      title: "Ho'oku'u",
      description:
        "The Ancient Hawaiian technique of letting go of negative emotions and limiting beliefs. Anger, sadness, fear, guilt, limiting beliefs — GONE. The equivalent of years of therapy completed in a matter of minutes.",
    },
    {
      title: "Ho'oponopono",
      description:
        'The Ancient Hawaiian forgiveness process that lets you reset the relationship with anyone (or anything) so you are free, cleansed, and refreshed.',
    },
    {
      title: 'The 3 Selfs & 4 Bodies',
      description:
        'All the aspects of who you truly are. Many people neglect one or more of their Selfs and Bodies — forgetting at least 25% of who they are.',
    },
    {
      title: 'Initiation Into The Elements',
      description:
        'Be initiated into the energies of the elements and call in their energies at will — the foundation for advanced Huna energy work.',
    },
    {
      title: 'Field Trips To Sacred Sites',
      description:
        'Profound experiential trips (in Kona, Hawaii) that open up your connection to energy and remind you of your spiritual nature.',
    },
    {
      title: 'Preserved Hawaiian Chants',
      description:
        'Chanting is a daily practice that opens up your neurology, raises your vibration, and brings down more energy from Source.',
    },
    {
      title: 'Dream Time Meditation',
      description:
        'Discover how to interpret your dreams, receive nightly guidance from your Higher Self, and awaken lucid dreaming.',
    },
  ],
  levels: [
    {
      level: 1,
      title: 'Huna Level One',
      schedule: 'Dates & Venues TBD · 9:00 AM – 6:00 PM (PST) Daily',
      pricing: [
        { label: 'Regular Price (In-Person)', price: '$2,995' },
        { label: 'Regular Price (Virtual)', price: '$1,995' },
      ],
      prerequisites: 'Open to all seekers and practitioners — no prior Huna training required.',
      description: [
        "Level 1 offers an introduction to these tools, including energy work, symbology, release work, forgiveness, meditation, elements, past life regression, and specific techniques to enhance your own healing and progress down the path.",
        'The course in Kona, Hawaii spans 9 full days of total cultural immersion (Hula, lei making, drumming, chanting, and field trips to sacred sites). To spread these teachings more widely, we also offer complete Level One co-occurring with Level Two in-person over a 7-day period on the Mainland.',
      ],
      notes: [
        'Ask us about group discounts. Email info@drpatrickscott.com for details and promo codes.',
      ],
      image: '/assets/images/huna-l1-group.jpg',
      imageAlt: 'Huna Level One group training with Kumu Patrick Scott',
      ctaLabel: 'Register / Join Level 1',
      ctaUrl:
        'https://store.drpatrickscott.com/product-details/product/696e5757397b506e1c2a4df1/?variant=696e5757397b501e032a4df6',
    },
    {
      level: 2,
      title: 'Huna Level Two',
      schedule: 'Coming Soon · Dates & Locations TBD',
      prerequisites:
        'At least a four-day Level 1 training wherever it has occurred. Qualifies you for Level 3 Huna training with our Halau or worldwide (Kona, Japan, UK).',
      description: [
        'Building on the skills and tools developed in Level 1, Level 2 reviews all essential aspects of Huna and empowers the practitioner to work with others. Diving deeper into the spiritual and energetic aspects of Hawaiian lineage, Level 2 adds 7 more symbols to your repertoire and deepens your understanding of the Aloha spirit.',
        'Students at Level 2 also receive Awaiku in a deeply moving spiritual ceremony — spirit guides created and called specifically for you to serve as helpers along your path.',
      ],
      notes: ['Venue address provided upon registration.'],
      image: '/assets/images/huna-l2-vegas-313.jpg',
      imageAlt: 'Huna Level Two Las Vegas workshop',
      ctaLabel: 'Join Level 2 Waitlist',
      ctaUrl: 'https://link.elite360.io/widget/form/aX9cTAsirTn7IbTNLYf3',
    },
    {
      level: 3,
      title: 'Huna Level Three',
      schedule: '2027 Dates & Locations TBD · In-Person Only (English)',
      prerequisites:
        'Completion of Huna Levels 1 & 2 (in Hawaii, Japan, or with Integral Life Systems).',
      description: [
        'If Level 1 is about yourself (letting go of baggage and mastering standard practices) and Level 2 is about working with one other person and adding pule (goal setting), Level 3 expands your capacity to work with environments, communities, and your own psychic abilities.',
        'You will learn how to send and receive thought forms, how to shift energy in spaces and groups, and take a much deeper dive into pule (energetic goal setting).',
      ],
      notes: [
        'In-person only course conducted in English.',
        'Hotel Accommodations: Discounted room blocks arranged at partner hotels (such as The Radisson) for upcoming cohorts.',
      ],
      image: '/assets/images/huna-l3-sd-group.jpg',
      imageAlt: 'Huna Level Three San Diego advanced practitioners',
      ctaLabel: 'Join Level 3 Waitlist',
      ctaUrl: 'https://link.elite360.io/widget/form/aX9cTAsirTn7IbTNLYf3',
    },
  ] as HunaLevel[],
  galleryPhotos: [
    '/assets/images/huna-kona-055.jpg',
    '/assets/images/huna-class-25.jpg',
    '/assets/images/huna-l2-vegas-427.jpg',
    '/assets/images/huna-ceremony-2248.jpg',
  ],
} as const;

// =============================================================================
// 4. STFU! & REALM TRAVELS
// =============================================================================
export const STFU_PROGRAM = {
  title: 'STFU!',
  parenthetical: '(YES! It means exactly what you think it does…)',
  subtitle: 'Realm Travels + STFU! 3-Day Weekend',
  upcomingEvent: {
    dates: 'Friday – Sunday, January 29–31, 2027',
    location: 'Portland, Oregon & Online via Zoom',
    bundleNote: '$150 off when bundled together',
    intro:
      'Although offered separately, the weekend is meant to be one experience. Friday night is Realm Travels, where we have an unstructured evening of readings, release work, and messages from the other side. Saturday and Sunday is the STFU! workshop, where you learn how to work with your intuition and tap into that energy yourself. Yet first, you have to STFU! The three-day weekend will be irreverent at times, candid, and an opportunity to spend genuine time with fellow light workers.',
  },
  images: {
    hero: '/assets/images/stfu-workshop-0272.jpg',
    realmTravels: '/assets/images/stfu-realm-travel-0036.jpg',
    workshop: '/assets/images/stfu-april-0045.jpg',
    coaching: '/assets/images/stfu-april-0003.jpg',
    cosmos: '/assets/images/stfu-info-cosmos.jpg',
    chakraBonus: '/assets/images/stfu-info-chakra-banner.jpg',
    workshopSecondary: '/assets/images/huna-l2-vegas-169.jpg',
  },
  checkoutLinks: {
    bundle: {
      label: 'Register for Realm Travels + STFU! ($150 Off)',
      url: 'https://store.drpatrickscott.com/product-details/product/6af3bcad1a94c38cb9960979',
    },
    realmTravels: {
      label: 'Register for Realm Travels (Friday)',
      url: 'https://store.drpatrickscott.com/product-details/product/6a8936d832d4e69ff9d8920b/?variant=6a8936d832d4e69ff9d8921d',
    },
    workshopOnly: {
      label: 'Register for 2-Day STFU! Workshop',
      url: 'https://store.drpatrickscott.com/product-details/product/6a89359a32d4e69ff9d87982',
    },
    coachingWaitlist: {
      label: 'Join the 6-Month STFU! Coaching Waitlist',
      url: 'https://classes.drpatrickscott.com/',
    },
  },
  realmTravels: {
    title: 'Realm Travels',
    schedule: 'Friday · 3:00 PM – 8:00 PM (PST)',
    paragraphs: [
      'This is an unstructured and intimate evening with me. No curriculum. No homework. Just a small, intimate group where I have the pleasure of helping with release work, delivering messages from the other side, and giving personal readings.',
      'There have been times where people have been contacted by loved ones, and other times a lovely Spirit Guide with the mouth of a sailor pops in. There will be an opportunity to ask questions of the other side, tap into Source yourself, and then end the weekend learning how to access those same tools.',
    ],
    footnote:
      'I will take you through the realms, yet am not, nor claim to be, a starship pilot… That is for the next life.',
  },
  workshop: {
    title: 'STFU! Workshop',
    schedule: 'Saturday & Sunday · 10:00 AM – 4:00 PM Daily (PST)',
    paragraphs: [
      'I had originally pioneered a class called “Psychic Development” for some of my more advanced students during the height of COVID when students were asking how to not only embrace their intuitive side, but grow it.',
      'After laughing at the thought that someone viewed me as “enlightened,” I began to meditate on it. What I found was that we — myself included — have so many things demanding attention that we miss intuitions or signs from the universe.',
      'This class helps you release negative emotions and energies and learn to just quiet yourself. It is an intense, mostly experiential weekend — not “shelf help” — featuring live psychic cold-read demonstrations, Ho’o Ku’u clearing, meditation, listening, and calibration so you can hear from your Higher Self and turn your “psychic volume knob” way up.',
    ],
    bonus: {
      title: 'Included Bonus: Huna “Conscious Energy” Daily Chakra Clearing Meditation',
      description:
        'Combining hypnosis, guided visualization, and Huna symbols to clear all seven chakras and heighten your intuitive reception.',
    },
  },
  coachingIntensive: {
    title: 'STFU! 6-Month Coaching Intensive',
    disclaimer: 'Not for the faint of heart! You will be tested.',
    prerequisite: 'The initial 2-day STFU! workshop (or Psychic Development Workshop Recording) is a prerequisite.',
    intro:
      'Designed for advanced students who wish to master their intuitive abilities, practice with peers, and have a community for the truly out-there woo-woo topics we cover. Usually opened at a minimum of 6 participants — add your name to the waitlist for the next cohort.',
    components: [
      {
        title: 'Bi-Monthly Group Coaching Sessions',
        description:
          'We meet twice per month for 90 minutes over Zoom for personalized attention, psychic readings, dream interpretation, meditation, foundational daily practice, and crafting your Life Purpose Statement (6–10 hours/month total commitment).',
      },
      {
        title: 'Peer Coaching',
        description:
          'You are paired with a peer coach to meet twice a month outside coaching sessions to sharpen and practice your intuitive abilities.',
      },
      {
        title: "Free Monthly Ho'o Ku'u Access",
        description:
          "Full complimentary access to our Monthly Ho'o Ku'u Release webinars throughout the 6-month program to continuously clear blocks.",
      },
      {
        title: 'Additional Content & Trainings',
        description:
          'Recorded bonus trainings, handouts, and practice resources provided throughout the cohort.',
      },
      {
        title: 'Private Community Facebook Group',
        description:
          'Dedicated space for individual check-ins, Q&A, insights, challenges, and celebrating breakthroughs together.',
      },
    ],
  },
} as const;

// =============================================================================
// 5. INTEGRAL LIFE MASTER CLASS
// =============================================================================
export const MASTERCLASS_PROGRAM = {
  title: 'Integral Life Master Class',
  subtitle: 'Ongoing Monthly Advanced Practitioner Series via Zoom',
  heroImage: '/assets/images/masterclass-hero.jpg',
  galleryImages: [
    '/assets/images/masterclass-118.jpg',
    '/assets/images/masterclass-329.jpg',
    '/assets/images/masterclass-373.jpg',
  ],
  youtubeId: 'Ij-8Ilis4Ic',
  intro:
    "At a recent Huna Level 4 (Advanced Practitioner) Training, I conducted a series of workshops utilizing advanced tools for healing, intuitive awareness, and enhancing one's ability to manifest fully. With an overwhelming response to follow up those sessions, I host an ongoing monthly series of Master Classes to continue that learning.",
  topics: [
    'Clearing spaces & environmental energy',
    'Advanced de-possession & soul retrieval',
    'Past life regression',
    "Connecting deeply to your soul's purpose",
    'Communicating with guides, deceased relatives/pets, Awaiku, Higher Council & angels',
    'Opening and closing your psychic aperture at will',
    'Conducting and receiving psychic readings',
    'Understanding and interpreting messages from the universe, including dreams',
  ],
  logistics: [
    'Zoom registration link emailed within 24 hours of registering.',
    'Submit your questions and topic requests when your session reminder arrives a few days prior.',
    'Can’t attend live? Enroll as usual and we send you the full recording.',
  ],
  pricingTiers: [
    {
      id: 'masterclass-single',
      name: 'Single Month Master Class',
      price: '$200',
      billingNote: 'One 2-hour live Zoom session + recording',
      checkoutUrl:
        'https://store.drpatrickscott.com/product-details/product/694c047858f370363c449783/?variant=694c047858f3705b20449788',
      ctaLabel: 'Register Single Month ($200)',
    },
    {
      id: 'masterclass-six-month',
      name: 'Six-Month Master Class Package',
      price: '$900',
      billingNote: '6 monthly sessions · Save $300',
      badge: 'Save $300',
      checkoutUrl: 'https://store.drpatrickscott.com/product-details/product/694c047858f370363c449783',
      ctaLabel: 'Enroll 6-Month Package ($900)',
    },
  ] as PricingTier[],
} as const;
