import { Project, Skill, Experience } from "@/types";

// ─── Projects ──────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    id: "1",
    title: "E-commerce Platform",
    description:
      "A full-stack e-commerce solution with modern payment integration, real-time inventory management, and an admin dashboard with analytics.",
    technologies: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Stripe",
      "Tailwind CSS",
    ],
    githubUrl: "#",
    liveUrl: "#",
    featured: true,
  },
  {
    id: "2",
    title: "3D Portfolio Website",
    description:
      "Interactive 3D portfolio with an Earth rotation theme engine, immersive animations, and a custom design system that adapts to time of day.",
    technologies: ["React", "Three.js", "Framer Motion", "Tailwind CSS"],
    githubUrl: "#",
    liveUrl: "#",
    featured: true,
  },
  {
    id: "3",
    title: "Task Management API",
    description:
      "RESTful API with authentication, real-time WebSocket updates, and comprehensive test coverage.",
    technologies: ["Node.js", "TypeScript", "PostgreSQL", "Redis"],
    githubUrl: "#",
    featured: false,
  },
  {
    id: "4",
    title: "Weather Dashboard",
    description:
      "Real-time weather visualization with interactive maps, location search, and historical data charts.",
    technologies: ["React", "TypeScript", "D3.js", "OpenWeather API"],
    githubUrl: "#",
    liveUrl: "#",
    featured: false,
  },
  {
    id: "5",
    title: "DevOps Pipeline Tool",
    description:
      "Automated CI/CD pipeline manager with Docker integration, deployment tracking, and rollback capabilities.",
    technologies: ["Node.js", "Docker", "AWS", "GitHub Actions"],
    githubUrl: "#",
    featured: false,
  },
];

// ─── Skills ────────────────────────────────────────────────────────

export const skills: Skill[] = [
  // Frontend
  { name: "React", category: "frontend", level: 5 },
  { name: "Next.js", category: "frontend", level: 5 },
  { name: "TypeScript", category: "frontend", level: 5 },
  { name: "Three.js", category: "frontend", level: 4 },
  { name: "Tailwind CSS", category: "frontend", level: 5 },

  // Backend
  { name: "Node.js", category: "backend", level: 4 },
  { name: "Python", category: "backend", level: 4 },
  { name: "PostgreSQL", category: "backend", level: 4 },
  { name: "GraphQL", category: "backend", level: 3 },

  // Tools & DevOps
  { name: "Git", category: "tools", level: 5 },
  { name: "Docker", category: "tools", level: 4 },
  { name: "AWS", category: "tools", level: 3 },
  { name: "Figma", category: "tools", level: 4 },
];

// ─── Experience ────────────────────────────────────────────────────

export const experience: Experience[] = [
  {
    id: "1",
    company: "Tech Company",
    position: "Senior Frontend Developer",
    startDate: "2022-01",
    description: [
      "Led development of modern web applications using React and Next.js, serving 50K+ monthly active users.",
      "Architected a component library and design system used across 3 product teams.",
      "Implemented 3D visualizations and interactive animations that improved user engagement by 40%.",
      "Mentored junior developers and established code review practices.",
    ],
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Three.js",
      "Tailwind CSS",
    ],
  },
  {
    id: "2",
    company: "Startup Inc",
    position: "Full Stack Developer",
    startDate: "2020-06",
    endDate: "2021-12",
    description: [
      "Built and deployed full-stack features for a SaaS platform from MVP to production.",
      "Designed and implemented RESTful APIs handling 10K+ daily requests.",
      "Optimized database queries, reducing average response time by 60%.",
    ],
    technologies: ["React", "Node.js", "PostgreSQL", "AWS", "Docker"],
  },
  {
    id: "3",
    company: "Digital Agency",
    position: "Frontend Developer",
    startDate: "2019-03",
    endDate: "2020-05",
    description: [
      "Developed responsive web applications for clients across e-commerce, healthcare, and education.",
      "Collaborated with design teams to translate Figma mockups into pixel-perfect UIs.",
      "Introduced modern tooling and build processes that reduced deployment time by 50%.",
    ],
    technologies: ["React", "JavaScript", "Tailwind CSS", "Figma"],
  },
];
