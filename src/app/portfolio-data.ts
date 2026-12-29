export type ProjectCategory = 'All' | 'Full-Stack' | 'E-commerce' | 'Enterprise';

export type ProjectTypeOption =
  | 'Web App'
  | 'E-commerce'
  | 'Website'
  | 'API / Backend'
  | 'UI/UX Design'
  | 'Other';

export interface TechGroup {
  name: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  shortTitle: string;
  type: string;
  category: Exclude<ProjectCategory, 'All'>;
  summary: string;
  description: string;
  challenge: string;
  contribution: string;
  outcome: string;
  primaryTech: string[];
  highlights: string[];
  deliveredHighlights: string[];
  technologyGroups: TechGroup[];
  futureScope?: string[];
  preview: 'parking' | 'flex' | 'crm';
  /** Optional real screenshots for the case-study carousel (put files in public/images/). */
  galleryImages?: { src: string; alt: string; caption: string }[];
  liveUrl: string;
  linkLabel: string;
  linkBadge: string;
  linkNote: string;
  inquiryType: ProjectTypeOption;
}

export interface GuaranteeItem {
  icon: 'clock' | 'shield' | 'check' | 'sparkles';
  title: string;
  description: string;
}

export interface GitHubRepoSummary {
  name: string;
  description: string;
  language: string | null;
  htmlUrl: string;
  updatedLabel: string;
  stars: number;
}

export interface ServiceItem {
  index: string;
  icon: 'code' | 'cart' | 'database' | 'palette';
  name: string;
  description: string;
  deliverables: string[];
  projectType: ProjectTypeOption;
}

export interface ProcessStep {
  number: string;
  icon: 'compass' | 'layers' | 'code' | 'rocket';
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface AudienceItem {
  icon: 'globe' | 'cart' | 'code';
  title: string;
  description: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ProofStat {
  value: string;
  label: string;
}

export const PORTFOLIO_CONFIG = {
  /** Drop a real headshot into public/images/profile.jpg and set '/images/profile.jpg' here. */
  profilePhotoUrl: '',
  /** Drop your CV PDF into public/resume.pdf and set '/resume.pdf' here to show a Download CV button. */
  resumeUrl: '',
  /** Optional: Paste your Cal.com or Calendly scheduling URL to show a "Book a 15-min call" button. */
  bookingUrl: '',
  /**
   * Optional: Paste a Formspree / Web3Forms / FastAPI POST endpoint URL to enable direct server submission.
   * When empty, the form validates inputs and provides one-click Gmail, WhatsApp, Copy, and mailto actions.
   */
  formEndpoint: '',
  /** GitHub username used for the optional live activity strip. Set '' to disable fetching. */
  githubUsername: 'nandhakumar-ramadoss',
} as const;

export const PROFILE = {
  name: 'Nandhakumar R',
  initials: 'NR',
  shortRole: 'Full-Stack Software Engineer',
  availability: 'Available for freelance projects',
  responseTime: 'Replies within 24 hrs',
  timezone: 'IST (UTC+5:30)',
  location: 'Tamil Nadu, India · Remote Worldwide',
  linkedin: 'https://www.linkedin.com/in/nandhakumar-r-254970265/',
  github: 'https://github.com/nandhakumar-ramadoss',
  phone: '+91 9025758346',
  phoneLink: 'tel:+919025758346',
  whatsappLink:
    'https://wa.me/919025758346?text=Hi%20Nandhakumar%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.',
  email: 'nandhu.rk01007@gmail.com',
  coreStack: ['Angular', 'Python', 'FastAPI', 'PostgreSQL', 'Figma'],
  education: {
    degree: 'Bachelor of Engineering (B.E.) in Computer Science and Engineering',
    institution: 'Government College of Engineering, Bodinayakanur',
    university: 'Anna University',
  },
  intro:
    'I design and build responsive web applications, e-commerce platforms, and Python FastAPI backends — combining clean UI/UX with reliable engineering so your users love every click.',
  about: [
    'Hi, I’m Nandhakumar — a Computer Science and Engineering graduate and full-stack Software Engineer focused on turning business ideas into clean, dependable web products.',
    'From customer-facing e-commerce stores in Angular to operational dashboards powered by Python, FastAPI, and PostgreSQL, I handle both the user experience and the backend logic so your project feels cohesive from day one.',
    'Clients work directly with me — clear requirements, honest timelines, regular progress previews, and mobile-first code you can easily grow later.',
  ],
};

export const PROOF_STATS: ProofStat[] = [
  { value: '3+', label: 'Shipped web platforms' },
  { value: 'Full-Stack', label: 'Angular · Python · FastAPI' },
  { value: 'Mobile-First', label: 'Responsive & accessible UI' },
  { value: 'B.E. CSE', label: 'Anna University graduate' },
];

export const AUDIENCE_ITEMS: AudienceItem[] = [
  {
    icon: 'globe',
    title: 'Local businesses going online',
    description: 'Fast, mobile-first websites that turn visitors into WhatsApp & email inquiries.',
  },
  {
    icon: 'cart',
    title: 'E-commerce & custom print shops',
    description: 'Clean product catalogs, quote flows, carts, and easy ordering on phones.',
  },
  {
    icon: 'code',
    title: 'Startups & ops teams',
    description: 'Custom Angular dashboards, FastAPI backends, and SQL workflows built to scale.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    icon: 'code',
    name: 'Custom Web Applications',
    description:
      'Interactive dashboards, admin panels, and Angular applications tailored to simplify real operational workflows.',
    deliverables: [
      'Responsive Angular frontend',
      'Clean state & form workflows',
      'Role-ready UI architecture',
    ],
    projectType: 'Web App',
  },
  {
    index: '02',
    icon: 'cart',
    name: 'E-commerce & Business Websites',
    description:
      'Modern online stores and landing pages built for clarity, fast loading, and effortless mobile browsing.',
    deliverables: [
      'Product catalog & cart flows',
      'SEO & social preview setup',
      'Mobile-first conversion layout',
    ],
    projectType: 'E-commerce',
  },
  {
    index: '03',
    icon: 'database',
    name: 'REST APIs & Database Systems',
    description:
      'Structured Python & FastAPI backends with validation, authentication, and reliable SQL data persistence.',
    deliverables: [
      'FastAPI endpoints & docs',
      'PostgreSQL / SQL modeling',
      'Validation & error handling',
    ],
    projectType: 'API / Backend',
  },
  {
    index: '04',
    icon: 'palette',
    name: 'UI/UX Design to Production Code',
    description:
      'Thoughtful wireframes and interface designs shaped in Figma, then shipped as crisp, accessible code.',
    deliverables: [
      'User flows & Figma mockups',
      'Consistent design tokens',
      'Cross-device responsiveness',
    ],
    projectType: 'UI/UX Design',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'parking-management-system',
    index: '01',
    name: 'Parking Management System',
    shortTitle: 'Parking Ops Dashboard',
    type: 'Parking Operations',
    category: 'Full-Stack',
    summary:
      'Full-stack vehicle entry/exit and slot tracking system with live occupancy stats, automatic fee calculation, and validation.',
    description:
      'A full-stack parking operations application that tracks vehicle registrations, entry and exit sessions, slot availability, charges, and parking history through a REST API.',
    challenge:
      'Manual entry logs lead to double-booked slots, missed check-outs, and calculation errors during busy hours.',
    contribution:
      'Developed FastAPI backend APIs and CRUD operations for vehicles and parking slots, integrated PostgreSQL via SQLAlchemy, and built the responsive dashboard and entry/exit workflows.',
    outcome:
      'Streamlined vehicle tracking and slot management with duplicate-session prevention and occupied-slot validation.',
    primaryTech: ['Python', 'FastAPI', 'PostgreSQL', 'JavaScript', 'HTML5 / CSS3'],
    deliveredHighlights: [
      'Live slot occupancy & dashboard stats',
      'Automated duration & fee calculation',
      'Duplicate-session & slot validation',
    ],
    highlights: [
      'Vehicle & owner records',
      'Check-in & check-out workflows',
      'Live slot occupancy',
      'Duration & fee calculation',
      'Parking history ledger',
      'Dashboard statistics',
      'Duplicate-session prevention',
      'Occupied-slot validation',
    ],
    technologyGroups: [
      {
        name: 'Frontend',
        items: ['HTML5', 'CSS3', 'JavaScript', 'Fetch API', 'entry-exit.js'],
      },
      {
        name: 'Backend & Data',
        items: ['Python', 'FastAPI', 'Uvicorn', 'PostgreSQL', 'SQLAlchemy', 'psycopg'],
      },
      {
        name: 'API Docs & Config',
        items: ['Swagger UI', 'ReDoc', 'python-dotenv'],
      },
      {
        name: 'Deployment',
        items: ['Git', 'GitHub', 'Render'],
      },
    ],
    preview: 'parking',
    liveUrl: 'https://parking-management-system-1-q72b.onrender.com/',
    linkLabel: 'View live demo',
    linkBadge: 'Live · Free Tier',
    linkNote: 'Hosted on Render free tier — initial wake-up may take ~30 seconds.',
    inquiryType: 'Web App',
  },
  {
    id: 'pr-digital-flex-ecommerce',
    index: '02',
    name: 'E-commerce Experience — PR Digital & Flex',
    shortTitle: 'PR Digital & Flex Store',
    type: 'E-commerce Platform',
    category: 'E-commerce',
    summary:
      'Bilingual (English & Tamil) storefront and admin platform for flex-printing, wedding cards, and custom-design orders.',
    description:
      'A full-stack e-commerce and catalog platform for flex-printing, wedding, and custom-design products, featuring customer shopping flows, custom quotes, and an admin management system.',
    challenge:
      'Custom print businesses need more than a static gallery — buyers want clear categories, local language support, quote requests, and smooth order tracking.',
    contribution:
      'Built responsive Angular pages, product listings, and reusable UI components; also contributed to Python FastAPI backend development, authentication, and order management.',
    outcome:
      'Delivered a responsive shopping experience with theme switching, bilingual English/Tamil support, PWA readiness, and integrated order workflows.',
    primaryTech: ['Angular', 'Python', 'FastAPI', 'JavaScript', 'PWA'],
    deliveredHighlights: [
      'English & Tamil bilingual UI',
      'Catalog, cart, wishlist & custom quotes',
      'Dark / light themes & admin reports',
    ],
    highlights: [
      'Product catalog & categories',
      'Image galleries & custom quotes',
      'Cart & wishlist',
      'Customer accounts & addresses',
      'Orders, tracking & payments',
      'Admin dashboard & sales reports',
      'English & Tamil support',
      'Dark, light & system themes',
      'PWA & server-side rendering',
    ],
    technologyGroups: [
      {
        name: 'Frontend',
        items: ['Angular', 'HTML', 'CSS', 'JavaScript', 'PWA & SSR'],
      },
      {
        name: 'Backend & Flows',
        items: ['Python', 'FastAPI', 'Authentication', 'Order management'],
      },
    ],
    futureScope: [
      'Planned persistent database integration with PostgreSQL & MongoDB.',
    ],
    preview: 'flex',
    liveUrl: 'https://prdigitalflex.netlify.app/',
    linkLabel: 'Visit live store',
    linkBadge: 'Live App',
    linkNote: 'Deployed on Netlify — responsive across desktop and mobile.',
    inquiryType: 'E-commerce',
  },
  {
    id: 'mycare-crm',
    index: '03',
    name: 'MyCare CRM',
    shortTitle: 'MyCare NDIS CRM',
    type: 'NDIS Healthcare Platform',
    category: 'Enterprise',
    summary:
      'Enterprise healthcare CRM uniting participant plans, shift scheduling, e-signature documents, and mobile GPS attendance.',
    description:
      'A full-stack NDIS management platform for Australian healthcare and disability service organisations, combining MyCareCRM, DocuCare, and a support-worker mobile app to coordinate people, shifts, documents, and compliance.',
    challenge:
      'Care organisations juggle strict compliance, participant documentation, onboarding, and shift schedules across both office admins and field support workers.',
    contribution:
      'Contributed to web application development and maintenance; refined UI/UX flows, tested participant onboarding and DocuCare document generation, and verified fixes for UI and functional issues.',
    outcome:
      'Improved usability, document presentation, and overall workflow reliability across onboarding and compliance screens.',
    primaryTech: ['Web UI/UX', 'QA & Verification', 'Document Workflows', 'CRM'],
    deliveredHighlights: [
      'Participant plans, goals & care notes',
      'DocuCare templates, e-signatures & audit trails',
      'Shift calendars & NDIS compliance flows',
    ],
    highlights: [
      'Participant plans, goals & care notes',
      'Employee onboarding & qualifications',
      'Bookings, schedules & shift calendar',
      'DocuCare templates & e-signatures',
      'Document audit trails',
      'Mobile GPS attendance & shift tools',
      'Care notes & document access',
      'NDIS compliance workflows',
    ],
    technologyGroups: [
      {
        name: 'Focus Areas',
        items: [
          'Web application UI/UX refinement',
          'Participant onboarding flows',
          'DocuCare template & document verification',
          'Functional testing & issue resolution',
        ],
      },
      {
        name: 'Platform Modules',
        items: [
          'MyCareCRM core',
          'DocuCare e-signatures',
          'Support-worker mobile app',
        ],
      },
    ],
    preview: 'crm',
    liveUrl: 'https://uat.mycarecrm.com.au/',
    linkLabel: 'Open UAT preview',
    linkBadge: 'UAT · Login Required',
    linkNote: 'Client environment requires login — message me for a walkthrough.',
    inquiryType: 'Web App',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    icon: 'compass',
    title: 'Discovery & Goals',
    description:
      'A quick chat or call to understand your idea, target users, required features, and success criteria.',
  },
  {
    number: '02',
    icon: 'layers',
    title: 'Scope & Design',
    description:
      'I share a clear timeline, honest quote, and Figma wireframes so we align on layout before writing code.',
  },
  {
    number: '03',
    icon: 'code',
    title: 'Build & Updates',
    description:
      'Development happens in clear milestones with live preview links so you can review on desktop and phone.',
  },
  {
    number: '04',
    icon: 'rocket',
    title: 'Launch & Support',
    description:
      'Deployment, responsive & performance checks, clean handover, and ongoing help when you need updates.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend',
    items: ['HTML5', 'CSS3', 'JavaScript', 'Angular', 'Responsive UI'],
  },
  {
    category: 'Backend & APIs',
    items: ['Python', 'FastAPI', 'REST APIs', 'Authentication', 'Uvicorn'],
  },
  {
    category: 'Database',
    items: ['PostgreSQL', 'SQL', 'SQLAlchemy'],
  },
  {
    category: 'Design & Tools',
    items: ['Figma UI/UX', 'Canva', 'Git & GitHub', 'Render / Netlify'],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How do we get started on a project?',
    answer:
      'Send a short summary via the contact form, email, or WhatsApp. I’ll reply within 24 hours with a few quick questions or suggest a brief call to map out scope, timeline, and budget.',
  },
  {
    question: 'How long does a typical website or web app take?',
    answer:
      'A responsive business website or landing page usually takes 1–2 weeks. Custom Angular web apps, e-commerce stores, or API-backed dashboards typically take 3–6 weeks depending on features.',
  },
  {
    question: 'Do you work fixed-price or hourly?',
    answer:
      'Most client projects work best with a clear fixed-price quote divided into milestones so there are no surprises. For ongoing maintenance or UI tweaks, hourly or monthly arrangements work too.',
  },
  {
    question: 'Will my site work smoothly on phones and tablets?',
    answer:
      'Yes. Every interface is built mobile-first and tested across phone, tablet, and desktop breakpoints, with accessible contrast, clean keyboard navigation, and fast load times.',
  },
  {
    question: 'Do you provide support after launch?',
    answer:
      'Absolutely. After launch I help resolve any post-release fixes, walk you through how everything works, and remain available for future features, updates, or maintenance.',
  },
];

export const PROJECT_TYPE_OPTIONS: ProjectTypeOption[] = [
  'Web App',
  'E-commerce',
  'Website',
  'API / Backend',
  'UI/UX Design',
  'Other',
];

export const TIMELINE_OPTIONS = [
  'As soon as possible',
  '1–2 weeks',
  '1 month',
  '2+ months / Flexible',
] as const;

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Full-Stack',
  'E-commerce',
  'Enterprise',
];

export const GUARANTEES: GuaranteeItem[] = [
  {
    icon: 'clock',
    title: 'Free 15-min discovery call',
    description: 'Align on goals, scope, and timeline before you spend anything.',
  },
  {
    icon: 'shield',
    title: 'Milestone-based payments',
    description: 'Pay in clear stages as you review live preview links.',
  },
  {
    icon: 'check',
    title: 'Mobile-first responsive QA',
    description: 'Tested cleanly across phones, tablets, and desktop screens.',
  },
  {
    icon: 'sparkles',
    title: '30-day post-launch support',
    description: 'Fast bug fixes and handover guidance after your site goes live.',
  },
];
