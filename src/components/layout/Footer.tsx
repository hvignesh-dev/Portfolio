import Link from "next/link";
import { pages } from "@/lib/pages";
import { getSocialLinks, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-panel">
      <div className="gutter flex flex-wrap items-center justify-between gap-x-10 gap-y-2 py-8">
        <p className="text-muted">© {site.name}</p>
        <ul className="flex flex-wrap gap-x-7">
          {pages.map((page) => (
            <li key={page.href}>
              <Link href={page.href} className="link flex min-h-11 items-center">
                {page.label}
              </Link>
            </li>
          ))}
          {getSocialLinks().map((link) => (
            <li key={link.id}>
              <a href={link.href} className="link flex min-h-11 items-center">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
