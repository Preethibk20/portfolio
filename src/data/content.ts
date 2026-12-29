import type {
  CreatorInfo,
  PortfolioItem,
  RowConfig,
  ViewerProfile,
} from '../types/portfolio';

export const INTRO_STORAGE_KEY = 'preethiplus_intro_seen_v1';

/**
 * Video & thumbnail URLs (Loom, YouTube, or Google Drive embed URLs).
 * Leave empty ("") to render the animated gradient poster fallback.
 */
export const MEDIA_URLS = {
  donateConnectVideo: 'https://www.youtube.com/embed/Ay7QuFB-1Ww',
  donateConnectThumb: '',
  campusHubVideo: 'https://www.youtube.com/embed/fqFoxNmhGRg',
  campusHubThumb: '',
  proposalPilotVideo: 'https://www.loom.com/embed/931aaefe63d74badaa530c20b500392e',
  proposalPilotThumb: '',
  internalTicketingVideo: 'https://www.youtube.com/embed/Zr4c4aUYJCE',
  internalTicketingThumb: '',
  comingSoonIdea1Video: '',
  comingSoonIdea2Video: '',
} as const;

export const CREATOR_INFO: CreatorInfo = {
  brandName: 'PREETHI+',
  brandPrefix: 'PREETHI',
  brandSuffix: '+',
  fullName: 'Preethi',
  headline:
    'Product-minded full-stack developer building and shipping user-focused software end-to-end.',
  degreeLabel: 'Full-Stack Developer · Product Builder',
  location: 'Remote / India',
  email: 'preethibkiran@gmail.com',
  githubUrl: 'https://github.com/Preethibk20',
  linkedinUrl: 'https://www.linkedin.com/in/preethi-b-k-b26905287/',
  resumeUrl: '',
};

export const VIEWER_PROFILES: ViewerProfile[] = [
  {
    id: 'recruiter',
    name: 'Full-Stack Portfolio',
    shortLabel: 'Portfolio',
    greeting: 'Full-Stack Developer · Product Builder',
    landingFocus: 'Shipped full-stack products, architecture, and product mindset',
    heroTagline:
      'Product-minded full-stack developer building and shipping user-focused software end-to-end.',
    featuredProjectId: 'donate-connect',
    accentFrom: '#8B5CF6',
    accentTo: '#6366F1',
    badgeColor: '#A78BFA',
    rowOrder: [
      'featuredProjects',
      'trendingSkills',
      'aboutCreator',
      'continueWatching',
      'behindTheScenes',
      'comingSoon',
    ],
  },
  {
    id: 'developer',
    name: 'Developer',
    shortLabel: 'Developer',
    greeting: 'Full-Stack Stack & Architecture',
    landingFocus: 'Tech stack, system architecture, and shipped projects',
    heroTagline:
      'Spring Boot (Java 21), React, TypeScript, and PostgreSQL — built end-to-end.',
    featuredProjectId: 'donate-connect',
    accentFrom: '#06B6D4',
    accentTo: '#3B82F6',
    badgeColor: '#22D3EE',
    rowOrder: [
      'trendingSkills',
      'featuredProjects',
      'aboutCreator',
      'continueWatching',
      'behindTheScenes',
      'comingSoon',
    ],
  },
  {
    id: 'founder',
    name: 'Founder / Collaborator',
    shortLabel: 'Founder',
    greeting: 'Product & Live Demos',
    landingFocus: 'Live demos, product pitch, and product mindset first',
    heroTagline:
      'Zero-to-one product execution: idea, UX, multi-role workflows, and live URLs ready to click.',
    featuredProjectId: 'campus-hub',
    accentFrom: '#F59E0B',
    accentTo: '#EC4899',
    badgeColor: '#FBBF24',
    rowOrder: [
      'featuredProjects',
      'aboutCreator',
      'trendingSkills',
      'continueWatching',
      'comingSoon',
      'behindTheScenes',
    ],
  },
  {
    id: 'browser',
    name: 'Product Explorer',
    shortLabel: 'Explorer',
    greeting: 'Product Thinking & Engineering',
    landingFocus: 'Product mindset, shipped builds, and engineering craft',
    heroTagline:
      'Exploring user flows, product decisions, and what is shipping next.',
    featuredProjectId: 'proposal-pilot',
    accentFrom: '#10B981',
    accentTo: '#8B5CF6',
    badgeColor: '#34D399',
    rowOrder: [
      'aboutCreator',
      'featuredProjects',
      'trendingSkills',
      'continueWatching',
      'behindTheScenes',
      'comingSoon',
    ],
  },
];

export const PHASE_ONE_CONTENT = {
  introDurationMs: 2500,
  introSubtitle: 'PRODUCT-MINDED FULL-STACK ENGINEERING',
  profilePickerTitle: "Who's watching?",
  profilePickerSubtitle:
    'Pick a lens to tailor the lineup — you can switch profiles anytime.',
  replayIntroLabel: 'Replay Intro',
};

export const BROWSE_COPY = {
  navLinks: [
    { label: 'Home', href: '#hero-billboard' },
    { label: 'Projects', href: '#row-featuredProjects' },
    { label: 'Skills', href: '#row-trendingSkills' },
    { label: 'Debug Logs', href: '#row-behindTheScenes' },
    { label: 'Coming Soon', href: '#row-comingSoon' },
    { label: 'Product', href: '#row-aboutCreator' },
  ],
  heroActions: {
    playDemo: 'Play Demo',
    moreInfo: 'More Info',
    openLiveSite: 'Open Live Site',
    skipIntro: 'Skip Intro',
  },
  modalLabels: {
    cast: 'Cast',
    genres: 'Genres',
    roles: 'Roles',
    episodes: 'Episodes',
    moreLikeThis: 'More Like This',
    openLiveSite: 'Open Live Site',
    viewCode: 'View Code',
    skipIntro: 'Skip Intro',
    introSkipped: 'Intro Skipped',
    videoPlaceholderTitle: 'Interactive Poster',
  },
  remindMe: {
    label: 'Remind me',
    copiedLabel: 'Email copied!',
  },
  search: {
    placeholder: 'Search projects, skills, craft...',
    emptyTitle: 'No matching titles found',
    emptySubtitle:
      'Try searching for React, Spring Boot, DonateConnect, Campus Hub, Proposal Pilot, or Internal Ticketing Tool.',
    clearButton: 'Clear search',
  },
  footerTagline: 'Full-stack projects, demos, and source code by Preethi.',
};

export const DIRECTORS_COMMENTARY = {
  badge: "Easter Egg · Director's Commentary",
  title: 'Behind the Lens: Product & Build Notes',
  personalNote:
    'Building full-stack products solo means working backward from the user flow — clear roles, reliable APIs, clean PostgreSQL models, and shipping live so real edge cases surface fast.',
  productionNotes: [
    {
      label: 'Design Choice',
      text: 'Inspired by streaming UX without cloning any trademarked marks — deep obsidian base (#07070C), electric violet, and amber accents.',
    },
    {
      label: 'Engineering Rule',
      text: 'Zero backend required for this portfolio: all content, embeds, and profile lenses live cleanly in src/data/content.ts.',
    },
    {
      label: 'Live Builds',
      text: 'Campus Hub and DonateConnect are both deployed live so reviewers can click straight into working software.',
    },
  ],
  shortcuts: [
    { keys: '/', action: 'Expand & focus search' },
    { keys: '↑ ↓ ← →', action: 'Move across rows & cards' },
    { keys: 'Enter', action: 'Open focused card' },
    { keys: 'Esc', action: 'Close modal or search' },
    { keys: '?', action: "Toggle Director's Commentary" },
  ],
};

export const NOT_FOUND_COPY = {
  code: '404',
  title: 'Title Not Found in Library',
  description:
    'This route does not exist on PREETHI+. Jump back to the main lineup to pick a profile and explore shipped projects.',
  cta: 'Back to PREETHI+',
};

export const ROW_CONFIGS: RowConfig[] = [
  {
    key: 'continueWatching',
    title: 'Continue Watching',
    subtitle: 'Most recent build in active polish & iteration',
  },
  {
    key: 'featuredProjects',
    title: 'Projects',
    subtitle: 'Web apps I built from scratch — click any card for demos and code',
  },
  {
    key: 'trendingSkills',
    title: 'Tech Stack & Skills',
    subtitle: 'Tools and technologies I work with',
  },
  {
    key: 'behindTheScenes',
    title: 'Behind the Scenes',
    subtitle: '"What broke" debugging stories and production lessons',
  },
  {
    key: 'comingSoon',
    title: 'Coming Soon',
    subtitle: 'Upcoming product trailers — tap Remind me to copy contact email',
  },
  {
    key: 'aboutCreator',
    title: 'Product Mindset',
    subtitle: 'How ideas go from user friction to shipped full-stack software',
  },
];

export const HERO_FEATURED_ID = 'donate-connect';

const DONATE_CONNECT_EPISODES = [
  {
    number: 1,
    title: 'Multi-Role Onboarding & Access Control',
    duration: 'Flow 01',
    description:
      'Separate role capabilities across DONOR, NGO, VOLUNTEER, CORPORATE, and ADMIN accounts.',
  },
  {
    number: 2,
    title: 'Donation Listing & NGO Matching',
    duration: 'Flow 02',
    description:
      'Donors and corporate contributors publish donations while NGOs claim and coordinate fulfillment.',
  },
  {
    number: 3,
    title: 'Volunteer Dispatch & Delivery Tracking',
    duration: 'Flow 03',
    description:
      'Structured pickup and transit state tracking connecting volunteers with active NGO deliveries.',
  },
  {
    number: 4,
    title: 'OTP Proof of Delivery',
    duration: 'Flow 04',
    description:
      'One-time passcode verification checkpoint to confirm handoff completion reliably.',
  },
];

const CAMPUS_HUB_EPISODES = [
  {
    number: 1,
    title: 'Skill Discovery & Campus Feed',
    duration: 'Flow 01',
    description:
      'Students browse peer-offered skills across technical, creative, and academic subjects.',
  },
  {
    number: 2,
    title: 'Peer Skill Exchange Matching',
    duration: 'Flow 02',
    description:
      'Mutual skill-swap workflows built specifically for campus student communities.',
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  // Featured Projects (ordered: Campus Hub -> Proposal Pilot -> DonateConnect -> Internal Ticketing Tool)
  {
    id: 'campus-hub',
    rowKey: 'featuredProjects',
    kind: 'project',
    title: 'Campus Hub',
    subtitle: 'Campus Student Skill Exchange Marketplace',
    logline:
      'Skill exchange marketplace for campus students to share and swap practical skills with peers.',
    matchBadge: 'React + Vercel',
    yearOrStatus: 'Live on Vercel',
    tags: ['React', 'Marketplace', 'Student Platform'],
    genres: ['Full-Stack', 'Marketplace', 'EdTech'],
    cast: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://campus-hub-final.vercel.app/',
    codeUrl: 'https://github.com/Preethibk20/campus_hub_final',
    demoUrl:
      'https://drive.google.com/file/d/12zzRxIQ0b2NrrYO3eKCpSYxDd_RrxQLx/view?usp=sharing',
    demoLabel: 'Product Demo',
    explainerUrl:
      'https://www.instagram.com/reel/DYeML0xJPrs/?gwpx=MXJma3hhejhyZ3Yxdw==',
    explainerLabel: 'Explainer Reel',
    videoUrl: MEDIA_URLS.campusHubVideo,
    thumbnailUrl: MEDIA_URLS.campusHubThumb,
    gradientFrom: '#0E7490',
    gradientVia: '#1D4ED8',
    gradientTo: '#090910',
    accentLabel: '01 · LIVE',
    episodesSubtitle: 'Key product flows built solo',
    episodes: CAMPUS_HUB_EPISODES,
    relatedIds: ['proposal-pilot', 'donate-connect', 'skill-react'],
  },
  {
    id: 'proposal-pilot',
    rowKey: 'featuredProjects',
    kind: 'project',
    title: 'Proposal Pilot',
    subtitle: 'Freelancer Proposal & Client Workflow App',
    logline:
      'Web app for freelancers to put together proposals and manage client workflows.',
    matchBadge: 'Freelancer Tool',
    yearOrStatus: 'Loom Demo · GitHub',
    tags: ['Freelancers', 'Full-Stack', 'Workflow'],
    genres: ['Full-Stack', 'Product', 'Freelance Tools'],
    cast: ['Full-Stack Web Application'],
    codeUrl: 'https://github.com/Preethibk20/proposal-pilot',
    videoUrl: MEDIA_URLS.proposalPilotVideo,
    thumbnailUrl: MEDIA_URLS.proposalPilotThumb,
    gradientFrom: '#78350F',
    gradientVia: '#3B0764',
    gradientTo: '#090910',
    accentLabel: '02 · DEMO',
    episodesSubtitle: 'Project overview',
    episodes: [
      {
        number: 1,
        title: 'Freelancer Proposal Workflow',
        duration: 'Overview',
        description:
          'Watch the Loom walkthrough above or inspect the full source code via View Code.',
      },
    ],
    relatedIds: ['campus-hub', 'donate-connect', 'internal-ticketing-tool'],
  },
  {
    id: 'donate-connect',
    rowKey: 'featuredProjects',
    kind: 'project',
    title: 'DonateConnect',
    subtitle: '5-Role Donation & Delivery Platform',
    logline:
      'Platform connecting donors and NGOs with delivery tracking and OTP proof of delivery.',
    matchBadge: 'Java 21 + React',
    yearOrStatus: 'Live on Vercel',
    tags: ['Spring Boot (Java 21)', 'React', 'TypeScript', 'PostgreSQL'],
    genres: ['Full-Stack', 'Social Impact', 'Multi-Role System'],
    cast: ['Spring Boot (Java 21)', 'React', 'TypeScript', 'PostgreSQL'],
    roles: ['DONOR', 'NGO', 'VOLUNTEER', 'CORPORATE', 'ADMIN'],
    liveUrl: 'https://donate-connect-nu.vercel.app/',
    codeUrl: 'https://github.com/Preethibk20/donate_connect',
    videoUrl: MEDIA_URLS.donateConnectVideo,
    thumbnailUrl: MEDIA_URLS.donateConnectThumb,
    gradientFrom: '#6D28D9',
    gradientVia: '#312E81',
    gradientTo: '#090910',
    accentLabel: '03 · LIVE',
    episodesSubtitle: 'Key product flows built solo',
    episodes: DONATE_CONNECT_EPISODES,
    relatedIds: ['campus-hub', 'skill-spring-boot', 'skill-postgresql'],
  },
  {
    id: 'internal-ticketing-tool',
    rowKey: 'featuredProjects',
    kind: 'project',
    title: 'Internal Ticketing Tool',
    subtitle: 'Internal Issue & Support Tracker',
    logline:
      'Internal ticketing app built to track requests, manage ticket status, and close out issues.',
    matchBadge: 'Internal App',
    yearOrStatus: 'YouTube Demo · GitHub',
    tags: ['Ticketing', 'Internal Tool', 'Workflow'],
    genres: ['Full-Stack', 'Internal Tools', 'Productivity'],
    cast: ['Full-Stack Web Application'],
    codeUrl: 'https://github.com/Preethibk20/internal_ticketing_tool',
    videoUrl: MEDIA_URLS.internalTicketingVideo,
    thumbnailUrl: MEDIA_URLS.internalTicketingThumb,
    gradientFrom: '#B45309',
    gradientVia: '#1E293B',
    gradientTo: '#090910',
    accentLabel: '04 · DEMO',
    episodesSubtitle: 'Core capabilities',
    episodes: [
      {
        number: 1,
        title: 'Ticket Creation & Triage',
        duration: 'Flow 01',
        description:
          'Structured ticket submission and tracking workflow designed for internal teams.',
      },
      {
        number: 2,
        title: 'Status & Resolution Tracking',
        duration: 'Flow 02',
        description:
          'Clear lifecycle states to keep open issues organized through completion.',
      },
    ],
    relatedIds: ['campus-hub', 'proposal-pilot', 'donate-connect'],
  },

  // c. Trending Skills
  {
    id: 'skill-react',
    rowKey: 'trendingSkills',
    kind: 'skill',
    title: 'React',
    subtitle: 'Interactive UI & State Architecture',
    logline:
      'Component-driven SPAs, role-based dashboards, responsive flows, and accessible client experiences.',
    matchBadge: 'Core Frontend',
    yearOrStatus: 'Shipped in Production',
    tags: ['Hooks', 'Component Design', 'SPA'],
    genres: ['Frontend', 'UI Engineering'],
    cast: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    videoUrl: '',
    thumbnailUrl: '',
    gradientFrom: '#0284C7',
    gradientVia: '#0F172A',
    gradientTo: '#090910',
    accentLabel: '#1 IN FRONTEND',
    episodesSubtitle: 'Where this skill ships',
    episodes: [
      {
        number: 1,
        title: 'DonateConnect Role Dashboards',
        duration: 'Applied',
        description: 'Tailored views and flows across 5 distinct user roles.',
      },
      {
        number: 2,
        title: 'Campus Hub Marketplace UI',
        duration: 'Applied',
        description: 'Responsive campus skill discovery and exchange experience.',
      },
    ],
    relatedIds: ['skill-typescript', 'campus-hub', 'donate-connect'],
  },
  {
    id: 'skill-spring-boot',
    rowKey: 'trendingSkills',
    kind: 'skill',
    title: 'Spring Boot',
    subtitle: 'Java 21 Backend Services & REST APIs',
    logline:
      'Role-based authorization, transactional workflows, and clean REST API design powering DonateConnect.',
    matchBadge: 'Core Backend',
    yearOrStatus: 'Java 21',
    tags: ['Java 21', 'REST APIs', 'RBAC'],
    genres: ['Backend', 'API Architecture'],
    cast: ['Java 21', 'Spring Boot', 'PostgreSQL'],
    videoUrl: '',
    thumbnailUrl: '',
    gradientFrom: '#15803D',
    gradientVia: '#064E3B',
    gradientTo: '#090910',
    accentLabel: '#2 IN BACKEND',
    episodesSubtitle: 'Where this skill ships',
    episodes: [
      {
        number: 1,
        title: '5-Role Backend Architecture',
        duration: 'Applied',
        description: 'DONOR, NGO, VOLUNTEER, CORPORATE, and ADMIN endpoint authorization.',
      },
      {
        number: 2,
        title: 'Delivery Tracking & OTP Verification',
        duration: 'Applied',
        description: 'Server-side state transitions and OTP proof-of-delivery validation.',
      },
    ],
    relatedIds: ['skill-postgresql', 'donate-connect', 'skill-debugging'],
  },
  {
    id: 'skill-postgresql',
    rowKey: 'trendingSkills',
    kind: 'skill',
    title: 'PostgreSQL',
    subtitle: 'Relational Modeling & Data Integrity',
    logline:
      'Normalized schemas for multi-role entities, delivery state transitions, and OTP verification records.',
    matchBadge: 'Core Data',
    yearOrStatus: 'Relational DB',
    tags: ['Schema Design', 'SQL', 'Constraints'],
    genres: ['Database', 'Data Modeling'],
    cast: ['PostgreSQL', 'SQL', 'Spring Boot'],
    videoUrl: '',
    thumbnailUrl: '',
    gradientFrom: '#1D4ED8',
    gradientVia: '#1E1B4B',
    gradientTo: '#090910',
    accentLabel: '#3 IN DATA',
    episodesSubtitle: 'Where this skill ships',
    episodes: [
      {
        number: 1,
        title: 'DonateConnect Relational Schema',
        duration: 'Applied',
        description: 'Modeled users, roles, donation claims, volunteer dispatches, and OTP proofs.',
      },
    ],
    relatedIds: ['skill-spring-boot', 'donate-connect', 'skill-debugging'],
  },
  {
    id: 'skill-typescript',
    rowKey: 'trendingSkills',
    kind: 'skill',
    title: 'TypeScript',
    subtitle: 'End-to-End Type Safety',
    logline:
      'Strict interfaces for API contracts, multi-role UI states, and refactor-safe frontend codebases.',
    matchBadge: 'Daily Driver',
    yearOrStatus: 'Strict Mode',
    tags: ['Strict Types', 'DX', 'Interfaces'],
    genres: ['Language', 'Frontend'],
    cast: ['TypeScript', 'React', 'Vite'],
    videoUrl: '',
    thumbnailUrl: '',
    gradientFrom: '#2563EB',
    gradientVia: '#1E293B',
    gradientTo: '#090910',
    accentLabel: '#4 IN LANGUAGE',
    episodesSubtitle: 'Where this skill ships',
    episodes: [
      {
        number: 1,
        title: 'DonateConnect & PREETHI+',
        duration: 'Applied',
        description: 'Typed component props, API models, and single-source content schemas.',
      },
    ],
    relatedIds: ['skill-react', 'donate-connect', 'skill-deployment'],
  },
  {
    id: 'skill-deployment',
    rowKey: 'trendingSkills',
    kind: 'skill',
    title: 'Deployment',
    subtitle: 'Shipping Solo to Live URLs',
    logline:
      'Environment configuration, CORS, production builds, and continuous deployment workflows on Vercel and cloud hosts.',
    matchBadge: 'Shipped Live',
    yearOrStatus: 'CI / Hosting',
    tags: ['Vercel', 'Env Config', 'Production'],
    genres: ['DevOps', 'Shipping'],
    cast: ['Vercel', 'Git', 'Environment Variables'],
    videoUrl: '',
    thumbnailUrl: '',
    gradientFrom: '#7C3AED',
    gradientVia: '#2E1065',
    gradientTo: '#090910',
    accentLabel: '#5 IN SHIPPING',
    episodesSubtitle: 'Where this skill ships',
    episodes: [
      {
        number: 1,
        title: 'Live Production Deployments',
        duration: 'Applied',
        description: 'Shipped both Campus Hub and DonateConnect to public Vercel URLs.',
      },
    ],
    relatedIds: ['donate-connect', 'campus-hub', 'skill-debugging'],
  },
  {
    id: 'skill-debugging',
    rowKey: 'trendingSkills',
    kind: 'skill',
    title: 'Debugging',
    subtitle: 'Root-Cause Investigation Across the Stack',
    logline:
      'Tracing issues from browser network tabs through Spring Boot controllers and PostgreSQL queries until fixed.',
    matchBadge: 'Battle-Tested',
    yearOrStatus: 'Full-Stack',
    tags: ['Network Traces', 'Logs', 'SQL Queries'],
    genres: ['Engineering Craft', 'Problem Solving'],
    cast: ['DevTools', 'Server Logs', 'SQL'],
    videoUrl: '',
    thumbnailUrl: '',
    gradientFrom: '#B45309',
    gradientVia: '#451A03',
    gradientTo: '#090910',
    accentLabel: '#6 IN CRAFT',
    episodesSubtitle: 'Debugging workflow',
    episodes: [
      {
        number: 1,
        title: 'Reproduce → Isolate → Verify',
        duration: 'Method',
        description:
          'Narrowing failure surfaces across client state, HTTP payloads, backend services, and DB constraints.',
      },
    ],
    relatedIds: ['skill-spring-boot', 'skill-postgresql', 'skill-deployment'],
  },
];
