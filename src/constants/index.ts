// export const BLACK = "#f5f3ee";
// export const WHITE = "#0a0a0a";
// export const MID = "#ccc";
export const BLACK = "#0a0a0a";
export const WHITE = "#f5f3ee";
export const WHITE_HOVER = "#f0ede6";
export const BLACK_HOVER = "#0b0b0b";
export const MID = "#888";
export const MIDLIGHT = "#aaa";
export const BORDER = "#ddd";

export const skills = [
  {
    name: "Frontend Development",
    sub: "Building responsive interfaces with React, Next.js, and modern UI systems",
  },
  {
    name: "Backend Engineering",
    sub: "Designing scalable APIs, authentication systems, and backend architecture",
  },
  {
    name: "UI/UX & Visual Design",
    sub: "Interface design, branding, layouts, typography, and user-centered design thinking",
  },
  {
    name: "Graphic & Brand Design",
    sub: "Logo design, poster design, visual identity systems, and creative direction",
  },
  {
    name: "System Design & Product Architecture",
    sub: "Structuring scalable applications, APIs, workflows, and technical systems",
  },
  {
    name: "Creative Problem Solving",
    sub: "Combining design, engineering, and product thinking to build practical solutions",
  },
];

export const educationData = [
  {
    bg: "BSc",
    label: "Education",
    name: "Babcock\nUniversity",
    detail: ["B.Sc. Computer Science", "Ilishan-Remo, Ogun State", "Nigeria"],
  },
  {
    bg: "CERT",
    label: "Training",
    name: "Aptect\nTraining",
    detail: [
      "Professional Technical Training",
      "Software Development Track",
      "Nigeria",
    ],
  },
];

export const projects = [
  {
    num: "01",
    title: "Abuja Rentals",
    desc: "A modern rental and property discovery platform built for the Abuja housing market. Designed to simplify apartment hunting, property listings, bookings, and communication between renters, agents, and property owners with a clean and scalable user experience.",
    tags: ["Real Estate", "Full Stack", "Next.js"],
  },
  {
    num: "02",
    title: "ShowRoom",
    desc: "A redesigned movie discovery and entertainment platform focused on immersive browsing, personalized collections, reviews, ratings, and social engagement. Built with performance, modern UI systems, and scalable backend architecture in mind.",
    tags: ["Entertainment", "Web App", "NestJS"],
  },
  {
    num: "03",
    title: "Vendor Marketplace",
    desc: "A marketplace platform for Instagram clothing vendors across Nigeria, enabling product listings, custom orders, escrow-style payments, delivery coordination, and vendor storefront management in one unified system.",
    tags: ["Marketplace", "E-Commerce", "Startup"],
  },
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
  {image: "/icons/github.svg", link: 'https://github.com/fash-io'},
  {image: "/icons/linkedin.png", link: 'https://www.linkedin.com/in/favour-fasipe-1a69b732a/'},
  {image: "/icons/phone.svg", link: 'tel:+2349073165770'},
  {image: "/icons/whatsapp.svg", link: 'https://wa.me/2349073165770'},
  // {image: "/icons/x.svg", link: 'https://x.com/favourfasi48'},
]