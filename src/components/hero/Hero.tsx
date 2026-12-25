import Link from "next/link";
import { projects } from "@/lib/data";
import { site } from "@/lib/site";

export function Hero() {
  const hasProjects = projects.length > 0;

  return (
    <section
      id="hero"
      className="flex flex-col justify-center pt-12 pb-6 lg:min-h-[clamp(34rem,calc(100svh-var(--header)),62rem)] lg:py-12"
    >
      <h1 className="display text-[clamp(2.75rem,1.2rem+4.6vw,6rem)]">
        I’m {site.shortName}, and I build every layer of a web app.
      </h1>
      <p className="text-muted mt-6 max-w-[34ch] text-[clamp(1.1875rem,1.1rem+0.4vw,1.5rem)] leading-normal lg:mt-8">
        Software developer working on the interface people use, the server behind it,
        and the tools that ship both.
      </p>
      <div className="mt-8 flex flex-wrap gap-3 lg:mt-10">
        {hasProjects && (
          <Link href="/#projects" className="button button-solid">
            View projects
          </Link>
        )}
        <Link
          href="/#contact"
          className={hasProjects ? "button" : "button button-solid"}
        >
          Get in touch
        </Link>
      </div>
    </section>
  );
}
