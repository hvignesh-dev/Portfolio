import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { about, experience, projects, skills } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { getSiteUrl, navItems, site } from "@/lib/site";
import { THEME_SCRIPT } from "@/lib/theme";
import "@/styles/globals.css";

const familjen = Familjen_Grotesk({
  subsets: ["latin"],
  variable: "--font-familjen",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  ...pageMetadata({ path: "/" }),
  authors: [{ name: site.name, url: getSiteUrl() }],
  creator: site.name,
};

// A section without content isn't rendered, so it gets no menu link either.
const sections: Record<string, unknown[]> = {
  about,
  experience,
  projects,
  skills,
};
const menu = navItems.filter((item) => sections[item.id]?.length !== 0);

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={familjen.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="flex min-h-svh flex-col font-sans">
        <a
          href="#main"
          className="button button-solid absolute left-4 top-3 z-50 -translate-y-24 focus:translate-y-0"
        >
          Skip to content
        </a>
        <Header navItems={menu} />
        <main
          id="main"
          tabIndex={-1}
          className="flex grow flex-col outline-none"
        >
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
