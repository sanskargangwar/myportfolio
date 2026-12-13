// Single source of truth for site-wide identity, links and navigation.
// Keep in sync with index.html (meta/JSON-LD) and public/sitemap.xml when changing SITE_URL.

export const SITE_URL = "https://myportfolio-nd15.onrender.com";

export const profile = {
  name: "Sanskar Gangwar",
  firstName: "Sanskar",
  role: "Full Stack Developer",
  // Typed in the hero section.
  roles: ["Full Stack Developer", "Machine Learning"],
  location: "Gurugram, Haryana, India",
  email: "sanskargangwar@gmail.com",
  tagline:
    "I build AI-enabled web apps, machine learning solutions and automation platforms with React, Node.js and Python — from workflow engines and database-backed services to polished, responsive interfaces.",
  summary:
    "Full Stack Developer at Savitron AI building automation software with React, Node.js, Python and SQL databases. I design REST APIs, workflow and background-processing systems, and AI and machine learning features, and I write the financial algorithms behind them, such as invoice matching, reconciliation and data-quality checks. I focus on reliable, well-tested, database-backed software and integrations with platforms like Zoho Books.",
  resume: { href: "/resume.pdf", filename: "Sanskar_Gangwar_Resume.pdf" },
};

export const socials = [
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/sanskar-gangwar-b061192a9/" },
  { id: "github", label: "GitHub", href: "https://github.com/sanskargangwar" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/sanskargangwar_307/" },
  { id: "email", label: "Email", href: `mailto:${profile.email}` },
];

// `id` must match the id attribute of the section in src/sections/*.
export const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Education", id: "education" },
  { label: "Contact", id: "contact" },
];
