import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "@/styles/globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ThemeSwitcher } from "@/components/ui/ThemeSwitcher";

// ─── Font System ───────────────────────────────────────────────────
// Body: Inter — clean, highly readable, industry standard
// Headings: Space Grotesk — geometric, modern, expressive

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

// ─── Metadata ──────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "Portfolio — Creative Developer",
  description:
    "Premium personal portfolio with an immersive Earth rotation theme. Built with Next.js, Three.js, and modern web technologies.",
  keywords:
    "portfolio, software developer, web development, React, Next.js, TypeScript, Three.js",
  authors: [{ name: "Developer" }],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

// ─── Root Layout ───────────────────────────────────────────────────

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <body className="font-body antialiased">
        <ThemeProvider>
          <CustomCursor />
          <ThemeSwitcher />
          <main className="min-h-screen relative">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
