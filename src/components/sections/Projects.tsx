import Image from "next/image";
import { projects } from "@/lib/data";
import type { Project } from "@/types";
import { Section, type SectionProps } from "./Section";

const isLink = (url?: string): url is string => !!url && url !== "#";

function ProjectLinks({ project }: { project: Project }) {
  const links = [
    { label: "Visit site", href: project.liveUrl },
    { label: "Source code", href: project.githubUrl },
  ].filter((link) => isLink(link.href));
  if (links.length === 0) return null;

  return (
    <p className="mt-4 flex flex-wrap gap-x-7">
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          className="link inline-flex min-h-11 items-center font-semibold"
        >
          {link.label}
          <span className="sr-only">: {project.title}</span>
        </a>
      ))}
    </p>
  );
}

export function Projects({ headingLevel }: SectionProps) {
  if (projects.length === 0) return null;
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);
  const ProjectHeading = headingLevel === "h1" ? "h2" : "h3";

  return (
    <Section id="projects" title="Projects" headingLevel={headingLevel}>
      <ul className="space-y-16 md:space-y-24">
        {featured.map((project) => (
          <li
            key={project.id}
            className="grid gap-x-12 gap-y-8 lg:grid-cols-12 lg:items-center"
          >
            {project.imageUrl && (
              <Image
                src={project.imageUrl}
                alt={`Screenshot of ${project.title}`}
                width={1600}
                height={1000}
                sizes="(min-width: 90rem) 52rem, (min-width: 64rem) 58vw, 90vw"
                className="border-line h-auto w-full rounded-[0.625rem] border lg:col-span-7"
              />
            )}
            <div className="lg:col-span-5">
              <ProjectHeading className="text-lead font-semibold">
                {project.title}
              </ProjectHeading>
              <p className="text-muted mt-4 max-w-[52ch]">
                {project.description}
              </p>
              <p className="mt-4 max-w-[52ch]">
                {project.technologies.join(", ")}
              </p>
              <ProjectLinks project={project} />
            </div>
          </li>
        ))}
      </ul>

      {others.length > 0 && (
        <ul className="border-line mt-16 border-t md:mt-24">
          {others.map((project) => (
            <li
              key={project.id}
              className="border-line grid gap-x-12 gap-y-2 border-b py-7 md:grid-cols-12"
            >
              <ProjectHeading className="text-2xl font-semibold tracking-tight md:col-span-4">
                {project.title}
              </ProjectHeading>
              <div className="md:col-span-5">
                <p className="text-muted">{project.description}</p>
                <ProjectLinks project={project} />
              </div>
              <p className="md:col-span-3">
                {project.technologies.join(", ")}
              </p>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
