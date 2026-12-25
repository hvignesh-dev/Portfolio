import { skills } from "@/lib/data";
import { isLayer, layerColor } from "@/lib/layers";
import type { Skill } from "@/types";
import type { SectionProps } from "./Section";

const GROUPS: { category: Skill["category"]; label: string; about?: string }[] =
  [
    {
      category: "frontend",
      label: "Frontend",
      about: "The part people see and use.",
    },
    {
      category: "backend",
      label: "Backend",
      about: "The part that answers them.",
    },
    {
      category: "tools",
      label: "Tools and DevOps",
      about: "The part that gets it live.",
    },
    { category: "other", label: "Other" },
  ];

/** Place inside <LayerStory>, which shows the matching sheet for each group. */
export function Skills({ headingLevel: Heading = "h2" }: SectionProps) {
  if (skills.length === 0) return null;

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="scroll-mt-(--stage) max-lg:[@media(max-height:36rem)]:scroll-mt-0 pt-10 pb-16 lg:pt-16 lg:pb-0"
    >
      <Heading id="skills-title" className="display text-heading">
        Skills
      </Heading>
      {GROUPS.map(({ category, label, about }) => {
        const items = skills.filter((skill) => skill.category === category);
        if (items.length === 0) return null;
        const layer = isLayer(category) ? category : undefined;
        return (
          <div
            key={category}
            data-layer={layer}
            className="flex flex-col justify-center py-10 lg:min-h-[72svh]"
          >
            <h3 className="flex items-center gap-4 text-2xl font-semibold tracking-tight">
              {layer && (
                <svg
                  viewBox="0 0 30 12"
                  fill="none"
                  strokeWidth="4"
                  className="h-3 w-7.5 shrink-0"
                  stroke={layerColor(layer)}
                  aria-hidden="true"
                >
                  <path d="M2 2 15 10 28 2" />
                </svg>
              )}
              {label}
            </h3>
            {about && <p className="text-muted mt-2">{about}</p>}
            <ul className="mt-6 space-y-1 text-[clamp(1.875rem,1.5rem+1.6vw,3rem)] leading-tight font-medium tracking-[-0.025em]">
              {items.map((skill) => (
                <li key={skill.name}>{skill.name}</li>
              ))}
            </ul>
          </div>
        );
      })}
    </section>
  );
}
