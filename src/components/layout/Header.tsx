"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useActiveSection } from "@/hooks/useActiveSection";
import { site, type NavItem } from "@/lib/site";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

export function Header({ navItems }: { navItems: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const active = useActiveSection(navItems);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    // The menu covers the page, so close it when a tap or the focus moves there.
    const onOutside = (e: Event) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const wide = window.matchMedia("(min-width: 768px)");
    const close = () => setOpen(false);
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    wide.addEventListener("change", close);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="bg-ground sticky top-0 z-40">
      <div className="gutter flex h-(--header) items-center gap-4">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="mr-auto flex min-h-11 items-center gap-3 text-xl font-semibold tracking-tight"
        >
          <Logo className="h-8 w-7.5" />
          {site.name}
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-8 pr-4">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  aria-current={active === item.id ? "location" : undefined}
                  className="flex min-h-11 min-w-11 items-center justify-center decoration-[1.5px] underline-offset-[0.4em] hover:underline aria-[current]:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ThemeToggle />

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
          className="-mr-3 min-h-11 cursor-pointer px-3 font-semibold md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main"
        inert={!open}
        className={`bg-panel ease-out absolute inset-x-0 top-full grid transition-[grid-template-rows,visibility] duration-300 md:hidden ${
          open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
        }`}
      >
        <ul className="gutter overflow-hidden">
          {navItems.map((item) => (
            <li key={item.id} className="border-line border-b last:border-0">
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-16 items-center text-2xl font-semibold tracking-tight"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
