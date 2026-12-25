import { Project, Skill, Experience } from "@/types";

// ─── Projects ──────────────────────────────────────────────────────

/**
 * Featured projects are shown large, the rest as a list. Set `imageUrl` to a
 * picture in /public, about 1600 by 1000. Leave out links you don't have.
 */
export const projects: Project[] = [
  {
    id: "portfolio",
    title: "This portfolio",
    description:
      "The glass stack at the top is plain HTML and CSS, not a video or a 3D library. It arrives with the text, stays sharp on any screen and leaves the page light. The code on its middle sheet is the contact form’s own handler.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/hvignesh-dev/Portfolio",
    imageUrl: "/projects/portfolio.jpg",
    featured: true,
  },
];

// ─── Skills ────────────────────────────────────────────────────────

export const skills: Skill[] = [
  // Frontend
  { name: "React", category: "frontend", level: 5 },
  { name: "Next.js", category: "frontend", level: 5 },
  { name: "TypeScript", category: "frontend", level: 5 },
  { name: "Tailwind CSS", category: "frontend", level: 5 },
  { name: "Flutter", category: "frontend" },

  // Backend
  { name: "C# and .NET", category: "backend" },
  { name: "Node.js", category: "backend", level: 4 },
  { name: "Python", category: "backend", level: 4 },
  { name: "FastAPI", category: "backend" },
  { name: "Laravel", category: "backend" },
  { name: "PostgreSQL", category: "backend", level: 4 },

  // Tools & DevOps
  { name: "Git", category: "tools", level: 5 },
  { name: "Docker", category: "tools", level: 4 },
];

// ─── Experience ────────────────────────────────────────────────────

/**
 * Newest job first. The section and its menu link appear once there is a job.
 * Dates are "YYYY-MM"; leave out `endDate` for a current job.
 */
export const experience: Experience[] = [
  {
    id: "petrocon",
    company: "Petrocon Engineers & Consultants",
    position: "Software Developer",
    startDate: "2025-04",
    description: [
      "Develop C# plugins for Civil 3D and Revit that automate modelling, clash resolution and quality control.",
      "Develop web and desktop software for distributing engineering tools, and a BIM web application with model viewing and automated checks.",
      "Built features for business and mobile apps, including HR workflows, order handling and bookings.",
    ],
    technologies: ["C#", ".NET", "React", "TypeScript", "FastAPI", "PostgreSQL", "Laravel", "Odoo", "Flutter"],
  },
  {
    id: "codecraft",
    company: "CodeCraft Technologies Pvt Ltd",
    position: "Software Developer Intern",
    startDate: "2024-02",
    endDate: "2024-10",
    description: ["Worked on full-stack web development with React and Next.js."],
    technologies: ["React", "Next.js"],
  },
  {
    id: "sjec",
    company: "SJEC College",
    position: "Frontend Developer Intern",
    startDate: "2023-11",
    endDate: "2023-12",
    description: [
      "Contributed React frontend work to Campus360, a project covering attendance and exam management.",
    ],
    technologies: ["React"],
  },
  {
    id: "blueline",
    company: "Blueline Computer",
    position: "Android Developer Intern",
    startDate: "2021-09",
    endDate: "2021-12",
    description: ["Learned the foundations of Flutter for building Android applications."],
    technologies: ["Flutter"],
  },
];

// ─── About ─────────────────────────────────────────────────────────

/** The first paragraph is set large. */
export const about: string[] = [
  "I’m a software developer with a deep appreciation for the intersection of engineering and design. I specialize in building modern web applications that are performant, accessible, and beautiful.",
  "My approach combines strong technical fundamentals with an eye for detail, from smooth animations and responsive layouts to clean architecture and optimized performance. I believe great software should feel as good as it works.",
];

export const strengths: { title: string; description: string }[] = [
  {
    title: "Clean architecture",
    description:
      "Modular, maintainable code with clear separation of concerns.",
  },
  {
    title: "Design systems",
    description: "Thoughtful, scalable design tokens and component libraries.",
  },
  {
    title: "Performance",
    description: "Optimized builds, lazy loading, and efficient rendering.",
  },
  {
    title: "Full stack",
    description: "End-to-end development from database to deployment.",
  },
];
