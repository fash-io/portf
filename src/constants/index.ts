// export const BLACK = "#f5f3ee";
// export const WHITE = "#0a0a0a";
// export const MID = "#ccc";
export const BLACK = "#0a0a0a";
export const WHITE = "#f5f3ee";
export const WHITE_HOVER = "#f0ede6";
export const BLACK_HOVER = "#1f1f1f";
export const MID = "#888";
export const MIDLIGHT = "#aaa";
export const BORDER = "#ddd";
export const ACCENT = "#6f6f6f";
export const ACCENT2 = "#fdcf06";

export const EMAIL = "favourfasi46@gmail.com";

export const skills = [
  {
    name: "Frontend Development",
    sub: "Building responsive interfaces with React, Next.js, and modern UI systems",
    icons: [0, 1, 2, 3, 4]
  },
  {
    name: "Backend Engineering",
    sub: "Designing scalable APIs, authentication systems, and backend architecture",
    icons: [2, 7, 13, 14]
  },
  {
    name: "UI/UX & Visual Design",
    sub: "Interface design, branding, layouts, typography, and user-centered design thinking",
    icons: [5, 6, 12]
  },
  // {
  //   name: "Graphic & Brand Design",
  //   sub: "Logo design, poster design, visual identity systems, and creative direction",
  // },
  {
    name: "Creative Problem Solving",
    sub: "Structuring scalable applications, APIs, workflows, and technical systems",
    icons: [2, 7, 8, 10, 14,]
  },
  {
    name: "Product Thinking",
    sub: "Combining design, engineering, and product thinking to build practical solutions",
    icons: [15, 16, 11, 9]
  },
];

export const educationData = [
  {
    bg: "BSc",
    label: "Education",
    name: "Babcock\nUniversity",
    detail: ["B.Sc. Computer Science", "Ilishan-Remo, Ogun State", "Nigeria"],
  },
  // {
  //   bg: "CERT",
  //   label: "Training",
  //   name: "Aptech\nTraining",
  //   detail: [
  //     "Professional Technical Training",
  //     "Software Development Track",
  //     "Nigeria",
  //   ],
  // },
  {
    bg: "LAB",
    label: "Experience",
    name: "ABU Tech\nInstructor",
    detail: [
      "Frontend & Programming Tutor",
      "2024 — Jan 2025",
      "Abuja, Nigeria",
    ],
  },

  {
    bg: "FR",
    label: "Work",
    name: "Freelance\nDeveloper",
    detail: [
      "Frontend Development",
      "UI/UX & Brand Design",
      "2025 — Present",
    ],
  },
];

export const projects = [
  {
    num: "01",
    slug: "atelier",
    title: "Atelier",
    kind: "Marketplace · Full-Stack",
    headline:
      "A home for spatial creatives to publish portfolios, post case studies, and get hired.",
    year: "2026",
    role: "Product Design · Full-Stack Engineering",
    cover: "/works/atelier-preview.webp",
    coverType: "photo",
    links: [
      // { label: "Live site", kind: "live", href: "https://atelier-frontend-ruby.vercel.app" },
      { label: "Frontend repo", kind: "repo", href: "https://github.com/fash-io/Atelier-frontend" },
      { label: "Backend repo", kind: "repo", href: "https://github.com/fash-io/Atelier-backend" },
    ],
    stack: {
      Frontend: ["TanStack Start", "React", "TypeScript", "Tailwind"],
      Backend: ["NestJS", "Prisma", "PostgreSQL", "Redis"],
      Infra: ["S3 / ImageKit", "Socket.IO", "Swagger"],
    },
    highlights: [
      "Individual & studio accounts with disciplines, skills, and public bio pages.",
      "Works, projects, and jobs with applications, bookmarks, and collaboration invites.",
      "Real-time messaging and notifications over WebSockets.",
      "Free / Pro / Studio subscription tiers with billing transactions.",
    ],
    backend: {
      label: "Auth & access control",
      body: "Email OTP verification and password reset, bcrypt-hashed credentials, JWT sessions, rate-limited endpoints, Helmet hardening, and admin / moderator / user roles — all enforced on the server.",
    },
  },
  {
    num: "02",
    slug: "desk",
    title: "Desk",
    kind: "CRM · Full-Stack",
    headline:
      "A customer-work platform that turns enquiries into delivered work.",
    year: "2026",
    role: "Product Design · Full-Stack Engineering",
    cover: "/works/desk-today.webp",
    coverType: "app",
    links: [
      // { label: "Live site", kind: "live", href: "https://northstar-desk.vercel.app" },
      { label: "Web repo", kind: "repo", href: "https://github.com/fash-io/desk-web" },
      { label: "API repo", kind: "repo", href: "https://github.com/fash-io/desk-api" },
    ],
    stack: {
      Frontend: ["React 19", "Vite", "TanStack Query", "Tailwind"],
      Backend: ["NestJS", "Prisma", "PostgreSQL", "JWT"],
      Infra: ["S3 Presigned", "NestJS Schedule", "Vitest"],
    },
    highlights: [
      "One-action “Start client” moves lead → customer → deal → first-stage tasks in a single transaction.",
      "Quote → invoice → payment lifecycle with money stored as integer kobo.",
      "Duplicate detection using normalized phone numbers (returns 409 + the existing record).",
      "Role-based workspaces (owner / admin / member) and a focused “Today” next-steps view.",
    ],
    backend: {
      label: "Transactional “Start client”",
      body: "Inside one DB transaction: normalize the phone, return 409 if a customer already exists, convert or create the lead, create the customer and deal, enter the first workflow stage (spawning its tasks), and write timeline entries — all-or-nothing, so a failure leaves nothing half-saved.",
    },
  },
  {
    num: "03",
    slug: "graphic-tees",
    title: "Graphic Tees",
    kind: "E-Commerce · Fashion",
    headline:
      "A bold storefront for original graphic tees and creator-led collections.",
    year: "2026",
    role: "Full-Stack Development · E-Commerce",
    cover: "/works/graphic-tees-preview.webp",
    coverType: "photo",
    links: [
      { label: "Live site", kind: "live", href: "https://graphictees.vercel.app/" },
      { label: "Repository", kind: "repo", href: "https://github.com/fash-io/graphic" },
    ],
    stack: {
      Frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      Backend: ["Drizzle ORM", "PostgreSQL", "Better Auth"],
      Infra: ["AWS S3", "Vercel"],
    },
    highlights: [
      "Four original tee designs presented in a campaign-led storefront.",
      "Product pages, shop and archive experiences with creator profiles.",
      "Responsive shopping flow with a shared bag and checkout.",
      "Creator and collection storytelling integrated throughout the shop.",
    ],
  },
  {
    num: "04",
    slug: "offscript",
    title: "Offscript",
    kind: "Entertainment · Community",
    headline:
      "A discovery space for film and television fans to explore titles and share the conversations around them.",
    year: "2026",
    role: "Product Design · Frontend Engineering",
    cover: "/works/offscript-preview.webp",
    coverType: "photo",
    links: [
      { label: "Repository", kind: "repo", href: "https://github.com/fash-io/offscript-frontend" },
    ],
    stack: {
      Frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      Media: ["Wikipedia REST API", "Wikimedia Commons"],
    },
    highlights: [
      "Editorial discovery canvases for films and television.",
      "Quick views with artwork, summaries, and title details.",
      "Community conversations and lightweight prototype interactions.",
    ],
  },
  // {
  //   num: "05",
  //   slug: "bomas-fashion-house",
  //   title: "Boma's Fashion House",
  //   kind: "E-Commerce · Marketplace",
  //   headline:
  //     "A storefront for Instagram clothing vendors — listings, custom orders, and delivery.",
  //   year: "2024",
  //   role: "Full-Stack Development",
  //   cover: "/works/bfh-desktop.webp",
  //   coverType: "photo",
  //   stack: {
  //     Frontend: ["React", "Tailwind"],
  //     Backend: ["Node.js"],
  //   },
  //   highlights: [
  //     "Vendor storefronts with product listings.",
  //     "Custom order flow and delivery coordination.",
  //     "Escrow-style payment handling.",
  //   ],
  // },
];

const H = [90, 270];
const V = [0, 180];
const TL = [90, 180];
const TR = [270, 180];
const BL = [0, 90];
const BR = [270, 0];
const X = [999, 999];

export const DIGITS = {
  0: [
    [TL, H, H, TR],
    [V, TL, TR, V],
    [V, V, V, V],
    [V, V, V, V],
    [V, BL, BR, V],
    [BL, H, H, BR],
  ],
  1: [
    [X, TL, TR, X],
    [X, V, V, X],
    [X, V, V, X],
    [X, V, V, X],
    [X, V, V, X],
    [X, BL, BR, X],
  ],
  2: [
    [TL, H, H, TR],
    [BL, H, TR, V],
    [TL, H, BR, V],
    [V, TL, H, BR],
    [V, BL, H, TR],
    [BL, H, H, BR],
  ],
  3: [
    [TL, H, H, TR],
    [BL, H, TR, V],
    [TL, H, BR, V],
    [BL, H, TR, V],
    [TL, H, BR, V],
    [BL, H, H, BR],
  ],
  4: [
    [TL, TR, TL, TR],
    [V, V, V, V],
    [V, BL, BR, V],
    [BL, H, TR, V],
    [X, X, V, V],
    [X, X, BL, BR],
  ],
  5: [
    [TL, H, H, TR],
    [V, TL, H, BR],
    [V, BL, H, TR],
    [BL, H, TR, V],
    [TL, H, BR, V],
    [BL, H, H, BR],
  ],
  6: [
    [TL, TR, X, X],
    [V, V, X, X],
    [V, BL, H, TR],
    [V, TL, TR, V],
    [V, BL, BR, V],
    [BL, H, H, BR],
  ],
  7: [
    [TL, H, H, TR],
    [BL, H, TR, V],
    [X, X, V, V],
    [X, X, V, V],
    [X, X, V, V],
    [X, X, BL, BR],
  ],
  8: [
    [TL, H, H, TR],
    [V, TL, TR, V],
    [V, BL, BR, V],
    [V, TL, TR, V],
    [V, BL, BR, V],
    [BL, H, H, BR],
  ],
  9: [
    [TL, H, H, TR],
    [V, TL, TR, V],
    [V, BL, BR, V],
    [BL, H, TR, V],
    [X, X, V, V],
    [X, X, BL, BR],
  ],
};

export const socialLinks = [
  { image: "/icons/github.svg", link: 'https://github.com/fash-io' },
  { image: "/icons/linkedin.png", link: 'https://www.linkedin.com/in/favour-fasipe-1a69b732a/' },
  { image: "/icons/phone.svg", link: 'tel:+2349073165770' },
  { image: "/icons/whatsapp.svg", link: 'https://wa.me/2349073165770' },
  // { image: "/icons/x.svg", link: 'https://x.com/favourfasi48' },
]

// Replace the two drafts below with real quotes (client, teammate, or
// instructor) and drop `draft: true`. The section renders as-is otherwise.
export const testimonials = [
  {
    quote:
      "Working with Favour felt like adding a senior teammate. Clear communication, thoughtful design decisions, and a build that shipped exactly as scoped — no surprises at handoff.",
    name: "Client name",
    role: "Founder · Startup",
    draft: true,
  },
  {
    quote:
      "Asks the right questions before writing a line of code, then moves fast without cutting corners. The result looked better than the mockups and held up under real usage.",
    name: "Client name",
    role: "Product Lead · Agency",
    draft: true,
  },
];

export const navLinks = ["about.tsx", "projects.tsx", "contact.tsx"];


export const tools = [
  {
    title: 'React',
    icon: 'icons/react.svg',
    id: 0
  },
  {
    title: 'Next.js',
    icon: 'icons/nextjs.svg',
    id: 1
  },
  {
    title: 'TypeScript',
    icon: 'icons/typescript.svg',
    id: 2
  },
  {
    title: 'Tailwind CSS',
    icon: 'icons/tailwindcss.svg',
    id: 3
  },
  {
    title: 'GSAP',
    icon: 'icons/gsap.svg',
    id: 4
  },
  {
    title: 'Figma',
    icon: 'icons/figma.svg',
    id: 5
  },
  {
    title: 'Photoshop',
    icon: 'icons/photoshop.svg',
    id: 6
  },
  {
    title: 'Go',
    icon: 'icons/go.svg',
    id: 7
  },
  {
    title: 'ChatGPT',
    icon: 'icons/chatgpt.svg',
    id: 8
  },
  {
    title: 'Claude',
    icon: 'icons/claude.png',
    id: 9
  },
  {
    title: 'Git',
    icon: 'icons/git.svg',
    id: 10
  },
  {
    title: 'GitHub',
    icon: 'icons/github.svg',
    id: 11
  },
  {
    title: 'Illustrator',
    icon: 'icons/illustrator.svg',
    id: 12
  },
  {
    title: 'PostgreSQL',
    icon: 'icons/postgresql.svg',
    id: 13
  },
  {
    title: 'Python',
    icon: 'icons/python.svg',
    id: 14
  },
  {
    title: 'Spotify',
    icon: 'icons/spotify.svg',
    id: 15
  },
  {
    title: 'VS Code',
    icon: 'icons/vscode.svg',
    id: 16
  },

]