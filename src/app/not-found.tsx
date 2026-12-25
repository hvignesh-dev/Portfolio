import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist.",
};

export default function NotFound() {
  return (
    <section className="gutter flex w-full grow flex-col justify-center py-16">
      <h1 className="display text-heading">
        Page not found
      </h1>
      <p className="mt-6 max-w-[52ch]">
        The link may be old, or the address may have a typo.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link href="/" className="button button-solid">
          Go to the home page
        </Link>
        <Link href="/contact" className="button">
          Get in touch
        </Link>
      </div>
    </section>
  );
}
