import { ContactForm } from "@/components/ContactForm";
import { CopyEmail } from "@/components/CopyEmail";
import { getContactDelivery } from "@/lib/contact-server";
import { getSocialLinks, site } from "@/lib/site";
import { Section, type SectionProps } from "./Section";

export function Contact({ headingLevel }: SectionProps) {
  const delivery = getContactDelivery();
  const links = getSocialLinks().filter((link) => link.id !== "email");

  return (
    <Section
      id="contact"
      title="Get in touch"
      headingLevel={headingLevel}
      className="bg-panel grow"
    >
      <div className="grid gap-x-12 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="text-lead max-w-[26ch] font-medium">
            Have a project in mind or just want to chat? I’d love to hear from
            you.
          </p>
          {site.email && (
            <p className="mt-10">
              <a
                href={`mailto:${site.email}`}
                className="link inline-flex min-h-11 items-center text-[clamp(1.0625rem,0.9rem+0.8vw,1.5rem)] font-semibold break-all"
              >
                {site.email}
              </a>
            </p>
          )}
          <div className="mt-5 flex flex-wrap gap-3">
            {site.email && <CopyEmail email={site.email} />}
            {links.map((link) => (
              <a key={link.id} href={link.href} className="button">
                {link.label}
              </a>
            ))}
          </div>
        </div>
        {delivery !== "none" && (
          <div className="lg:col-span-5 lg:col-start-8">
            <ContactForm delivery={delivery} />
          </div>
        )}
      </div>
    </Section>
  );
}
