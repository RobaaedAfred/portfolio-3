// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this one file to update
//  your portfolio — no need to touch the components.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Robaaed Afred Tanik",
  shortName: "Robaaed",
  initials: "RT",
  roles: [
    "Full Stack Developer",
    "MERN Stack Engineer",
    "Next.js + TypeScript Developer",
    "AI & Computer Vision Enthusiast",
  ],
  tagline:
    "I build fast, secure and responsive web apps with React, Next.js, Node.js and MongoDB, from auth and payments to polished UI.",
  summary:
    "Full stack MERN developer building responsive web apps with React, Next.js, TypeScript, Node.js, Express.js and MongoDB. Experienced with role-based authentication (Better Auth, JWT), Stripe payments and REST API design. CSE graduate (CGPA 3.87) seeking a junior full stack developer role on a product-driven team.",
  location: "Gazipur, Bangladesh",
  timezone: "Asia/Dhaka",
  email: "robaaed.afred@gmail.com",
  phone: "+880 1625078909",
  // Put your resume PDF at /public/resume.pdf and set this to "/resume.pdf".
  // Left empty, the "Resume" button is hidden.
  resumeUrl: "",
  openToWork: true,
  socials: {
    github: "https://github.com/RobaaedAfred",
    linkedin: "https://www.linkedin.com/in/robaaed-afred-tanik-55719628b/",
    facebook: "https://www.facebook.com/robaaed.tanik",
  },
  githubUsername: "RobaaedAfred",
};

export const stats = [
  { value: 3.87, decimals: 2, suffix: "", label: "CGPA (CSE)" },
  { value: 3, decimals: 0, suffix: "", label: "Full-stack apps shipped" },
  { value: 20, decimals: 0, suffix: "+", label: "GitHub repositories" },
  { value: 3, decimals: 0, suffix: "", label: "User roles in RBAC" },
];

export const about = {
  paragraphs: [
    "I'm a Computer Science & Engineering graduate from Uttara University who learns by building real products. My focus is the MERN stack with Next.js and TypeScript: clean APIs, secure auth, and interfaces that feel quick on any screen.",
    "I've shipped role-based dashboards, Stripe-powered subscriptions, borrow/return systems and a Bangla-first price tracker. Before that, my undergraduate research used YOLO models to grade banana ripeness, so I also enjoy where web meets AI and computer vision.",
  ],
  facts: [
    { k: "Based in", v: "Gazipur, Bangladesh" },
    { k: "Education", v: "B.Sc. CSE, Uttara University" },
    { k: "Focus", v: "Full stack (MERN + Next.js)" },
    { k: "Languages", v: "Bengali, English" },
  ],
};

export type SkillGroup = { title: string; icon: string; items: string[] };

export const skills: SkillGroup[] = [
  { title: "Frontend", icon: "◧", items: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "DaisyUI", "Swiper", "HTML5", "CSS3", "Responsive Design"] },
  { title: "Backend", icon: "⧉", items: ["Node.js", "Express.js", "REST APIs", "Server-side Pagination", "Search & Filtering"] },
  { title: "Database", icon: "◫", items: ["MongoDB", "SQL", "MySQL"] },
  { title: "Auth & Payments", icon: "◈", items: ["Better Auth", "JWT", "OAuth (Google, GitHub)", "Role-Based Access Control", "Stripe"] },
  { title: "AI / ML", icon: "◎", items: ["Python", "YOLO", "OpenCV", "NumPy", "Pandas", "Matplotlib", "Streamlit"] },
  { title: "Tools", icon: "⚙", items: ["Git", "GitHub", "VS Code", "Vercel", "Netlify", "ImgBB API"] },
];

export type Project = {
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  highlights: string[];
  live?: string;
  repo?: string;
  accent: string; // CSS color used for the card glow
  emoji: string;
};

// TODO: replace live/repo links with your real deployment + repo URLs.
export const projects: Project[] = [
  {
    title: "MentorLagbe",
    subtitle: "Tuition & Mentorship Platform",
    description:
      "A full-stack tuition platform connecting verified tutors with students, with separate dashboards for Students, Tutors and Admins.",
    tech: ["Next.js", "TypeScript", "Express.js", "MongoDB", "Better Auth", "JWT", "Stripe"],
    highlights: [
      "Role-based access control for 3 user roles using Better Auth and JWT",
      "Server-side search, filtering, sorting and pagination for tuition listings through the Express REST API",
      "Admin approval workflow so tutors' listings go live only after review",
      "Stripe payments for Pro plans; ImgBB uploads proxied through the server to keep API keys off the client",
    ],
    live: "",
    repo: "https://github.com/RobaaedAfred",
    accent: "#5eead4",
    emoji: "🎓",
  },
  {
    title: "BookNook",
    subtitle: "Community Library Web App",
    description:
      "A community library app with a separate Express API where readers add, browse, borrow and return books.",
    tech: ["Next.js", "TypeScript", "Express.js", "MongoDB", "Tailwind CSS", "DaisyUI", "Better Auth"],
    highlights: [
      "Full CRUD for books with ImgBB image upload, search and category filtering",
      "Borrow/return system with a My Borrows view and server-side checks that prevent double borrowing",
      "Better Auth (email/password and Google sign-in), JWT-protected API calls and private routes",
    ],
    live: "",
    repo: "https://github.com/RobaaedAfred",
    accent: "#818cf8",
    emoji: "📚",
  },
  {
    title: "BazarDor",
    subtitle: "Daily Grocery Price Tracker",
    description:
      "A responsive, Bangla-first web app showing daily prices of everyday products and how they change.",
    tech: ["Next.js", "TypeScript", "MongoDB", "Tailwind CSS", "DaisyUI", "Better Auth"],
    highlights: [
      "Live price ticker and daily movers view showing which items got costlier or cheaper",
      "Category browsing with price sorting",
      "Login-protected product pages comparing min, max and average prices across markets and divisions",
      "Sign-in with email/password, Google and GitHub, plus a user profile page",
    ],
    live: "",
    repo: "https://github.com/RobaaedAfred",
    accent: "#f0abfc",
    emoji: "🛒",
  },
  {
    title: "Banana Ripeness Detect",
    subtitle: "AI · Computer Vision Research",
    description:
      "AI-powered banana ripeness grading system using YOLO for real-time detection and classification of ripeness stages.",
    tech: ["Python", "YOLO", "OpenCV", "Machine Learning"],
    highlights: [
      "Undergraduate research on automated banana ripeness grading with advanced YOLO models",
      "Real-time detection and classification of ripeness stages",
    ],
    repo: "https://github.com/RobaaedAfred/banana-ripeness-detect",
    accent: "#fde047",
    emoji: "🍌",
  },
];

// Shown if the live GitHub API request fails (rate limit / offline).
export const fallbackRepos = [
  { name: "banana-ripeness-detect", description: "AI-powered banana ripeness grading system using YOLO for real-time detection and classification of banana ripeness stages.", language: "Python", stargazers_count: 0, html_url: "https://github.com/RobaaedAfred/banana-ripeness-detect" },
  { name: "Dev-Stack", description: "A modern and responsive web application that helps developers build their ideal development stack.", language: "TypeScript", stargazers_count: 0, html_url: "https://github.com/RobaaedAfred/Dev-Stack" },
  { name: "devconf", description: "A simple and responsive developer conference website built with HTML and CSS.", language: "HTML", stargazers_count: 0, html_url: "https://github.com/RobaaedAfred/devconf" },
  { name: "random-number-generator", description: "A browser-based random number generator demonstrating JavaScript logic, DOM manipulation, and interactive UI design.", language: "CSS", stargazers_count: 0, html_url: "https://github.com/RobaaedAfred/random-number-generator" },
];

export const journey = [
  {
    period: "Now",
    title: "Full Stack Developer",
    org: "Open to junior roles",
    text: "Building production-style MERN + Next.js apps with authentication, payments and admin workflows. Looking for a product-driven team.",
  },
  {
    period: "Projects",
    title: "MentorLagbe · BookNook · BazarDor",
    org: "Full-stack portfolio",
    text: "Three end-to-end apps covering RBAC, Stripe subscriptions, borrow/return logic, live price tracking and OAuth sign-in.",
  },
  {
    period: "Research",
    title: "Banana Ripeness Grading with YOLO",
    org: "Undergraduate research",
    text: "Applied machine learning and computer vision to classify banana ripeness stages in real time.",
  },
  {
    period: "2021 – 2025",
    title: "B.Sc. in Computer Science & Engineering",
    org: "Uttara University, Dhaka",
    text: "Graduated with a CGPA of 3.87.",
  },
];
