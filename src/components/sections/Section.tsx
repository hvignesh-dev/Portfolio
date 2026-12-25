import type { ReactNode } from "react";

export interface SectionProps {
  /** Use "h1" when the section is the main content of its own page. */
  headingLevel?: "h1" | "h2";
}

export function Section({
  id,
  title,
  headingLevel: Heading = "h2",
  className = "",
  children,
}: SectionProps & {
  id: string;
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={className}>
      <div className="gutter py-16 md:py-24 lg:py-32">
        <Heading
          id={`${id}-title`}
          className="display text-heading mb-10 md:mb-14"
        >
          {title}
        </Heading>
        {children}
      </div>
    </section>
  );
}
