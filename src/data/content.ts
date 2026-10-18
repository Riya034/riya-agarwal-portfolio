export const site = {
  name: "Riya Agarwal",
  title: "RIYA AGARWAL",
  subtitle: "Software Developer & Full-Stack Engineering Enthusiast",
  tagline:
    "I build reliable full-stack software — from APIs and data pipelines to polished interfaces — with a strong focus on backend systems that scale.",
  email: "riyaaa826803@gmail.com",
  phone: "+91 80909 03456",
  github: "https://github.com/Riya034",
  linkedin: "https://www.linkedin.com/in/riya-agarwal-45a2b6334/",
  resumePath: "/Riya_Agarwal_Resume.pdf",
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "work", label: "What I Do" },
  { id: "projects", label: "Projects" },
  { id: "stack", label: "Stack" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

export const aboutParagraphs = [
  "I'm a final-year Computer Science and Engineering student at Nitte Meenakshi Institute of Technology (NMIT), Bengaluru, maintaining a CGPA of 9.10/10.",
  "I'm passionate about full-stack and backend software engineering — designing APIs, modeling data, and shipping products that stay dependable under real usage.",
  "Through projects like email scheduling infrastructure, real-time delivery platforms, and multi-agent AI systems, I've grown comfortable across the stack: React and Next.js on the front, Node.js and Express on the back, and PostgreSQL, MongoDB, Redis, and search tooling in production-style setups.",
  "I enjoy breaking down complex problems, writing clean code, and learning how great teams build software that users can trust.",
];

export const whatIDo = [
  {
    title: "Full-Stack Development",
    description:
      "End-to-end web apps with React, Next.js, TypeScript, and Node — auth, dashboards, and workflows that feel fast and intentional.",
    accent: "#5eead4",
  },
  {
    title: "Backend & APIs",
    description:
      "REST services, queues, rate limits, and data layers with Express, Prisma, BullMQ, and Redis — built for clarity and maintainability.",
    accent: "#a78bfa",
  },
  {
    title: "AI & Data Systems",
    description:
      "RAG pipelines, embeddings, multi-agent orchestration, and ML dashboards — connecting models to useful product experiences.",
    accent: "#fb7185",
  },
  {
    title: "Problem Solving",
    description:
      "250+ problems across competitive platforms and a strong CS foundation in DSA, systems, and databases.",
    accent: "#fbbf24",
  },
];

export type Project = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  tech: string[];
  github: string;
  live?: string;
  liveNote?: string;
  gradient: [string, string];
  accent: string;
};

export const projects: Project[] = [
  {
    id: "reachinbox",
    name: "ReachInbox Email Scheduler",
    tagline: "Outbox Labs take-home · production-style email infra",
    description:
      "Full-stack email scheduling built for the Outbox Labs Software Development Intern assignment — Google sign-in, queued delivery, search, and Slack alerts.",
    highlights: [
      "Google OAuth and user-scoped email data",
      "BullMQ workers with hourly sender rate limits",
      "Automatic postponement + real Slack DM alerts",
      "Elasticsearch-powered searchable mail history",
      "Dockerized stack with public HTTPS via Tailscale Funnel",
    ],
    tech: [
      "React",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "BullMQ",
      "Elasticsearch",
      "Docker",
      "Google OAuth",
      "Slack OAuth",
      "Ethereal SMTP",
    ],
    github: "https://github.com/Riya034/reachinbox-email-scheduler",
    live: "https://desktop-brji3fs.tailafe9e2.ts.net",
    liveNote:
      "Live demo runs on my laptop via Tailscale Funnel — availability depends on the host being online.",
    gradient: ["#0f766e", "#134e4a"],
    accent: "#2dd4bf",
  },
  {
    id: "snapcart",
    name: "SnapCart",
    tagline: "Realtime grocery delivery platform",
    description:
      "Full-stack grocery ordering with role-based flows, live delivery updates, geospatial partner matching, and Stripe checkout.",
    highlights: [
      "Order workflows across customers, partners, and admins",
      "Socket.IO for real-time delivery assignments",
      "NextAuth with JWT/OAuth patterns",
      "Redux Toolkit cart state",
      "Stripe payments with webhook confirmation",
    ],
    tech: ["Next.js", "MongoDB", "Socket.IO", "NextAuth", "Redux Toolkit", "Stripe"],
    github: "https://github.com/Riya034/SNAPCART",
    live: "https://snapcart-yae2.vercel.app",
    gradient: ["#7c3aed", "#4c1d95"],
    accent: "#c4b5fd",
  },
  {
    id: "cortexai",
    name: "CortexAI",
    tagline: "Multi-agent AI platform",
    description:
      "Distributed backend with an API gateway, session layer, and an eight-agent LangGraph pipeline for structured AI workflows.",
    highlights: [
      "Express API gateway across microservices",
      "Firebase auth + Redis session management",
      "LangGraph multi-agent architecture",
      "PDF RAG with chunking, embeddings, and Qdrant search",
      "Gemini-powered reasoning steps",
    ],
    tech: ["Node.js", "Express", "LangGraph", "Redis", "MongoDB", "Qdrant", "Gemini"],
    github: "https://github.com/Riya034/cortexai",
    gradient: ["#be185d", "#831843"],
    accent: "#fda4af",
  },
  {
    id: "churn",
    name: "Customer Churn Prediction",
    tagline: "ML application with interpretability",
    description:
      "End-to-end churn modeling on thousands of customer records with model comparison, ~0.85 test ROC-AUC, and a Streamlit scoring UI.",
    highlights: [
      "Cleaning, preprocessing, and class-imbalance handling",
      "Logistic Regression, Random Forest, and XGBoost comparison",
      "SHAP-based feature interpretability",
      "Streamlit dashboard for predictions and visuals",
    ],
    tech: [
      "Python",
      "Scikit-learn",
      "Logistic Regression",
      "Random Forest",
      "XGBoost",
      "SHAP",
      "Streamlit",
    ],
    github: "https://github.com/Riya034/customer-churn-prediction",
    gradient: ["#0369a1", "#0c4a6e"],
    accent: "#7dd3fc",
  },
];

export const skillCategories = [
  {
    name: "Languages",
    skills: ["C", "C++", "Python"],
  },
  {
    name: "Frontend",
    skills: ["React.js", "Next.js", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    name: "Backend",
    skills: ["Node.js", "Express.js", "REST APIs", "Socket.IO", "NextAuth"],
  },
  {
    name: "Databases & Infrastructure",
    skills: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Qdrant"],
  },
  {
    name: "Other",
    skills: ["Docker", "Git", "GitHub", "TypeScript", "Prisma", "BullMQ", "Elasticsearch"],
  },
  {
    name: "AI / ML",
    skills: ["Scikit-learn", "Machine Learning Fundamentals", "Gemini AI"],
  },
  {
    name: "Core CS",
    skills: [
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];

export const education = {
  school: "Nitte Meenakshi Institute of Technology",
  location: "Bengaluru",
  degree: "B.E. Computer Science and Engineering",
  period: "2023 – 2027",
  cgpa: "9.10 / 10",
};

export const achievements = [
  {
    year: "2025",
    title: "Smart India Hackathon 2025",
    detail: "Led team EDUNABHA to Top 5 among 300+ teams in NMIT's internal round.",
  },
  {
    year: "2024–26",
    title: "Competitive programming",
    detail: "Solved 250+ problems on LeetCode, CodeChef, and HackerRank.",
  },
  {
    year: "2025",
    title: "Academic excellence",
    detail: "9.70 CGPA in fifth semester — among Top 3 in CSE.",
  },
  {
    year: "2026",
    title: "NMIT Hacks 2026",
    detail: "Organizer of a national-level hackathon with 3,000+ participants.",
  },
];

export const certifications = [
  { name: "Explore Machine Learning using Python", issuer: "Infosys Springboard" },
  { name: "Google Cloud Engineering", issuer: "Google Cloud" },
  { name: "Operating Systems Basics", issuer: "Cisco Networking Academy" },
  { name: "MongoDB Python Developer Path", issuer: "MongoDB" },
];
