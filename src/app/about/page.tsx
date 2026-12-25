import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { LayerStory } from "@/components/stack/LayerStory";
import { JsonLd } from "@/components/seo/JsonLd";
import { skills } from "@/lib/data";
import { pageMetadata, profileJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About",
  description: `About ${site.name}, a ${site.role.toLowerCase()}: how they work, and the languages, frameworks and tools they use.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={profileJsonLd()} />
      <About headingLevel="h1" />
      <Experience />
      {skills.length > 0 && (
        <LayerStory>
          <Skills />
        </LayerStory>
      )}
    </>
  );
}
