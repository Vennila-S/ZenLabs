/** Course hero visuals — training & services sections */
export const trackCourseImages = {
  frontend: "/images/tracks/frontend.png",
  backend: "/images/tracks/backend.png",
  fullstack: "/images/tracks/fullstack.png",
  mobile: "/images/tracks/mobile-app.png",
  iot: "/images/tracks/iot.png",
  ai: "/images/tracks/ai-integration.png",
} as const;
export const locationPhotos = [
  {
    src: "/images/location/office-exterior-day.jpg",
    alt: "Zenlabs office building exterior — daytime",
    caption: "Office exterior",
  },
  {
    src: "/images/location/office-exterior-gate.jpg",
    alt: "Zenlabs office entrance with gate",
    caption: "Main entrance",
  },
  {
    src: "/images/location/office-signboard.jpg",
    alt: "ZenDev signboard at Sithaiyankottai",
    caption: "Campus signboard",
  },
  {
    src: "/images/location/office-interior-1.jpg",
    alt: "Zenlabs training lab interior",
    caption: "Training lab",
  },
  {
    src: "/images/location/office-interior-2.jpg",
    alt: "Zenlabs workstation area",
    caption: "Workstations",
  },
] as const;

/** Site-specific visuals (not from brochure PDF). */
export const siteImages = {
  logo: "/images/site/zenlabs-logo.png",
  benefitsOutcomes: "/images/site/benefits-career-outcomes.png",
} as const;

export const brochureContact = {
  website: "www.zenlabs.org.in",
  phone: "+91 84383 60740",
  phoneHref: "tel:+918438360740",
  parentCompany: "ZenDev Software Technologies",
} as const;

export const brochureAbout = {
  headline: "Engineers Are Made By Shipping. Not By Watching.",
  intro:
    "Zenlabs is industry-led engineering training built inside a real software company. No dummy projects. No recorded-video shortcuts. Just real code, real teams, and a real career outcome.",
  quote:
    "Learning to fish is a great way to guarantee a lifetime of dinners.",
  beliefs: [
    "Engineers are made through practice, not lectures",
    "Code review is the most powerful learning tool ever invented",
    "Every student should deploy to production before they graduate",
    "Mentorship from practitioners beats teaching from academics",
  ],
} as const;

export const brochureCompare = {
  headline: "Why Choose Zenlabs",
  subhead: "The Difference Is In The Workflow",
  tagline: "A Certificate Is a PDF. A Portfolio Is a Career.",
  description:
    "We're not a bootcamp charging a markup to teach syntax. We're an IT firm building our own talent pipeline — and inviting you to train inside it. Real GitHub repos, real PRs, real CI/CD, real environments.",
  outcome:
    "Leave with a GitHub full of commits, live deployed URLs for interviews, and a performance-based recommendation from industry leads — not a document filed away.",
  rows: [
    { label: "Projects", typical: "Dummy / Tutorial", zenlabs: "Live Production" },
    { label: "Feedback", typical: "Automated Tests", zenlabs: "Senior Code Reviews" },
    { label: "Workflow", typical: "Solo / Self-Paced", zenlabs: "Agile Team Sprints" },
    { label: "Cost", typical: 'High "Bootcamp" Markup', zenlabs: "Industry-Led Pricing" },
    { label: "Outcome", typical: "A Certificate PDF", zenlabs: "A Deployed Portfolio" },
  ],
} as const;

export const brochureTracks = [
  {
    id: "frontend",
    label: "Modern Front-End Developer",
    stack: "React.js · Next.js · Tailwind CSS · TypeScript · Figma · GitHub",
    focus: "UX & Performance",
    outcome: "Pixel-perfect, production-grade UI",
    duration: "16 weeks",
    level: "Beginner → Job-ready",
    modules: [
      "Component architecture & design systems",
      "Next.js App Router, SSR & routing",
      "Accessibility, Core Web Vitals & perf",
      "API integration & state management",
    ],
    highlights: [
      "Figma-to-code workflow",
      "Live UI code reviews",
      "Deploy portfolio to production",
    ],
    icon: "monitor" as const,
  },
  {
    id: "backend",
    label: "Scalable Back-End Developer",
    stack: "Node.js · PostgreSQL · MongoDB · AWS · Docker · JWT",
    focus: "Security, Speed, Multi-Tenancy",
    outcome: "A real-time, production API engine",
    duration: "18 weeks",
    level: "Intermediate → Production API",
    modules: [
      "REST & real-time API design",
      "Auth, RBAC & secure sessions",
      "Database modeling & migrations",
      "Docker, AWS deploy & observability",
    ],
    highlights: [
      "Multi-tenant architecture labs",
      "Load & security testing",
      "CI/CD pipeline setup",
    ],
    icon: "server" as const,
  },
  {
    id: "fullstack",
    label: "Full-Stack Developer",
    stack: "JS/TS · React/Next.js · Node/Express · AWS · GitHub Actions · Jest",
    focus: "Full-Stack Engineering + Deployment",
    outcome: "A fully deployed, production-ready platform",
    duration: "24 weeks",
    level: "Complete product builder",
    modules: [
      "End-to-end feature delivery",
      "Testing: unit, integration & E2E",
      "GitHub Actions & cloud deployment",
      "Agile sprints inside a real team",
    ],
    highlights: [
      "Ship a full product capstone",
      "Senior engineer mentorship",
      "Interview-ready portfolio",
    ],
    icon: "layers" as const,
  },
  {
    id: "mobile",
    label: "Mobile App Developer",
    stack: "React Native · Flutter · Firebase · Expo · Android Studio · Xcode",
    focus: "Cross-Platform Development & UX",
    outcome: "A published iOS and Android app",
    duration: "20 weeks",
    level: "Cross-platform mobile",
    modules: [
      "React Native & Flutter foundations",
      "Native modules & device APIs",
      "Firebase auth, push & analytics",
      "Store submission & release flow",
    ],
    highlights: [
      "Build for iOS & Android",
      "Offline-first patterns",
      "App Store / Play Store prep",
    ],
    icon: "smartphone" as const,
  },
] as const;

export const brochureServicesMeta = {
  stats: [
    { value: "4", label: "Career tracks" },
    { value: "16–24", label: "Week programs" },
    { value: "100%", label: "Hands-on code" },
    { value: "40+", label: "Hiring partners" },
  ],
  introExtra:
    "Every track runs inside ZenDev's engineering workflow — real repos, real PRs, and mentor feedback on every commit. Pick a path below to see stack, modules, and the portfolio outcome you'll ship.",
} as const;

export const brochureBenefits = [
  "A verified GitHub portfolio of real, deployed work",
  "Direct code review experience from senior engineers",
  "Hands-on Agile sprint and CI/CD exposure",
  "An embedded internship inside a real engineering team",
  "Placement support across 40+ hiring partners",
  "A tuition-refund guarantee if you don't get placed in 90 days",
] as const;

export const brochureInternshipNote =
  "All internship tracks include senior code review, Agile sprint exposure, and a verified portfolio outcome — plus guided AI tools usage and practical AI integration throughout the learning journey.";

export const brochureCapstoneNote =
  "Each track ends in a mentor-reviewed Capstone: a real system, deployed end-to-end.";
