// Portfolio content, taken from the resume (public/resume.pdf).
// Project links were checked against github.com/sanskargangwar and the live demos.

import ecommerceImg from "../assets/project-ecommerce.webp";
import jobPortalImg from "../assets/project-jobportal.webp";
import codebotImg from "../assets/project-codebot.webp";

const GITHUB = "https://github.com/sanskargangwar";

export const skillGroups = [
  {
    title: "Languages & UI",
    items: ["JavaScript (ES6+)", "Python", "Java", "SQL", "HTML5", "CSS3", "React.js", "Tailwind CSS", "Redux"],
  },
  { title: "Backend", items: ["Node.js", "Express.js", "REST APIs", "JWT", "Bcrypt"] },
  { title: "Databases & Data", items: ["MySQL", "PostgreSQL", "MongoDB"] },
  {
    title: "AI & Machine Learning",
    items: ["Ollama", "NumPy", "scikit-learn", "Linear Regression", "Logistic Regression"],
  },
  {
    title: "Tools & Testing",
    items: [
      "Git",
      "GitHub",
      "Docker",
      "Postman",
      "Zoho Books API",
      "Cloudflare R2",
      "Pytest",
      "Vitest",
      "Cypress",
      "API testing",
    ],
  },
];

export const experiences = [
  {
    role: "Full Stack Developer",
    company: "Savitron AI Pvt. Ltd.",
    location: "Gurugram",
    duration: "Jul 2026 – Present",
    stack: ["React.js", "Node.js", "Express.js", "Python", "Pandas", "Polars", "MySQL", "PostgreSQL", "Zoho Books API", "Cypress"],
    projects: [
      {
        name: "FAB – Finance Automation Builder",
        points: [
          "Built a drag-and-drop workflow builder and 20+ plugin services behind one API gateway.",
          "Built a retry-safe workflow engine on MySQL with audit logs and role-based access control, covered by unit, contract and Cypress tests.",
        ],
      },
      {
        name: "Recon – GST Reconciliation Platform",
        points: [
          "Built a GST reconciliation platform that cut reconciliation time by 70% and auto-matched 85% of invoices.",
          "Connected Node.js APIs, Python services and PostgreSQL; reduced month-end closing time by 50%.",
        ],
      },
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "Tech Vision Technologies",
    duration: "Jul 2025 – Sep 2025",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Multer", "Cloudinary"],
    points: [
      "Implemented JWT- and bcrypt-based role authentication for a recruiter and job-seeker platform.",
      "Built and deployed 10+ backend services, including secure file uploads, and a responsive React interface that reduced layout bugs by 35%.",
    ],
  },
];

export const projects = [
  {
    title: "FAB – Finance Automation Builder",
    panelLabel: "FAB",
    tag: "Professional project · Savitron AI",
    description:
      "AI-powered finance automation platform with a drag-and-drop workflow builder that reads, checks, approves and posts documents on live uploads. 20+ plugin services sit behind one API gateway: AI invoice reading, duplicate, GSTIN and data-quality checks, multi-level approvals and automatic bill creation in Books. A MySQL-backed workflow engine adds retries, worker leases, duplicate-safe ERP writes, job tracking, audit logs and role-based access control, covered by unit, contract and Cypress end-to-end tests.",
    stack: ["React.js", "Node.js", "Express.js", "MySQL", "Zoho Books API", "Cypress"],
    note: "Built at Savitron AI Pvt. Ltd. — no public repository or demo.",
    accent: "from-[#302b63] to-[#00bf8f]",
  },
  {
    title: "Recon – GST Reconciliation Platform",
    panelLabel: "Recon",
    tag: "Professional project · Savitron AI",
    description:
      "Replaced manual Excel checks of purchase bills against GSTR-2B data, cutting reconciliation time by 70%. Data from the GST Portal and the organization's books is matched in Python (Pandas, Polars) on GSTIN, invoice number, date, place of supply and tax values, auto-matching 85% of invoices. Node.js REST APIs, Python services, background workers and PostgreSQL power file upload, asynchronous reconciliation, month-wise reports, exception tracking and audit history, and cut month-end closing time by 50%.",
    stack: ["Python", "Pandas", "Polars", "Node.js", "Express.js", "React.js", "PostgreSQL"],
    note: "Built at Savitron AI Pvt. Ltd. — no public repository or demo.",
    accent: "from-[#0b3d5c] to-[#1CD8D2]",
  },
  {
    title: "Interview Pilot",
    tag: "AI mock-interview platform",
    description:
      "Extracts resume content with PDF.js and generates role-specific interview questions using Llama 3.1 through Ollama. Adds live voice interviews with the Web Speech API, AI-assisted answer evaluation, performance scoring, JWT-protected APIs and a credits-based usage system.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Ollama", "Llama 3.1", "Web Speech API", "PDF.js"],
    code: `${GITHUB}/AiInterviewer`,
    accent: "from-[#302b63] to-[#1CD8D2]",
  },
  {
    title: "Resume Builder",
    tag: "AI-powered resume app",
    description:
      "Integrates the Google Gemini API to generate and enhance resume content, reducing manual writing effort by 60%. Ships 12+ JWT-secured REST APIs with role-based access control for resume management and AI-powered content workflows.",
    stack: ["React.js", "Express.js", "MongoDB", "Tailwind CSS", "Gemini API"],
    live: "https://resumebuilder-1-w4jo.onrender.com/",
    code: `${GITHUB}/ResumeBuilder`,
    accent: "from-[#0d4d3d] to-[#00bf8f]",
  },
  {
    title: "BUY SOME",
    tag: "AI-powered e-commerce",
    description:
      "MERN e-commerce platform with voice-based product search and navigation through the Web Speech API. Users can browse products, manage carts and place orders hands-free.",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "Web Speech API"],
    live: "https://ecommerce-froneten.onrender.com/",
    code: `${GITHUB}/Ecommerce`,
    image: ecommerceImg,
    accent: "from-[#0d4d3d] to-[#00bf8f]",
  },
  {
    title: "JobX",
    tag: "Job portal",
    description:
      "Full-stack MERN job portal connecting job seekers and recruiters: JWT authentication, job posting and management, resume uploads, application tracking and AI-based job recommendations.",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT"],
    code: `${GITHUB}/JobPortal`,
    image: jobPortalImg,
    accent: "from-[#1b4f8f] to-[#3884d3]",
  },
  {
    title: "CodeBot",
    tag: "AI chatbot",
    description:
      "Lightweight AI chatbot with an interactive chat interface and real-time, AI-generated responses from an external AI API, built with HTML, CSS and JavaScript on a small Node server.",
    stack: ["HTML", "CSS", "JavaScript", "Node.js"],
    code: `${GITHUB}/codebot`,
    image: codebotImg,
    accent: "from-[#8a5a0b] to-[#dc9317]",
  },
];

export const education = [
  {
    title: "B.Tech, Computer Science and Engineering",
    institution: "Shri Ram Murti Smarak College of Engineering, Technology and Research",
    detail: "First Division",
    period: "2022 – 2026",
  },
  {
    title: "Class XII & Class X",
    institution: "National Public School, Baheri",
    detail: "Class XII: 85.6% · Class X: 74%",
    period: "2019 – 2022",
  },
];

export const certifications = [
  {
    title: "Certificate of Internship — Full Stack Developer",
    issuer: "Savitron AI Private Limited",
    detail:
      "3-month Full Stack Developer internship (27 Jul – 31 Oct 2026): designed and built an automation solution for GSTR-2B reconciliation. Issued 5 Nov 2026, Gurugram. Certificate No. SAV/INT/2026/07.",
    file: "/certificates/savitron-internship-certificate.pdf",
  },
  {
    title: "Full Stack Developer Bootcamp — Master Frontend to Backend",
    issuer: "GeeksforGeeks",
    detail: "6-week course completion certificate.",
    file: "/certificates/gfg-full-stack-bootcamp.pdf",
    verify:
      "https://media.geeksforgeeks.org/courses/certificates/f5119a1e64bfd3249eae90628dda6e8e.pdf",
  },
];

export const achievements = [
  "Solved 200+ data structures and algorithms problems on GeeksforGeeks, covering arrays, linked lists, strings and stacks.",
  "Awarded an Institutional Scholarship for consistent academic excellence.",
];
