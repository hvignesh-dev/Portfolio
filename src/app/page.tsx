"use client";

import { Navigation } from "@/components/sections/Navigation";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

/**
 * Home Page
 *
 * Single-page application composed of modular section components.
 * Each section is independently scrollable and uses shared theme context.
 *
 * To convert to multi-page:
 *   1. Move each section into its own route (e.g., /about/page.tsx)
 *   2. Move Navigation to layout.tsx
 *   3. Each page imports only its section component
 *   4. Update nav links from #section to /section
 */
export default function HomePage() {
  return (
    <>
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </>
  );
}
