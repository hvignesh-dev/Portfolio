import { notFound } from "next/navigation";
import { Projects } from "@/components/sections/Projects";
import { JsonLd } from "@/components/seo/JsonLd";
import { projects } from "@/lib/data";
import { pageMetadata, projectsJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Projects",
  description: `Software projects by ${site.name}, with what each one does, the technologies behind it and links to the code.`,
  path: "/projects",
});

export default function ProjectsPage() {
  if (projects.length === 0) notFound();

  return (
    <>
      <JsonLd data={projectsJsonLd(projects)} />
      <Projects headingLevel="h1" />
    </>
  );
}
