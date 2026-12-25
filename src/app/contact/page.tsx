import { Contact } from "@/components/sections/Contact";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description: `Get in touch with ${site.name} about a project, a role or a question. Send a message or write an email.`,
  path: "/contact",
});

export default function ContactPage() {
  return <Contact headingLevel="h1" />;
}
