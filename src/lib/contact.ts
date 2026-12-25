/** Contact form rules, shared by the form and the server. */

export interface ContactFields {
  name: string;
  email: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

/**
 * How a message leaves the site:
 * - "server": the site sends it (needs RESEND_API_KEY and an address)
 * - "mailto": the visitor's own email app opens with the message filled in
 * - "none": no address is set, so the form is not shown
 */
export type ContactDelivery = "server" | "mailto" | "none";

export const CONTACT_LIMITS = { name: 100, email: 254, message: 5000 } as const;

const EMAIL_PATTERN = /^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/;

export function cleanContact(input: Record<string, unknown>): ContactFields {
  const text = (value: unknown) =>
    typeof value === "string" ? value.trim() : "";
  return {
    // A line break in a name could end up in an email header.
    name: text(input.name).replace(/\s+/g, " "),
    email: text(input.email),
    message: text(input.message),
  };
}

export function validateContact(fields: ContactFields): ContactErrors {
  const errors: ContactErrors = {};

  if (!fields.name) errors.name = "Enter your name.";
  else if (fields.name.length > CONTACT_LIMITS.name)
    errors.name = `Use ${CONTACT_LIMITS.name} characters or fewer.`;

  if (!fields.email) errors.email = "Enter your email address.";
  else if (
    fields.email.length > CONTACT_LIMITS.email ||
    !EMAIL_PATTERN.test(fields.email)
  )
    errors.email = "Enter an email address like name@example.com.";

  if (!fields.message) errors.message = "Write a message.";
  else if (fields.message.length > CONTACT_LIMITS.message)
    errors.message = `Use ${CONTACT_LIMITS.message} characters or fewer.`;

  return errors;
}

export function contactMailto(to: string, fields: ContactFields): string {
  const subject = encodeURIComponent(`Portfolio message from ${fields.name}`);
  const body = encodeURIComponent(
    `${fields.message}\n\n${fields.name}\n${fields.email}`,
  );
  return `mailto:${to}?subject=${subject}&body=${body}`;
}
