"use client";

import { useContactForm } from "@/hooks/useContactForm";
import {
  CONTACT_LIMITS,
  type ContactDelivery,
  type ContactFields,
} from "@/lib/contact";
import { site } from "@/lib/site";

const FIELDS: {
  name: keyof ContactFields;
  label: string;
  type?: "text" | "email";
  autoComplete?: string;
}[] = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "message", label: "Message" },
];

export function ContactForm({ delivery }: { delivery: ContactDelivery }) {
  const { formRef, fields, errors, status, failure, setField, handleSubmit } =
    useContactForm(delivery);
  const sending = status === "sending";

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-6">
      {FIELDS.map(({ name, label, type, autoComplete }) => {
        const error = errors[name];
        const shared = {
          id: `contact-${name}`,
          name,
          value: fields[name],
          maxLength: CONTACT_LIMITS[name],
          required: true,
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? `contact-${name}-error` : undefined,
          className: "input",
        };
        return (
          <div key={name}>
            <label
              htmlFor={shared.id}
              className="mb-2 block font-semibold"
            >
              {label}
            </label>
            {type ? (
              <input
                {...shared}
                type={type}
                autoComplete={autoComplete}
                onChange={(event) => setField(name, event.target.value)}
              />
            ) : (
              <textarea
                {...shared}
                rows={6}
                onChange={(event) => setField(name, event.target.value)}
              />
            )}
            {error && (
              <p id={`contact-${name}-error`} className="text-danger mt-2">
                {error}
              </p>
            )}
          </div>
        );
      })}

      {/* Bots fill this in; people and screen readers never reach it. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <button
        type="submit"
        aria-disabled={sending}
        className="button button-solid w-full sm:w-auto"
      >
        {sending
          ? "Sending…"
          : delivery === "mailto"
            ? "Continue in your email app"
            : "Send message"}
      </button>

      <p role="status">
        {status === "sent" && "Thanks, your message was sent."}
        {status === "opened-email-app" && (
          <>
            Your email app should open with the message ready to send. If it
            doesn&apos;t, write to{" "}
            <a href={`mailto:${site.email}`} className="underline">
              {site.email}
            </a>
            .
          </>
        )}
      </p>
      {status === "failed" && (
        <p role="alert" className="text-danger">
          {failure}
          {site.email && (
            <>
              {" "}
              You can also write to{" "}
              <a href={`mailto:${site.email}`} className="underline">
                {site.email}
              </a>
              .
            </>
          )}
        </p>
      )}
    </form>
  );
}
