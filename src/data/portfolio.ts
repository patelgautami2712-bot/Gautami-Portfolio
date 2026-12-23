export type RoutePath =
  | '/'
  | '/experiments'
  | '/about'
  | '/case-studies/bringing-clarity-to-construction'
  | '/case-studies/a-smarter-way-to-navigate-bus-travel'
  | '/case-studies/making-upi-spending-easier-to-track';

export interface ProjectSummary {
  id: 'kuro' | 'easebus' | 'cifer';
  slug: RoutePath;
  client: string;
  year: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  role: string;
  timeline: string;
  team: string;
  platform: string;
}

export interface ExperimentItem {
  id: string;
  title: string;
  category: string;
  image: string;
  aspectClass?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  logo: string;
}

/**
 * Paste your public Google Drive PDF share link here to open your resume in
 * Google Drive's native PDF viewer (in a new tab).
 * Accepts any standard share URL (e.g. /file/d/FILE_ID/view?usp=sharing).
 * While empty, falls back to the local PDF copy.
 */
export const RESUME_GOOGLE_DRIVE_URL = '';

const FALLBACK_RESUME_URL = '/assets/GAUTAMI_PATEL_RESUME.pdf';

function resolveResumeUrl(driveUrl: string): string {
  const trimmed = driveUrl.trim();
  if (!trimmed) return FALLBACK_RESUME_URL;

  const fileIdMatch =
    trimmed.match(/\/file\/d\/([^/?#]+)/) ??
    trimmed.match(/[?&]id=([^&#]+)/);

  if (fileIdMatch?.[1]) {
    return `https://drive.google.com/file/d/${fileIdMatch[1]}/view`;
  }

  return trimmed;
}

export const PORTFOLIO_PROFILE = {
  name: 'Gautami Patel',
  tagline:
    'Product Designer focused on strategy, functional design, and meaningful digital experiences.',
  email: 'patelgautami2712@gmail.com',
  phone: '+91 7219365148',
  resumeUrl: resolveResumeUrl(RESUME_GOOGLE_DRIVE_URL),
  linkedinUrl: 'https://www.linkedin.com/in/gautamipatel15',
  behanceUrl: 'https://www.behance.net/gautamipatel',
  dinoImage: '/assets/idS5Yr4b5z00LifiOgtvkIaX3bw.png',
  dinoAlt: 'Chrome Dino Game: Pixel T-Rex Run',
  footerAvatar: '/assets/aistudio/Cartoon_Dinosaur_Study_Setup_f7669e77.png',
  aboutPortrait: '/assets/xboRebVEijNoDzQFqtKRq6Oeus.jpeg',
};

export const PROJECTS: ProjectSummary[] = [
  {
    id: 'cifer',
    slug: '/case-studies/making-upi-spending-easier-to-track',
    client: 'Cifer',
    year: '2025',
    title: 'Making UPI Spending Easier to Track',
    summary:
      'A user-centred financial dashboard that transforms everyday UPI transactions into clear spending insights, budgets, and savings goals.',
    image: '/assets/vtoLzoof8clD5IRmLbuu1uV2O8.png',
    imageAlt: 'Cifer financial dashboard for UPI spending showcase',
    role: 'UI/UX Designer',
    timeline: '2 weeks',
    team: '3 Designers',
    platform: 'Figma',
  },
  {
    id: 'easebus',
    slug: '/case-studies/a-smarter-way-to-navigate-bus-travel',
    client: 'EaseBus',
    year: '2025',
    title: "A journey that should be simple, shouldn't feel complicated.",
    summary:
      'A self-service bus-stop kiosk experience bringing live bus tracking, route discovery, and accessible ticket booking together.',
    image: '/assets/7iyS7FMM6H43qmEL1zxW0RhKUH4.png',
    imageAlt: 'EaseBus self-service bus-stop kiosk interface showcase',
    role: 'UI/UX Designer',
    timeline: '6 weeks',
    team: 'Me',
    platform: 'Kiosk',
  },
  {
    id: 'kuro',
    slug: '/case-studies/bringing-clarity-to-construction',
    client: 'Client Project - KURO',
    year: '2026',
    title: 'Bringing Clarity to Construction',
    summary:
      'A client project where I designed KURO’s website from the ground up, making its projects, services and process easier to explore.',
    image: '/assets/3YkeFHLXF3b6gLfT2dZJc0JM8.png',
    imageAlt: 'KURO custom construction website showcase',
    role: 'UI/UX Design Intern',
    timeline: '2026',
    team: 'Individual Designer + Developers',
    platform: 'Web',
  },
];

export const EXPERIMENTS: ExperimentItem[] = [
  {
    id: 'cultural-poster',
    title: 'Cultural Poster Design',
    category: 'Poster Design',
    image: '/assets/UgZ4ui0Lxr6LTcv0xinFW17hPR0.jpg',
  },
  {
    id: 'photography-1',
    title: 'Photography',
    category: 'Visual Study',
    image: '/assets/jHnaIA1Zj1jj0dTMtxerFu7huc.jpeg',
  },
  {
    id: 'constructivism-poster',
    title: 'Constructivism poster',
    category: 'Poster Design',
    image: '/assets/1woCrrQaHCkMZmFqhNwUGFPlS8s.jpeg',
  },
  {
    id: 'godzilla-poster',
    title: 'Godzilla Movie poster',
    category: 'Poster Design',
    image: '/assets/qStNho2LpfoPNTvkI5eoDrm706Q.jpg',
  },
  {
    id: 'book-design',
    title: 'Concept based Book design',
    category: 'Editorial & Print',
    image: '/assets/HNiMC8g6cEHfwbnxvxaFeBuMdys.png',
  },
  {
    id: '90s-poster',
    title: "90's Inspired Poster",
    category: 'Poster Design',
    image: '/assets/8q3kHPlV3Mem52OEYhVJGb9O9Ww.png',
  },
  {
    id: 'subrasaurus',
    title: 'Subrasaurus',
    category: 'Illustration & Type',
    image: '/assets/2j5nyKmyzV9QHXfGWY5hrNJzQc.jpg',
  },
  {
    id: 'paper-threads',
    title: 'Just paper and threads',
    category: 'Tactile Craft',
    image: '/assets/IaHsqGUgdDBj3wBwtFTFMC1AE.jpg',
  },
  {
    id: 'photography-2',
    title: 'photography',
    category: 'Visual Study',
    image: '/assets/q0JZAmFGOISJu7lhvzIC90OAqA.jpg',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'tecknova',
    role: 'UI/UX Design Intern',
    company: 'Tecknova IT Solutions',
    period: 'Dec 2025 – Aug 2026',
    location: 'Melbourne, Australia (Remote)',
    logo: '/assets/2dwEHDxLnhj1MgZfI9ydEcuzGPs.png',
  },
  {
    id: 'himalayan-berries',
    role: 'Brand Designer',
    company: 'Himalayan Berries',
    period: 'Feb 2026 – Apr 2026',
    location: 'Freelance',
    logo: '/assets/P6bqdoqbfMbUi6vq0MVcUTYIgbo.png',
  },
  {
    id: 'pehchaan',
    role: 'Graphic Design Intern',
    company: 'Pehchaan The Street School',
    period: 'June 2025 – Sept 2025',
    location: 'New Delhi (Remote)',
    logo: '/assets/s6bNgVBv5tY8NdLBM5lRSQyTiYY.png',
  },
];

export interface AboutSlide {
  id: string;
  image: string;
  alt: string;
  caption: string;
  objectPosition: string;
}

export const ABOUT_SLIDES: AboutSlide[] = [
  {
    id: 'this-is-me',
    image: '/assets/xboRebVEijNoDzQFqtKRq6Oeus.jpeg',
    alt: 'Gautami Patel sitting outdoors smiling in a patterned blue jacket',
    caption: 'This is me',
    objectPosition: 'object-[50%_38%]',
  },
  {
    id: 'i-love-dino',
    image: '/assets/9kLH15E9poB8oMNHwNpaGUVC7U.jpeg',
    alt: 'Gautami Patel smiling outdoors with dinosaur sculptures behind her',
    caption: 'i love dino',
    objectPosition: 'object-[50%_35%]',
  },
  {
    id: 'through-my-lens',
    image: '/assets/0szoH52PvaOwinIXnnjjWi4ZT4.jpeg',
    alt: 'Gautami Patel taking a photograph with a Nikon camera in front of embroidered textiles',
    caption: 'through my lens',
    objectPosition: 'object-[50%_38%]',
  },
  {
    id: 'when-things-get-chaotic',
    image: '/assets/yw9uJXeyaoYlqVrJyABsxQuy4.jpeg',
    alt: 'Gautami Patel shaping clay on a pottery wheel',
    caption: 'when things get chaotic',
    objectPosition: 'object-[50%_45%]',
  },
];

export const ABOUT_COPY = {
  heading: 'Hi! A little beyond my design practice.',
  subtitle: 'The interests and experiences that shape my perspective.',
  paragraphs: [
    'RAWRRRRR! Part-time dinosaur enthusiast, full-time curiosity chaser. Usually found clicking abstract and architectural photographs, hunting for unusual angles, shapes, and details.',
    'From pottery, Rogan art, Kathak, and Dabu printing to wood and stone sculpting, I love getting my hands dirty trying different art forms and discovering new ways to make things.',
    'Basically, if it’s interesting, a little weird, or has anything to do with dinosaurs, you have my attention.',
  ],
};

export const KURO_CASE_STUDY = {
  overview: {
    heading: 'A website built around clarity.',
    body: 'KURO is a custom building company centred on trust, detail and craftsmanship. I designed its website from scratch, covering research, information architecture, UI design and responsive layouts, with client feedback and developer collaboration throughout.',
  },
  problem: {
    heading: 'From browsing projects to making an enquiry.',
    body: 'KURO needed a website that made its projects, services and building process easy to explore and understand.',
    pillars: [
      {
        title: 'Navigation',
        description: 'Make important information easy to find.',
      },
      {
        title: 'Project Discovery',
        description: 'Give projects the space to stand out and be explored.',
      },
      {
        title: 'Enquiry Journey',
        description: 'Help potential clients move from exploring KURO to getting in touch.',
      },
    ],
  },
  research: {
    heading: 'Understanding the brand, market and content.',
    cards: [
      {
        number: '01',
        title: 'Brand & Market Understanding',
        body: 'I studied KURO’s positioning, values and client proposition, then reviewed Australian and international building websites to compare how they present projects, organize services and communicate trust.',
      },
      {
        number: '02',
        title: 'Search & Content Insights',
        body: 'I explored relevant search terms and industry terminology to identify what the website needed to communicate. These findings helped shape the sitemap, page headings, service descriptions and project content.',
      },
    ],
    keyInsight:
      'The website needed to bring together strong project imagery and clear information, helping visitors explore KURO’s work, understand its services and find their next step.',
  },
  approach: {
    heading: 'From structure to interface.',
    iaIntro:
      'I structured the website around the information potential clients needed, then revised the hierarchy to create a more logical browsing experience.',
    iaDiagrams: [
      {
        label: 'Initial Information Architecture',
        image: '/assets/2qsL0zlKOdcxOJg0RVcW1Cm4yY.svg',
      },
      {
        label: 'Revised Information Architecture',
        image: '/assets/Y2iSieRXKG3bqMkKJsH90QKfsKc.svg',
      },
    ],
    wireframesIntro:
      'Wireframes helped me test hierarchy, content flow and image-to-text balance before moving into visual design.',
    wireframesImage: '/assets/CMCzk6DjfJW3mMe3sMuAE6w8fH0.png',
    designSystem: [
      { label: 'Grid System', image: '/assets/qXWU4ourLiV4KAh6aYTTDGzTQBA.svg' },
      { label: 'Spacing', image: '/assets/KQNXKqRBH2aEToG9xV0q1FOZyIQ.svg' },
      { label: 'Typography and Colour Palette', image: '/assets/MCXCWpddE1CxlBTxG9Z07pCnQ.svg' },
      { label: 'Components', image: '/assets/G1ELVQ8ieLguJn9wmQoDwQAXzxQ.png' },
    ],
  },
  outcome: {
    heading: 'From Project Discovery to Enquiry',
    images: [
      { src: '/assets/JKLa2Jkw7VYYxWZxdlo93iNT6U4.png', alt: 'KURO project discovery interface' },
      { src: '/assets/ulzS3UVCzenxEtRfKBXAmPnpI.png', alt: 'KURO responsive website final screens' },
    ],
    body: 'The final website brings KURO’s projects, services and process into one connected experience, combining strong imagery, clear information and straightforward paths to enquiry.',
  },
  reflection: {
    heading: 'Design is more than the final interface',
    body: 'Working on KURO taught me to navigate changing client expectations, explore multiple screen variations and make design decisions through feedback. Collaborating with developers helped me understand how layouts, interactions and assets translate into a working website. I learned that good design requires not only visual thinking, but also clear communication, flexibility and an understanding of how the final product will be built.',
    takeaway: 'Design is as much about collaboration and decision-making as it is about the interface.',
  },
};

export const KURO_SHOWCASE_PAGES = [
  {
    id: 'home',
    label: 'Home',
    path: '/',
    description: 'Landing hero, brand philosophy, featured projects, craftsmanship, process, and enquiry.',
    scrolls: {
      desktop: '/assets/aistudio/HOME_PAGE__DESKTOP___2__79c1c8d5.png',
      tablet: '/assets/aistudio/HOME_PAGE__TABLET___2__95261e8d.png',
      mobile: '/assets/aistudio/HOME_PAGE_MOBILE__2__876ee17b.png',
    },
  },
  {
    id: 'about',
    label: 'About',
    path: '/about',
    description: 'Builder heritage, accountability principles, and client confidence story.',
    scrolls: {
      desktop: '/assets/aistudio/ABOUT_US__DESKTOP__228f9963.png',
      tablet: '/assets/aistudio/ABOUT_US__TABLET__924484a0.png',
      mobile: '/assets/aistudio/ABOUT_US__MOBILE___642a44ef.png',
    },
  },
  {
    id: 'projects',
    label: 'Projects',
    path: '/projects',
    description: 'Filterable architectural portfolio grid and Melbourne project locations.',
    scrolls: {
      desktop: '/assets/aistudio/PROJECT__DESKTOP__62a29378.png',
      tablet: '/assets/aistudio/PROJECT_TABLET__8d0aab1b.png',
      mobile: '/assets/aistudio/PROJECT__MOBILE___215236c1.png',
    },
  },
  {
    id: 'project-detail',
    label: 'Project Detail',
    path: '/projects/toorak-house',
    description: 'In-depth residence brief, materials palette, highlights, and enquiry prompt.',
    scrolls: {
      desktop: '/assets/aistudio/PROJECT_DETAIL__DESKTOP__1_8de9539a.png',
      tablet: '/assets/aistudio/PROJECT_DETAIL__TABLET__cae2de4e.png',
      mobile: '/assets/aistudio/PROJECT_DETAIL_MOBILE_ee4086c6.png',
    },
  },
  {
    id: 'services',
    label: 'Services',
    path: '/services',
    description: 'Custom homes, renovations, extensions, and pre-contract capabilities.',
    scrolls: {
      desktop: '/assets/aistudio/SERVICES__DESKTOP__810c09c7.png',
    },
  },
  {
    id: 'process',
    label: 'Process',
    path: '/process',
    description: 'Step-by-step client journey from consultation through handover.',
    scrolls: {
      desktop: '/assets/aistudio/PROCESS__DESKTOP__01b9447b.png',
    },
  },
  {
    id: 'contact',
    label: 'Contact',
    path: '/contact',
    description: 'Enquiry form, consultation intake, and frequently asked questions.',
    scrolls: {
      desktop: '/assets/aistudio/CONTACT__DESKTOP__288c532d.png',
    },
  },
];

export const EASEBUS_CASE_STUDY = {
  overview: {
    heading: 'Bringing clarity to the daily commute',
    paragraphs: [
      'Public transport becomes harder to navigate when commuters lack clear information about where their bus is, when it will arrive, or how to plan their journey.',
      'EaseBus explores how a self-service bus-stop kiosk can bridge this information gap, bringing live bus tracking, route discovery, and ticket booking into one accessible experience - without making a personal smartphone the starting point.',
    ],
  },
  problem: {
    heading: 'What needed to be solved?',
    body: 'Commuters often lack clear, reliable information about bus arrivals, routes and delays at bus stops. This uncertainty can make waiting stressful, complicate travel decisions and create additional barriers for unfamiliar and accessibility-dependent users.',
    processDiagram: '/assets/67qrkxrdNe2Lm15ZDMHqU56S7Ws.svg',
    challenges: [
      {
        title: 'Uncertainty',
        description: 'Commuters cannot easily tell when their bus will arrive or whether it is delayed.',
      },
      {
        title: 'Route Confusion',
        description:
          'Finding the correct route, stop or connection can be difficult, especially for unfamiliar travellers.',
      },
      {
        title: 'Accessibility',
        description:
          'Information must work for users with different language preferences, reading abilities and accessibility needs.',
      },
      {
        title: 'Access',
        description:
          'Not everyone wants to download an app or depend on a personal smartphone to find essential bus information.',
      },
    ],
    designQuestion:
      'How might I help commuters make confident travel decisions through an accessible, easy-to-use bus-stop information system?',
  },
  research: {
    heading: 'What did I learn before designing?',
    quantitativeDiagram: '/assets/G7qJoNz2mNO7joUWghEenCeU.svg',
    qualitativeDiagram: '/assets/sIIdb93Xz4yxgo59hK4MFmP0.svg',
    keyInsight: 'Perceived waiting time is longer when information is missing.',
    whatIFound:
      'The opportunity was not simply to display bus timings, but to make transit information easy to find, understand and act on. Commuters needed a clear source of information that supported both quick decisions and more detailed journey planning.',
    detailedResearchUrl:
      'https://drive.google.com/file/d/1RMJeNmbAzAxEvRh-msyKAqVKFEidr62Y/view?usp=drive_link',
  },
  approach: {
    heading: 'How did I turn research into an experience?',
    principles: [
      { number: '01', title: 'Inform', description: 'Prioritise arrival times and bus status.' },
      {
        number: '02',
        title: 'Guide',
        description: 'Make routes, stops and destinations easier to understand.',
      },
      {
        number: '03',
        title: 'Include',
        description: 'Support language selection, audio and readable text.',
      },
      {
        number: '04',
        title: 'Connect',
        description: 'Let users continue on their phone when useful.',
      },
    ],
    iaImage: '/assets/s3VlGp7CwhNqWbeVH5DOGQPMM.svg',
    wireframesImage: '/assets/4XVBWWCvvWn6qUJG6QqER8hevU.png',
    designSystemImage: '/assets/t7IVWsIqvapBJxEpZ1cp1PkisRs.png',
  },
  outcome: {
    heading: 'What did I create?',
    intro:
      'Each interaction was designed to make bus information easier to understand, journeys easier to continue, and ticket booking more straightforward.',
    highlights: [
      {
        title: 'Live vs. Scheduled',
        description: 'Helps commuters distinguish current updates from planned timings.',
      },
      {
        title: 'Send to Phone',
        description: 'Extends the tracking experience beyond the kiosk.',
      },
      {
        title: 'Accessibility First',
        description: 'Makes the interface adaptable to different user needs from the start.',
      },
      {
        title: 'Booking Confirmation',
        description: 'Provides a clear, accessible digital ticket after payment.',
      },
    ],
    finalImage: '/assets/nzEITjbhCNFksqTeOc0ZQO6j1uE.png',
  },
  reflection: {
    heading: 'Designing for Clarity & Confidence',
    body: 'EaseBus taught me to turn research insights into practical design decisions. I learned to simplify complex information, prioritise accessibility, and design around real-world user needs and context.',
  },
};

export const CIFER_CASE_STUDY = {
  overview: {
    heading: 'What is CIFER, and what did I do?',
    body: 'CIFER is a UI/UX project exploring how everyday UPI spending can become easier to understand through a structured, intuitive financial dashboard.',
  },
  problem: {
    heading: "Spending Is Easy. Tracking It Isn't.",
    body: 'Frequent UPI payments make spending effortless, but understanding where the money goes is not.',
    pillars: [
      { title: 'Scattered data', description: 'Transactions lack a clear overview.' },
      { title: 'Manual effort', description: 'Expense logging is tedious.' },
      { title: 'Poor awareness', description: 'Spending limits are hard to maintain.' },
    ],
  },
  research: {
    heading: 'What did I learn before designing?',
    primaryPoints: [
      'Examined everyday UPI usage habits and where transaction visibility breaks down.',
      'Explored how users track recurring micro-payments, merchant categories, and monthly limits.',
      'Identified friction in manual expense logging and fragmented bank or app statements.',
    ],
    secondaryPoints: [
      'Reviewed personal finance trackers and UPI payment apps for spending breakdown patterns.',
      'Compared how dashboards surface budgets, cash-flow trends, and savings goals.',
      'Evaluated visual hierarchy patterns that make financial snapshots quick to scan.',
    ],
    themes: [
      'Users want automatic categorization instead of manual data entry.',
      'Visual spending summaries help turn raw transaction logs into clear decisions.',
      'Budget thresholds and savings progress work best when surfaced next to daily habits.',
      'Financial clarity depends on scannable hierarchy, not dense spreadsheets.',
    ],
    takeaway:
      'The opportunity was to transform everyday UPI logs into clear, actionable spending insights—helping users build awareness effortlessly.',
    detailedResearchUrl:
      'https://drive.google.com/file/d/1yU0tNBINw96PGl2nOQ6QuLT02a51m2vX/view?usp=drive_link',
  },
  approach: {
    heading: 'From Insights to Interaction',
    iaImage: '/assets/v6PLNdb6wN6Lmqt9GYBNwbcF8Sw.png',
    wireframesImage: '/assets/OIx0dty3z5KLxJQBKV7guKF5l0.png',
    designSystemImage: '/assets/uzvOtKfwEuCBoKlEnxAUiGC28.png',
  },
  outcome: {
    heading: 'A Clearer View of Personal Finances',
    features: [
      'Financial overview at a glance.',
      'Categorised transaction history.',
      'Visual spending analytics.',
      'Budget and savings progress.',
      'Smart, actionable spending insights.',
      'Income and cash-flow tracking.',
    ],
    finalImage: '/assets/CCnRIltkxF6gNqEFIo9C4B8u03o.png',
    prototypeUrl:
      'https://www.figma.com/proto/xXLeF61jHz7LXFXKUJNHYI/Cifer-Portfolio?node-id=1-764&p=f&viewport=40%2C116%2C0.15&t=t3bHVmyAeYA8RTtj-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A2773&page-id=0%3A1',
    prototypeEmbedUrl:
      'https://embed.figma.com/proto/xXLeF61jHz7LXFXKUJNHYI/Cifer-Portfolio?node-id=1-764&p=f&viewport=40%2C116%2C0.15&t=t3bHVmyAeYA8RTtj-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A2773&page-id=0%3A1&embed-host=share&footer=false',
  },
  reflection: {
    heading: 'Designing for Awareness, Not Just Tracking',
    body: 'This project highlighted that financial information becomes useful when users can understand it quickly and connect it to everyday decisions. I learned to translate research findings into feature priorities, simplify complex information through visual hierarchy, and design beyond displaying data towards supporting more informed spending habits.',
  },
};
