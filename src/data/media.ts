export interface VideoEmbed {
  id: string;
  youtubeId: string;
  playlistId?: string;
  title: string;
  speaker?: string;
  duration?: string;
  category: 'social' | 'testimonial' | 'program' | 'ambient';
  description?: string;
  isShort?: boolean;
}

export interface WrittenTestimonial {
  id: string;
  author: string;
  program: string;
  quote: string;
  cardImage?: string;
}

export interface MosaicPhoto {
  id: string;
  src: string;
  alt: string;
  event: string;
}

export const FEATURED_VIDEOS = {
  socialMediaWall: {
    id: 'social-media-wall',
    youtubeId: 'eT3iaXKeZ3c',
    playlistId: 'PLibeul8A0CM9rGE8VqFhDPmipDpycjAhQ',
    title: 'Dr. Patrick Scott — Teachings & Highlights',
    category: 'social' as const,
    description: 'Highlights from live trainings, Q&As, and teachings on Huna, intuition, and energetic clearing.',
  },
  testimonialsLead: {
    id: 'testimonials-playlist',
    youtubeId: '1eHJwd5Ruo4',
    playlistId: 'PLKaNBGhKjVDWAOApNrQeH77FzTO1RQT3R',
    title: 'Student & Client Video Testimonials',
    category: 'testimonial' as const,
    description: '9 candid stories from Huna, STFU!, and Ho’o Ku’u students.',
  },
  chakraClearingIntro: {
    id: 'chakra-clearing-video',
    youtubeId: 'uDQjJCp1uko',
    title: 'Chakra Clearing Meditation Overview',
    category: 'program' as const,
  },
  chakraClearingDeepDive: {
    id: 'chakra-clearing-deep-dive',
    youtubeId: 'saU9DQfnZ9s',
    title: 'Understanding Your Seven Energy Centers',
    category: 'program' as const,
  },
  hawaii8k: {
    id: 'hawaii-8k',
    youtubeId: 'arbuYnJoLtU',
    title: 'Hawaiʻi & The Spirit of Huna (8K)',
    category: 'ambient' as const,
  },
  hunaShort: {
    id: 'huna-short',
    youtubeId: 'rwnkCzzauIo',
    title: 'Dr. Patrick Scott — Hawaiian Wisdom & The Spirit of Pono',
    category: 'program' as const,
    description: 'Dr. Patrick Scott shares ancient Hawaiian wisdom, Huna philosophy, and the spirit of Pono.',
    isShort: true,
  },
  hooKuuOverview: {
    id: 'hoo-kuu-video',
    youtubeId: 'kPsK3LQtMwQ',
    title: "What Is Ho'o Ku'u?",
    category: 'program' as const,
  },
  hooKuuInfo: {
    id: 'hoo-kuu-info-video',
    youtubeId: 'FLtrXrXDtkA',
    title: "Inside Monthly Ho'o Ku'u Release Sessions",
    category: 'program' as const,
  },
  masterClassVideo: {
    id: 'master-class-video',
    youtubeId: 'Ij-8Ilis4Ic',
    title: 'Integral Life Master Class Overview',
    category: 'program' as const,
  },
  onlineProgramsVideo: {
    id: 'online-programs-video',
    youtubeId: 'J_iTXrMGmO0',
    title: 'Learn With Dr. Patrick Scott',
    category: 'program' as const,
  },
  liveEventsVideo: {
    id: 'live-events-video',
    youtubeId: 'RK1RRVR9A2g',
    title: 'Experience Our Live Events',
    category: 'program' as const,
  },
} as const;

export const TESTIMONIAL_VIDEOS: VideoEmbed[] = [
  {
    id: 'video-gayla',
    youtubeId: '1eHJwd5Ruo4',
    playlistId: 'PLKaNBGhKjVDWAOApNrQeH77FzTO1RQT3R',
    title: 'Gayla — Huna Experience',
    speaker: 'Gayla',
    duration: '0:41',
    category: 'testimonial',
  },
  {
    id: 'video-anthony',
    youtubeId: 'DchkHZwPv3k',
    playlistId: 'PLKaNBGhKjVDWAOApNrQeH77FzTO1RQT3R',
    title: 'Anthony — Awakening Intuition',
    speaker: 'Anthony',
    category: 'testimonial',
  },
  {
    id: 'video-isaac',
    youtubeId: 'ImQBp1iKh2I',
    playlistId: 'PLKaNBGhKjVDWAOApNrQeH77FzTO1RQT3R',
    title: 'Isaac — Student Reflection',
    speaker: 'Isaac',
    duration: '0:37',
    category: 'testimonial',
  },
  {
    id: 'video-jen',
    youtubeId: 'MV_OgFn1ll8',
    playlistId: 'PLKaNBGhKjVDWAOApNrQeH77FzTO1RQT3R',
    title: 'Jen — STFU! Workshop',
    speaker: 'Jen',
    category: 'testimonial',
  },
  {
    id: 'video-jocelyn',
    youtubeId: '4XYUSd7L-bs',
    playlistId: 'PLKaNBGhKjVDWAOApNrQeH77FzTO1RQT3R',
    title: "Jocelyn — Ho'o Ku'u Relief & Clarity",
    speaker: 'Jocelyn',
    category: 'testimonial',
  },
  {
    id: 'video-vani',
    youtubeId: 'X74FrqNI1yE',
    playlistId: 'PLKaNBGhKjVDWAOApNrQeH77FzTO1RQT3R',
    title: 'Vani — Transformation Story',
    speaker: 'Vani',
    category: 'testimonial',
  },
  {
    id: 'video-danielle',
    youtubeId: 'wFHpdtwWzDQ',
    playlistId: 'PLKaNBGhKjVDWAOApNrQeH77FzTO1RQT3R',
    title: 'Danielle — Student Testimonial',
    speaker: 'Danielle',
    category: 'testimonial',
  },
  {
    id: 'video-david',
    youtubeId: 'Edqf8flFm60',
    playlistId: 'PLKaNBGhKjVDWAOApNrQeH77FzTO1RQT3R',
    title: 'David — Deep Breakthrough',
    speaker: 'David',
    duration: '1:41',
    category: 'testimonial',
  },
  {
    id: 'video-linda',
    youtubeId: 'cMMjjGkMesA',
    playlistId: 'PLKaNBGhKjVDWAOApNrQeH77FzTO1RQT3R',
    title: 'Linda — Student Testimonial',
    speaker: 'Linda',
    category: 'testimonial',
  },
];

export const WRITTEN_TESTIMONIALS: WrittenTestimonial[] = [
  {
    id: 'testimonial-jen',
    author: 'Jen',
    program: 'STFU! Workshop · Arizona',
    quote:
      "After the STFU! class in Arizona with Kumu Patrick, my subtle energies and abilities are so much deeper and stronger. I'm able to pick up on things with much more clarity and much more satisfaction.",
    cardImage: '/assets/images/testimonial-card-1.png',
  },
  {
    id: 'testimonial-anthony',
    author: 'Anthony',
    program: 'Intuitive Coaching & Training',
    quote:
      "Because of this work with Dr. Patrick, I gotta say, my intuition is a lot better and I've been able to help my clients recognize more of what they need.",
    cardImage: '/assets/images/testimonial-card-2.png',
  },
  {
    id: 'testimonial-josh',
    author: 'Josh',
    program: 'Huna & Spiritual Lineage',
    quote:
      'After struggling my entire life with feelings of being “different” and “ostracized,” I stumbled across Kumu Patrick’s teachings and his approach has truly changed my life for the better so that I may be more impactful for others while also navigating my karmic path.',
    cardImage: '/assets/images/testimonial-card-3.png',
  },
  {
    id: 'testimonial-kelly',
    author: 'Kelly',
    program: 'STFU! Online Course',
    quote:
      'At first I was skeptical of working with Kumu Patrick. Although naturally an empath and intuitive, it was not until attending the STFU! Online course that I was able to harness and focus that intuition in a way to help others without getting burned out.',
    cardImage: '/assets/images/testimonial-card-4.png',
  },
  {
    id: 'testimonial-jocelyn',
    author: 'Jocelyn',
    program: "Ho'o Ku'u Live Release",
    quote:
      "Before I had Ho'o Ku'u, I had a lot of challenges personally with my life in general. A lot of emotional challenges and that really impacted me in a lot of ways. And after I found Ho'o Ku'u I was amazed at first how quickly it worked. And second how it was able to get me relief, get control over my emotions and gain more control in all areas of my life.",
    cardImage: '/assets/images/testimonial-card-5.png',
  },
];

export const MEDIA_MOSAIC_PHOTOS: MosaicPhoto[] = [
  {
    id: 'mosaic-01',
    src: '/assets/images/mosaic-01-huna-233.jpg',
    alt: 'Kumu Patrick Scott guiding a Huna training session',
    event: 'Huna Training',
  },
  {
    id: 'mosaic-02',
    src: '/assets/images/mosaic-02-stfu-343.jpg',
    alt: 'STFU! San Diego workshop moment with Dr. Patrick Scott',
    event: 'STFU! San Diego',
  },
  {
    id: 'mosaic-03',
    src: '/assets/images/mosaic-03-retreat.jpg',
    alt: 'Integral Life Systems community retreat',
    event: 'ILS Retreat',
  },
  {
    id: 'mosaic-04',
    src: '/assets/images/mosaic-04-april-0008.jpg',
    alt: 'Realm Travel and STFU! San Diego April 2026 gathering',
    event: 'April 2026 San Diego',
  },
  {
    id: 'mosaic-05',
    src: '/assets/images/mosaic-05-april-0038.jpg',
    alt: 'Participants connecting during April 2026 STFU! San Diego',
    event: 'April 2026 San Diego',
  },
  {
    id: 'mosaic-06',
    src: '/assets/images/mosaic-06-5934.jpg',
    alt: 'Community celebration after transformational training',
    event: 'Huna Community',
  },
  {
    id: 'mosaic-07',
    src: '/assets/images/mosaic-07-2218.jpg',
    alt: 'Sacred site gathering and Hawaiian energy practice',
    event: 'Huna Immersion',
  },
  {
    id: 'mosaic-08',
    src: '/assets/images/mosaic-08-stfu-147.jpg',
    alt: 'Dr. Patrick Scott speaking during STFU! workshop',
    event: 'STFU! San Diego',
  },
  {
    id: 'mosaic-09',
    src: '/assets/images/mosaic-09-huna-221.jpg',
    alt: 'Kumu Patrick Scott facilitating Huna energy work',
    event: 'Huna Training',
  },
  {
    id: 'mosaic-10',
    src: '/assets/images/newsletter-community.jpg',
    alt: 'Students and facilitators smiling together at retreat',
    event: 'ILS Community',
  },
  {
    id: 'mosaic-11',
    src: '/assets/images/work-transformation.jpg',
    alt: 'One-on-one breakthrough and coaching moment',
    event: 'STFU! San Diego',
  },
  {
    id: 'mosaic-12',
    src: '/assets/images/mosaic-12-huna.jpg',
    alt: 'Huna lineage ceremony and group energy work',
    event: 'Huna Kona',
  },
  {
    id: 'mosaic-13',
    src: '/assets/images/mosaic-13-april-0040.jpg',
    alt: 'Evening Realm Travel teaching in San Diego',
    event: 'April 2026 San Diego',
  },
  {
    id: 'mosaic-14',
    src: '/assets/images/mosaic-14-april-0021.jpg',
    alt: 'Intuitive practice exercise during STFU! San Diego',
    event: 'April 2026 San Diego',
  },
  {
    id: 'mosaic-15',
    src: '/assets/images/mosaic-15-april-0039.jpg',
    alt: 'Group laughter and connection at Realm Travel San Diego',
    event: 'April 2026 San Diego',
  },
  {
    id: 'mosaic-16',
    src: '/assets/images/huna-ceremony-2248.jpg',
    alt: 'Huna ceremony and lei blessing',
    event: 'Huna Ceremony',
  },
  {
    id: 'mosaic-17',
    src: '/assets/images/mosaic-17-stfu-100.jpg',
    alt: 'Dr. Patrick Scott leading meditation at STFU! San Diego',
    event: 'STFU! San Diego',
  },
  {
    id: 'mosaic-18',
    src: '/assets/images/mosaic-18-jan-0035.jpg',
    alt: 'Realm Travel San Diego January 2026 evening session',
    event: 'January 2026 San Diego',
  },
  {
    id: 'mosaic-19',
    src: '/assets/images/mosaic-19-jan-0010.jpg',
    alt: 'Intimate group reading during Realm Travel January 2026',
    event: 'January 2026 San Diego',
  },
];

export const TESTIMONIALS_PAGE_COPY = {
  heading: 'Testimonials',
  subtitle:
    'Hear from those that have worked with me personally, professionally and joined me on this path called “life.”',
  shareCtaHeading: 'Would you like to be featured?',
  shareCtaBody: 'Send us an email or submit your story below and we will reach out!',
} as const;
