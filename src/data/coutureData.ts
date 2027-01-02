export type ScreenId =
  | 'home'
  | 'participants'
  | 'profile'
  | 'voting'
  | 'results'
  | 'awards'
  | 'events'
  | 'register'
  | 'certificate'
  | 'jury'
  | 'sponsors'
  | 'gallery'
  | 'videos'
  | 'support'
  | 'admin';

export type ParticipantCategory = 'Fashion' | 'Model' | 'Designer';

export type ProfileFrameId =
  | 'rectangle-gold'
  | 'royal-baroque'
  | 'diamond-arch'
  | 'laurel-crest'
  | 'classic-gold'
  | 'custom-png';

export type CertificateNameFontId =
  | 'great-vibes'
  | 'alex-brush'
  | 'pinyon-script'
  | 'playfair-italic'
  | 'cormorant-italic'
  | 'cinzel-bold';

export interface CertificateNameFontOption {
  id: CertificateNameFontId;
  label: string;
  tag: string;
  fontFamily: string;
  fontStyle: 'normal' | 'italic';
  fontWeight: number;
  fontSizePx: number;
  letterSpacing: string;
  uppercase?: boolean;
}

export const CERTIFICATE_NAME_FONTS: CertificateNameFontOption[] = [
  {
    id: 'great-vibes',
    label: 'Great Vibes',
    tag: 'Royal Script',
    fontFamily: "'Great Vibes', cursive",
    fontStyle: 'normal',
    fontWeight: 400,
    fontSizePx: 48,
    letterSpacing: '0.01em',
  },
  {
    id: 'alex-brush',
    label: 'Alex Brush',
    tag: 'Signature Brush',
    fontFamily: "'Alex Brush', cursive",
    fontStyle: 'normal',
    fontWeight: 400,
    fontSizePx: 46,
    letterSpacing: '0.01em',
  },
  {
    id: 'pinyon-script',
    label: 'Pinyon Script',
    tag: 'Palace Cursive',
    fontFamily: "'Pinyon Script', cursive",
    fontStyle: 'normal',
    fontWeight: 400,
    fontSizePx: 48,
    letterSpacing: '0.02em',
  },
  {
    id: 'playfair-italic',
    label: 'Playfair Italic',
    tag: 'Editorial Serif',
    fontFamily: "'Playfair Display', Georgia, serif",
    fontStyle: 'italic',
    fontWeight: 700,
    fontSizePx: 34,
    letterSpacing: '0.01em',
  },
  {
    id: 'cormorant-italic',
    label: 'Cormorant',
    tag: 'Couture Serif',
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontStyle: 'italic',
    fontWeight: 700,
    fontSizePx: 40,
    letterSpacing: '0.02em',
  },
  {
    id: 'cinzel-bold',
    label: 'Cinzel Royal',
    tag: 'Classic Caps',
    fontFamily: "'Cinzel', Georgia, serif",
    fontStyle: 'normal',
    fontWeight: 700,
    fontSizePx: 29,
    letterSpacing: '0.06em',
    uppercase: true,
  },
];

export interface CertificateSettings {
  autoIssueOnRegister: boolean;
  organizerRole: string;
  organizerSignText: string;
  organizerSignImage: string | null;
  directorRole: string;
  directorSignText: string;
  directorSignImage: string | null;
  nameFontStyle?: CertificateNameFontId;
}

export const DEFAULT_CERTIFICATE_SETTINGS: CertificateSettings = {
  autoIssueOnRegister: false,
  organizerRole: 'Organizer',
  organizerSignText: 'Mehta',
  organizerSignImage: null,
  directorRole: 'Event Director',
  directorSignText: 'A. Arora',
  directorSignImage: null,
  nameFontStyle: 'great-vibes',
};

export const DEFAULT_REGISTRATION_FEES: Record<string, number> = {
  Model: 1000,
  'Fashion Designer': 2500,
  Fashion: 1500,
  Talent: 1200,
  Others: 1000,
};

export interface AdminMusicTrack {
  id: string;
  name: string;
  url: string;
  addedAt: string;
}

export interface Participant {
  id: string;
  name: string;
  category: ParticipantCategory;
  image: string;
  podiumImage?: string;
  age: number;
  height: string;
  city: string;
  email: string;
  phone?: string;
  quote: string;
  about: string;
  votes: number;
  likes: number;
  gallery: string[];
  certId: string;
  certificateIssued?: boolean;
  certificateLocation?: string;
  certificatePhoto?: string;
  certificateLink?: string;
  registrationCategory?: string;
  categoryDetails?: Record<string, string>;
  videoUrl?: string;
  videoBlobKey?: string;
  videoName?: string;
  feePaid?: number;
  paymentMethod?: string;
  registeredAt?: string;
  isUserRegistered?: boolean;
}

export interface JuryMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  experience: string;
}

export interface SponsorItem {
  id: string;
  name: string;
  tier: string;
  logo: string;
  description: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'Fashion' | 'Models' | 'Designers' | 'Events';
  image: string;
  date: string;
  photographer: string;
}

export interface VideoItem {
  id: string;
  title: string;
  category: 'Fashion Show' | 'Event Highlights' | 'Behind The Scenes';
  thumbnail: string;
  duration: string;
  date: string;
  views: string;
  description: string;
  videoUrl?: string;
  videoBlobKey?: string;
  isUploaded?: boolean;
  uploadedBy?: string;
}

export interface AwardCategory {
  id: string;
  title: string;
  shortTitle: string;
  firstPrize: string;
  secondPrize: string;
  thirdPrize: string;
  criteria: string;
  iconType: 'designer' | 'model' | 'collection' | 'costume' | 'rising';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  targetScreen?: ScreenId;
}

export const INITIAL_PARTICIPANTS: Participant[] = [
  {
    id: 'selina',
    name: 'Selina Siddiqui',
    category: 'Model',
    image: '/assets/extracted/p-selina.jpg',
    podiumImage: '/assets/extracted/results-winner-1.jpg',
    age: 22,
    height: '5.8 ft',
    city: 'New Delhi, India',
    email: 'selina@example.com',
    quote: "Fashion is not just about clothes, it's a way of expressing yourself.",
    about:
      'I am Selina Siddiqui, a passionate model and fashion enthusiast. I believe in creativity, elegance and excellence in fashion.',
    votes: 12500,
    likes: 4820,
    gallery: [
      '/assets/extracted/profile-gal-1.jpg',
      '/assets/extracted/profile-gal-2.jpg',
      '/assets/extracted/profile-gal-3.jpg',
    ],
    certId: 'CD-2026-001',
    certificateIssued: true,
    certificateLocation: 'New Delhi, India',
    certificatePhoto: '/assets/extracted/cert-portrait.jpg',
  },
  {
    id: 'aahana',
    name: 'Aahana Sharma',
    category: 'Fashion',
    image: '/assets/extracted/p-aahana.jpg',
    podiumImage: '/assets/extracted/results-winner-2.jpg',
    age: 23,
    height: '5.7 ft',
    city: 'Mumbai, India',
    email: 'aahana@couturedor.com',
    quote: 'Grace is the only beauty that never fades on or off the runway.',
    about:
      'Aahana Sharma blends contemporary haute couture sensibilities with classic Indian silhouettes across editorial shoots and global runways.',
    votes: 9800,
    likes: 3940,
    gallery: [
      '/assets/extracted/gallery-1.jpg',
      '/assets/extracted/gallery-2.jpg',
      '/assets/extracted/profile-gal-2.jpg',
    ],
    certId: 'CD-2026-002',
  },
  {
    id: 'diya',
    name: 'Diya Mehta',
    category: 'Model',
    image: '/assets/extracted/p-diya.jpg',
    podiumImage: '/assets/extracted/results-winner-3.jpg',
    age: 21,
    height: '5.9 ft',
    city: 'Jaipur, India',
    email: 'diya@couturedor.com',
    quote: 'Every walk down the runway tells a story of confidence and craft.',
    about:
      'Known for her poised stage presence and expressive editorial look, Diya Mehta brings royal heritage elegance to modern couture.',
    votes: 7500,
    likes: 3120,
    gallery: [
      '/assets/extracted/gallery-5.jpg',
      '/assets/extracted/gallery-2.jpg',
      '/assets/extracted/profile-gal-3.jpg',
    ],
    certId: 'CD-2026-003',
  },
  {
    id: 'rohan',
    name: 'Rohan Verma',
    category: 'Designer',
    image: '/assets/extracted/p-rohan.jpg',
    age: 26,
    height: '6.0 ft',
    city: 'New Delhi, India',
    email: 'rohan@couturedor.com',
    quote: 'Tailoring is architecture designed for the human silhouette.',
    about:
      'Rohan Verma creates sharp, sculptural eveningwear combining metallic embroidery with timeless black-tie precision.',
    votes: 4200,
    likes: 2180,
    gallery: [
      '/assets/extracted/gallery-3.jpg',
      '/assets/extracted/gallery-4.jpg',
      '/assets/extracted/gallery-6.jpg',
    ],
    certId: 'CD-2026-004',
  },
  {
    id: 'ananya',
    name: 'Ananya Khan',
    category: 'Designer',
    image: '/assets/extracted/p-ananya.jpg',
    age: 24,
    height: '5.6 ft',
    city: 'Lucknow, India',
    email: 'ananya@couturedor.com',
    quote: 'Intricate handcraft transforms silk into wearable poetry.',
    about:
      'Specializing in bespoke bridal and red-carpet couture, Ananya Khan reimagines heritage embroidery for a new generation.',
    votes: 2900,
    likes: 1890,
    gallery: [
      '/assets/extracted/gallery-4.jpg',
      '/assets/extracted/gallery-1.jpg',
      '/assets/extracted/gallery-5.jpg',
    ],
    certId: 'CD-2026-005',
  },
  {
    id: 'arjun',
    name: 'Arjun Malhotra',
    category: 'Model',
    image: '/assets/extracted/p-arjun.jpg',
    age: 25,
    height: '6.1 ft',
    city: 'Chandigarh, India',
    email: 'arjun@couturedor.com',
    quote: 'Confidence is the finest accessory anyone can ever wear.',
    about:
      'Runway model and luxury menswear ambassador featured in leading national fashion weeks and international lookbooks.',
    votes: 2450,
    likes: 1520,
    gallery: [
      '/assets/extracted/gallery-3.jpg',
      '/assets/extracted/gallery-6.jpg',
      '/assets/extracted/p-arjun.jpg',
    ],
    certId: 'CD-2026-006',
  },
];

export const JURY_MEMBERS: JuryMember[] = [
  {
    id: 'j1',
    name: 'Selina Siddiqui',
    role: 'Fashion Icon & Model',
    image: '/assets/extracted/jury-selina.jpg',
    experience: '10+ Years in Couture',
    bio: 'International runway icon mentoring emerging talent on stage presence, editorial poise, and global fashion standards.',
  },
  {
    id: 'j2',
    name: 'Rohit Verma',
    role: 'Fashion Designer',
    image: '/assets/extracted/jury-rohit.jpg',
    experience: '14+ Seasons Showcased',
    bio: 'Celebrated couturier known for opulent gold-and-obsidian eveningwear and precision tailoring across Delhi and Milan.',
  },
  {
    id: 'j3',
    name: 'Diana Mehta',
    role: 'Fashion Stylist',
    image: '/assets/extracted/jury-diana.jpg',
    experience: '9+ Years Celebrity Styling',
    bio: 'Lead red-carpet stylist curating iconic award-show silhouettes and high-fashion magazine editorials.',
  },
  {
    id: 'j4',
    name: 'Arjun Malhotra',
    role: 'Creative Director',
    image: '/assets/extracted/jury-arjun.jpg',
    experience: '22+ Years in Luxury Houses',
    bio: 'Veteran creative director evaluating collection storytelling, visual cohesion, and artistic innovation.',
  },
  {
    id: 'j5',
    name: 'Ananya Khan',
    role: 'Designer & Educator',
    image: '/assets/extracted/jury-ananya.jpg',
    experience: '12+ Years Academy Lead',
    bio: 'Senior mentor at international design institutes championing textile craftsmanship and sustainable couture.',
  },
  {
    id: 'j6',
    name: 'Vikram Sethi',
    role: 'Fashion Journalist',
    image: '/assets/extracted/jury-vikram.jpg',
    experience: '15+ Years Editorial Critic',
    bio: 'Contributing fashion editor covering global runway weeks, rising designer stars, and cultural luxury trends.',
  },
];

export const SPONSORS: SponsorItem[] = [
  {
    id: 's1',
    name: 'IFDA',
    tier: 'Title Sponsor',
    logo: '/assets/extracted/sp-ifda.jpg',
    description: 'International Fashion Design Academy empowering next-generation couture designers worldwide.',
  },
  {
    id: 's2',
    name: 'La Maison',
    tier: 'Fashion Partner',
    logo: '/assets/extracted/sp-lamaison.jpg',
    description: 'Premier runway platform hosting curated luxury fashion weeks across major capitals.',
  },
  {
    id: 's3',
    name: 'NEWS VIEWS',
    tier: 'Media Partner',
    logo: '/assets/extracted/sp-newsviews.jpg',
    description: 'Official broadcast and digital media network delivering global event coverage.',
  },
  {
    id: 's4',
    name: 'NextGen Fits',
    tier: 'Fashion Brand Partner',
    logo: '/assets/extracted/sp-nextgen.jpg',
    description: 'Contemporary luxury apparel house bridging bespoke tailoring with modern silhouettes.',
  },
  {
    id: 's5',
    name: 'EngLady',
    tier: 'Lifestyle Partner',
    logo: '/assets/extracted/sp-englady.jpg',
    description: 'Curated lifestyle and elegance destination celebrating fashion, style, and individuality.',
  },
  {
    id: 's6',
    name: 'MusicFrame Studio',
    tier: 'Entertainment Partner',
    logo: '/assets/extracted/sp-musicframe.jpg',
    description: 'Bespoke runway soundscapes, live stage direction, and gala show production.',
  },
  {
    id: 's7',
    name: 'Velvet Voice Studio',
    tier: 'Audio Partner',
    logo: '/assets/extracted/sp-velvet.jpg',
    description: 'Crystal-clear acoustic engineering and voice production for Couture D\'Or showcases.',
  },
  {
    id: 's8',
    name: 'Saimora Tech',
    tier: 'Digital Partner',
    logo: '/assets/extracted/sp-saimora.jpg',
    description: 'Powering digital ticketing, live audience voting, and verified QR certificate systems.',
  },
  {
    id: 's9',
    name: 'Couture Journal',
    tier: 'Magazine Partner',
    logo: '/assets/extracted/sp-journal.jpg',
    description: 'Leading editorial fashion publication spotlighting winners and featured collections.',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g1',
    title: 'Obsidian Sequined Gown Finale',
    category: 'Fashion',
    image: '/assets/extracted/gallery-1.jpg',
    date: '26 Apr 2026',
    photographer: 'Couture Studio',
  },
  {
    id: 'g2',
    title: 'Grand Finale Golden Walk',
    category: 'Models',
    image: '/assets/extracted/gallery-2.jpg',
    date: '26 Apr 2026',
    photographer: 'Riya Kapoor Lens',
  },
  {
    id: 'g3',
    title: 'Royal Velvet Embroidered Tuxedo',
    category: 'Designers',
    image: '/assets/extracted/gallery-3.jpg',
    date: '25 Apr 2026',
    photographer: 'Studio Noir',
  },
  {
    id: 'g4',
    title: 'Atelier Sketching Session',
    category: 'Designers',
    image: '/assets/extracted/gallery-4.jpg',
    date: '24 Apr 2026',
    photographer: 'Couture Archive',
  },
  {
    id: 'g5',
    title: 'Couture D\'Or Crowned Winner',
    category: 'Models',
    image: '/assets/extracted/gallery-5.jpg',
    date: '26 Apr 2026',
    photographer: 'Prestige Media',
  },
  {
    id: 'g6',
    title: 'Main Runway Stage & Lighting',
    category: 'Events',
    image: '/assets/extracted/gallery-6.jpg',
    date: '25 Apr 2026',
    photographer: 'Events Live',
  },
];

export const VIDEOS: VideoItem[] = [
  {
    id: 'v1',
    title: "Couture D'Or Fashion Show 2026",
    category: 'Fashion Show',
    thumbnail: '/assets/extracted/video-1.jpg',
    duration: '05:42',
    date: '26 Apr 2026',
    views: '48.2K',
    description: 'Full runway highlights from the glittering grand finale showcasing our top international models and couturiers.',
  },
  {
    id: 'v2',
    title: 'Grand Opening Ceremony',
    category: 'Event Highlights',
    thumbnail: '/assets/extracted/video-2.jpg',
    duration: '03:18',
    date: '26 Apr 2026',
    views: '31.7K',
    description: 'Experience the breathtaking stage reveal, dramatic spotlight choreography, and opening keynote in New Delhi.',
  },
  {
    id: 'v3',
    title: 'Glamour Moments',
    category: 'Event Highlights',
    thumbnail: '/assets/extracted/video-3.jpg',
    duration: '04:27',
    date: '25 Apr 2026',
    views: '27.4K',
    description: 'Red-carpet arrivals, tiara portraits, and unforgettable backstage celebration moments with the finalists.',
  },
  {
    id: 'v4',
    title: 'Designer Collection Showcase',
    category: 'Fashion Show',
    thumbnail: '/assets/extracted/video-4.jpg',
    duration: '06:15',
    date: '25 Apr 2026',
    views: '39.5K',
    description: 'An exclusive close-up walk through bespoke gowns, metallic drapery, and signature hand-embellished silhouettes.',
  },
  {
    id: 'v5',
    title: 'Award Ceremony',
    category: 'Event Highlights',
    thumbnail: '/assets/extracted/video-5.jpg',
    duration: '03:52',
    date: '26 Apr 2026',
    views: '54.1K',
    description: 'The emotional crowning ceremony honoring winners across Best Model, Designer, Collection, and Rising Star.',
  },
  {
    id: 'v6',
    title: 'Backstage Exclusive',
    category: 'Behind The Scenes',
    thumbnail: '/assets/extracted/video-6.jpg',
    duration: '02:39',
    date: '25 Apr 2026',
    views: '22.8K',
    description: 'Step behind the velvet curtain for hair, luxury makeup artistry, final fittings, and pre-show adrenaline.',
  },
];

export const AWARD_CATEGORIES: AwardCategory[] = [
  {
    id: 'best-designer',
    title: 'Best Fashion Designer',
    shortTitle: 'Best Fashion Designer',
    firstPrize: '$5,000 USD',
    secondPrize: '$2,000 USD',
    thirdPrize: '$1,000 USD',
    criteria: 'Awarded for original silhouette craftsmanship, luxury finish, and runway cohesion.',
    iconType: 'designer',
  },
  {
    id: 'best-model',
    title: 'Best Model',
    shortTitle: 'Best Model',
    firstPrize: '$5,000 USD',
    secondPrize: '$2,000 USD',
    thirdPrize: '$1,000 USD',
    criteria: 'Recognizes commanding runway walk, poise, editorial versatility, and audience resonance.',
    iconType: 'model',
  },
  {
    id: 'best-collection',
    title: 'Best Fashion Collection',
    shortTitle: 'Best Fashion Collection',
    firstPrize: '$5,000 USD',
    secondPrize: '$2,000 USD',
    thirdPrize: '$1,000 USD',
    criteria: 'Honors a unified multi-piece couture story demonstrating thematic mastery and innovation.',
    iconType: 'collection',
  },
  {
    id: 'best-costume',
    title: 'Best Costume Designer',
    shortTitle: 'Best Costume Designer',
    firstPrize: '$5,000 USD',
    secondPrize: '$2,000 USD',
    thirdPrize: '$1,000 USD',
    criteria: 'Celebrates theatrical artistry, intricate textile embellishment, and dramatic visual impact.',
    iconType: 'costume',
  },
  {
    id: 'rising-star',
    title: 'Rising Star Of The Event',
    shortTitle: 'Rising Star Of The Event',
    firstPrize: '$5,000 USD',
    secondPrize: '$2,000 USD',
    thirdPrize: '$1,000 USD',
    criteria: 'Presented to the breakout emerging talent displaying exceptional promise and passion.',
    iconType: 'rising',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'f1',
    question: "How to Register for Couture D'Or?",
    answer:
      'Open the Registration Form from the Home banner or Events page, fill in your personal details, choose your category (Model, Fashion Designer, Fashion, Talent, or Others), select your preferred payment option, and complete the ₹1,000 registration fee to receive your instant Participant Pass and Certificate ID.',
  },
  {
    id: 'f2',
    question: 'How to Vote?',
    answer:
      'Navigate to the Voting screen, filter contestants by Fashion, Model, or Designer, and tap "Vote Now" on your favourite participant card. Vote counts and Final Results percentages update immediately in real time.',
  },
  {
    id: 'f3',
    question: 'How to Download Certificate?',
    answer:
      'Go to the Certificate section from Home or the menu drawer. Preview your personalized black-and-gold Certificate of Participation complete with your name, category, QR code, and official seal, then tap Download PNG or Print Certificate.',
  },
  {
    id: 'f4',
    question: 'How to Contact the Organizers?',
    answer:
      'You can reach the Couture D\'Or desk anytime via Email (info@couturedor.com), Call or WhatsApp (+91 7088612003), visit our New Delhi office, or tap "Start Chat" below for instant live chat assistance.',
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    title: 'Live Voting Is Open!',
    message: "Cast your vote for your favourite Couture D'Or 2026 finalist before the countdown ends.",
    time: 'Just now',
    read: false,
    targetScreen: 'voting',
  },
  {
    id: 'n2',
    title: 'Event Dates Confirmed',
    message: 'Join us on 25–26 April 2026 in New Delhi, India for the International Fashion Event.',
    time: '2 hours ago',
    read: true,
    targetScreen: 'events',
  },
];

export function formatVotes(num: number): string {
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}
