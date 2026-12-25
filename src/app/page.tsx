import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { LayerStory } from "@/components/stack/LayerStory";
import { JsonLd } from "@/components/seo/JsonLd";
import { homeJsonLd } from "@/lib/seo";

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <LayerStory intro={<Hero />}>
        <Skills />
      </LayerStory>
      <Projects />
      <Experience />
      <About />
      <Contact />
    </>
  );
}
