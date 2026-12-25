import { experience } from "@/lib/data";
import { Section, type SectionProps } from "./Section";

const monthYear = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const formatDate = (date: string) => monthYear.format(new Date(`${date}-01`));

export function Experience({ headingLevel }: SectionProps) {
  if (experience.length === 0) return null;

  return (
    <Section id="experience" title="Experience" headingLevel={headingLevel}>
      <ol className="border-line border-t">
        {experience.map((job) => (
          <li
            key={job.id}
            className="border-line grid gap-x-12 gap-y-3 border-b py-9 md:grid-cols-12 md:py-12"
          >
            <p className="text-muted tabular-nums md:col-span-4 md:pt-1">
              <time dateTime={job.startDate}>{formatDate(job.startDate)}</time>
              {" to "}
              {job.endDate ? (
                <time dateTime={job.endDate}>{formatDate(job.endDate)}</time>
              ) : (
                "now"
              )}
            </p>
            <div className="md:col-span-8">
              <h3 className="text-2xl font-semibold tracking-tight">
                {job.position}, {job.company}
              </h3>
              <ul className="text-muted mt-4 max-w-[64ch] list-disc space-y-2 pl-5">
                {job.description.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <p className="mt-4">{job.technologies.join(", ")}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
