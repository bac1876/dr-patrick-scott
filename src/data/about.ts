export interface CredentialItem {
  label: string;
  detail: string;
}

export interface LineageTeacher {
  name: string;
  tradition: string;
  note: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
}

export const ABOUT_HERO = {
  heading: 'Meet Dr. Patrick Scott',
  subtitle: 'PhD, LCSW, Kumu of Huna · Founder of Integral Life Systems',
  portrait: '/assets/images/dr-patrick-portrait.jpg',
  portraitAlt: 'Dr. Patrick Scott teaching during a live workshop',
  cutoutPortrait: '/assets/images/dr-patrick-cutout.png',
  orchidLei: '/assets/images/orchid-lei.jpg',
} as const;

export const PATRICK_CREDENTIALS: CredentialItem[] = [
  {
    label: 'Psychotherapist & Executive Coach',
    detail:
      'Psychotherapist and Executive Coach for more than 25 years (with over 35 years of transformational experience), with a PhD in Clinical Hypnotherapy.',
  },
  {
    label: 'Fortune 100 & Global Advisory',
    detail:
      'Worked with Fortune 100 companies (including Reebok, HBO, Time Warner, and Procter & Gamble) as well as healthcare organizations around the world.',
  },
  {
    label: 'Kumu of Huna',
    detail:
      'Kumu (master teacher / guru) of Huna — the 28th-generation Ancient Hawaiian Healing Arts lineage — awarded the title of Kumu in 2016 after more than 20 years of study.',
  },
  {
    label: 'Clinical Leadership',
    detail:
      'Clinical Director of HeadsUP Guidance and Wellness Centers of Nevada.',
  },
  {
    label: '11 Licensures & Board Certifications',
    detail:
      'Holds 11 licensures and board certifications (representing over 20 years of college education) and supervises undergraduate, graduate, and post-graduate interns in the behavioral sciences from more than 20 national and international universities.',
  },
  {
    label: 'NLP & Mental and Emotional Release',
    detail:
      'Certified Trainer & Master Practitioner of Neuro-Linguistic Programming (NLP) and Mental & Emotional Release.',
  },
  {
    label: 'Clinical Hypnotherapy',
    detail: 'Certified Master & Consulting Hypnotist.',
  },
];

export const PATRICK_BIO = {
  paragraphs: [
    'Dr. Patrick Scott believes if something is proven to get results, and it feels right to you, then you should explore it. This belief is what led him to study Huna with Dr. Matt James (The Foundation of Huna), Ayurveda with Dr. Deepak Chopra (Living in the Light), and Past Life Regression with Dr. Brian Weiss (Many Lives, Many Masters).',
    'He combines traditional Western therapy and psychology seamlessly with unconventional therapeutic and energetic techniques to deliver the best outcomes for his clients.',
    'He has been on his own spiritual path — practicing Buddhism for more than 50 years while holding national and international leadership roles, and studying Huna for more than 20 years, where he was given the title of Kumu (teacher, guru) in 2016.',
  ],
  hunaProverb: '“Think not all wisdom is in your school.”',
  lineageTeachers: [
    {
      name: 'Dr. Matt James',
      tradition: 'Huna (Ancient Hawaiian Healing Arts)',
      note: 'The Foundation of Huna — 28th-generation lineage; awarded Kumu in 2016.',
    },
    {
      name: 'Dr. Deepak Chopra',
      tradition: 'Ayurveda & Holistic Wellness',
      note: 'Living in the Light — mind-body integration and energetic health.',
    },
    {
      name: 'Dr. Brian Weiss',
      tradition: 'Past Life Regression',
      note: 'Many Lives, Many Masters — clinical regression and transpersonal healing.',
    },
    {
      name: 'Buddhism (50+ Years)',
      tradition: 'Contemplative Practice & Leadership',
      note: 'Over five decades of personal practice and national/international leadership roles.',
    },
  ] as LineageTeacher[],
  stats: [
    { value: '35+', label: 'Years Guiding Transformation' },
    { value: '11', label: 'Licensures & Certifications' },
    { value: '50+', label: 'Years in Buddhist Practice' },
    { value: '20+', label: 'Universities Supervised' },
  ],
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'michelle',
    name: 'Michelle',
    role: 'Head of Operations, Client Care & Executive Administrator',
    image: '/assets/images/team-michelle.jpg',
    imageAlt: 'Michelle, Head of Operations and Client Care at Integral Life Systems',
    paragraphs: [
      'Michelle is our Head of Operations and Client Care and Executive Administrator to Dr. Patrick. She has been a team member since 2020. She has a passion for client care and supporting Spiritual Empowerment coaches, doctors, therapists, and practitioners of NLP. She transitioned into this line of work applying the skills she gained in her 20-year career in the corporate executive world of operations and customer service to better fulfill her purpose in life.',
      'Michelle was born and raised in Southern California and escaped to beautiful North Idaho in 2012 with her husband of 31 years. She has two adult children, a 10-year-old, and 2 grandchildren! She is a student of Huna, and continually seeks living her most authentic self through personal development and spiritual studies. Michelle enjoys serving her purpose by being devoted to health and wellness, and living her mission to “be well to serve and support in light and love”.',
    ],
  },
  {
    id: 'joshua',
    name: 'Joshua',
    role: 'Marketing Manager, Integral Life Systems',
    image: '/assets/images/team-joshua.jpg',
    imageAlt: 'Joshua, Marketing Manager at Integral Life Systems',
    paragraphs: [
      'Coordinates, produces and integrates all forms of marketing for Integral Life Systems. Oversees social media production and assures a seamless and consistent international presence representing ILS in an ethical, professional and consistent way.',
      'Joshua was born in Arizona yet spent most of his time between Las Vegas, NV and Phoenix. Self-taught in anything tech, he is always looking for ways to learn and expand his worldview. Buddhist in nature, he has studied Huna, NLP and other Esoteric Modalities. Currently finishing up schooling for Software Engineering.',
    ],
  },
];
