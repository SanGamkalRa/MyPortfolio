/**
 * Everything on the site comes from this file.
 * Edit here, save, and the page updates. No other file needs touching.
 */

export const profile = {
  name: "Sangam Kumar",
  role: "Full stack developer",
  location: "Hamilton, New Zealand",
  availability: "Post-study work visa, valid 3 years. Full NZ work rights.",
  intro:
    "I build web and mobile products in React, React Native, TypeScript and Node. Most of my work has been ERP systems and the internal tools that businesses actually run on: stock and sales platforms, job scheduling for field technicians, and a merchant portal for a digital receipt product here in Hamilton.",
  email: "kalrametoo143@gmail.com",
  phone: "+64 20 455 0886",
  phoneHref: "+64204550886",
  github: "https://github.com/SanGamkalRa",
  githubLabel: "github.com/SanGamkalRa",
  linkedin: "https://www.linkedin.com/in/sangam-kumar-b8412718b",
  linkedinLabel: "linkedin.com/in/sangam-kumar",
  // Put your PDF at public/sangam-kumar-cv.pdf for this link to work.
  cv: "/sangam-kumar-cv.pdf",
};

export const ledger = [
  { value: "4+", label: "years building software" },
  { value: "8", label: "products shipped" },
  { value: "300+", label: "daily users on one platform" },
];

export type Role = {
  title: string;
  company: string;
  location: string;
  dates: string;
  current?: boolean;
  points: string[];
};

export const roles: Role[] = [
  {
  title: "Mobile Application Developer",
  company: "Astute Access",
  location: "Auckland, New Zealand",
  dates: "Nov 2026 — now",
  current: true,
  points: [
    "Develop and maintain mobile applications using Swift and Kotlin, focusing on reliable, user-friendly experiences across iOS and Android.",
    "Work on mobile application features, integrating APIs and handling application data to support core product functionality.",
    "Collaborate with the development team to implement new features, improve application performance, and maintain code quality across the mobile platforms.",
  ],
},
  {
    title: "Full Stack Developer",
    company: "Unyceet",
    location: "Hamilton, New Zealand",
    dates: "Mar 2026 — now",
    current: true,
    points: [
      "Work across the merchant portal front end in React and TypeScript: dashboard, sign-up and login, profile pages and receipt configuration.",
      "Write the backend endpoints behind it with Node and Hono on Cloudflare, mostly merchant data and keeping it in step with the systems we talk to.",
      "Set up the HubSpot integration and the POS terminal and NFC tag workflows. Onboarding a merchant now takes around 30% less time than it did.",
    ],
  },
  {
    title: "Senior Frontend Developer",
    company: "Stantech AI",
    location: "Gurugram, India",
    dates: "Oct 2024 — Mar 2025",
    points: [
      "Worked on stantech.ai, a commercial ERP platform in Next.js and React running 12 modules across Sales, Inventory, Payroll, HR and Production, used by more than 15 businesses.",
      "Built two cross-platform apps alongside it in React Native and React, both for sales and inventory workflows.",
      "Added real-time sync between the sales and inventory modules, which took away a lot of the manual reporting clients were doing by hand.",
    ],
  },
  {
    title: "Senior React Native Developer",
    company: "Vienna Advantage",
    location: "Mohali, India",
    dates: "Jul 2022 — Sep 2024",
    points: [
      "Led a front-end rebuild of four enterprise mobile apps used by around 300 staff. Load times came down by up to 40% on iOS and Android.",
      "Moved state and data fetching to React Query and Redux, which got rid of duplicate API calls and made screens noticeably quicker to respond.",
      "Added offline support with Firebase so field staff could keep working where coverage was patchy without losing what they had entered.",
    ],
  },
  {
    title: "React Native Developer",
    company: "Codetribe Solutions",
    location: "Mohali, India",
    dates: "Apr 2021 — Jul 2022",
    points: [
      "Built and maintained four iOS and Android apps in React Native with Redux-Thunk, working on scheduling, video handling and messaging.",
      "Small team of four on two-week sprints. Reviewed other people's code and helped with QA before each release.",
    ],
  },
];

export type Project = {
  name: string;
  platform: string;
  stack: string[];
  summary: string;
  detail: string;
  link?: string;
};

export const projects: Project[] = [
  {
    name: "Merchant Portal, digital receipt platform",
    platform: "Web",
    stack: ["React", "TypeScript", "Node", "Hono", "Cloudflare", "HubSpot"],
    summary:
      "The merchant-facing side of Unyceet's digital receipt product. Merchants manage their profile, decide how their receipts look, register POS terminals and assign NFC tags to them.",
    detail:
      "I built the frontend components and wrote a share of the backend endpoints and third-party integrations behind onboarding.",
  },
  {
    name: "Sales Team ERP",
    platform: "Android, iOS and web",
    stack: ["React Native", "Next.js", "React", "Redux", "MongoDB", "REST APIs"],
    summary:
      "A sales platform for wholesalers and retailers to track stock, plan sales visits and check in while out in the field.",
    detail:
      "Data syncs in real time through Redux and REST APIs, so managers see visit activity as it happens instead of waiting on end-of-day reports.",
  },
  {
    name: "Service and Maintenance App",
    platform: "Android and iOS",
    stack: [
      "React Native",
      "Firebase",
      "React Query",
      "Google Maps",
      "Google Auth",
    ],
    summary:
      "A field service tool for handing jobs to technicians and following maintenance work while it is underway.",
    detail:
      "Travel timers, job status tracking, push notifications and an offline mode on Firebase, which matters when a site has no signal at all.",
  },
  {
    name: "Vienna Advantage Mobile App",
    platform: "Android and iOS",
    stack: ["React Native", "Redux", "React Query", "Google Auth"],
    summary:
      "A companion app for the Vienna Advantage ERP. Staff check notifications, submit expense claims and look up payroll from their phone.",
    detail:
      "Redux handles state and React Query keeps the data fresh, which cut down the waiting when moving between screens.",
  },
  {
    name: "Student Mental Health Chatbot",
    platform: "Web",
    stack: ["React", "Node", "Express", "AWS EC2", "DynamoDB", "S3"],
    summary:
      "A mental health support site for students, which I led during my studies. Anonymous sign-in, mood tracking, and wellness suggestions based on what a student logs over time.",
    detail:
      "Runs on AWS with EC2, DynamoDB and S3, IAM for access control and CloudWatch for monitoring.",
  },
  {
    name: "AI Resume Analyzer",
    platform: "Web",
    stack: ["React", "Node", "Express", "MongoDB", "OpenAI API", "SQL"],
    summary:
      "Scores a resume against a job ad for ATS readability, keyword coverage and overall match, then points out what is worth changing.",
    detail:
      "Built to help people tailor an application per role rather than sending the same file everywhere.",
  },
  {
    name: "L1NK Appointment Scheduler",
    platform: "Android and iOS",
    stack: ["React Native", "Firebase", "React Query"],
    summary:
      "A booking app with calendar sync, automatic reminders and live availability.",
    detail:
      "Built for small service businesses that were running appointments over the phone and losing track of double bookings.",
  },
  {
    name: "DGuardian Contact Manager",
    platform: "Android and iOS",
    stack: ["React Native", "Firebase", "Socket.IO", "GPS"],
    summary:
      "A communication app with voice calling, instant messaging and live GPS location sharing, for teams working away from an office.",
    detail:
      "Chat runs on Firebase and Socket.IO, which kept messages arriving reliably on a weak connection.",
  },
];

export const skills = [
  {
    group: "Languages",
    items: ["JavaScript", "TypeScript", "HTML", "CSS", "SQL"],
  },
  {
    group: "Frameworks",
    items: [
      "React",
      "React Native",
      "Next.js",
      "Node",
      "Express",
      "Hono",
      "Redux",
      "React Query",
    ],
  },
  {
    group: "Platforms",
    items: [
      "Git",
      "Docker",
      "Firebase",
      "Cloudflare",
      "AWS (EC2, S3, DynamoDB)",
      "MongoDB",
      "Android Studio",
      "Xcode",
    ],
  },
  {
    group: "Delivery",
    items: ["CI/CD", "Jest", "Detox", "REST APIs", "Code review", "Agile"],
  },
];

export const education = [
  {
    qualification: "Master of Information Technology",
    institution: "University of Waikato",
    location: "Hamilton, New Zealand",
    dates: "Jun 2025 — Jun 2026",
  },
  {
    qualification: "Master of Computer Applications",
    institution: "Lovely Professional University",
    location: "Punjab, India",
    dates: "Jun 2020 — Jul 2022",
  },
];

export const nav = [
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];
