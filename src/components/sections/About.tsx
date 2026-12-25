import { about, strengths } from "@/lib/data";
import { Section, type SectionProps } from "./Section";

export function About({ headingLevel }: SectionProps) {
  if (about.length === 0) return null;
  const [lead, ...rest] = about;
  const StrengthHeading = headingLevel === "h1" ? "h2" : "h3";

  return (
    <Section id="about" title="About" headingLevel={headingLevel}>
      <p className="text-lead max-w-[44ch] font-medium text-pretty">{lead}</p>
      <div className="mt-12 grid gap-x-12 gap-y-12 md:mt-20 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          {rest.map((paragraph) => (
            <p key={paragraph} className="text-muted max-w-[58ch]">
              {paragraph}
            </p>
          ))}
        </div>
        {strengths.length > 0 && (
          <ul className="grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {strengths.map((item) => (
              <li key={item.title}>
                <StrengthHeading className="text-xl font-semibold tracking-tight">
                  {item.title}
                </StrengthHeading>
                <p className="text-muted mt-2 max-w-[38ch]">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Section>
  );
}
