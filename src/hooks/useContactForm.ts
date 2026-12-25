"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  cleanContact,
  contactMailto,
  validateContact,
  type ContactDelivery,
  type ContactErrors,
  type ContactFields,
} from "@/lib/contact";
import { site } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "opened-email-app" | "failed";

const EMPTY: ContactFields = { name: "", email: "", message: "" };
const FIELD_ORDER = ["name", "email", "message"] as const;

/**
 * State for the contact form. A message is only cleared once the server has
 * confirmed that it was sent, so nothing a visitor typed is lost.
 */
export function useContactForm(delivery: ContactDelivery) {
  const formRef = useRef<HTMLFormElement>(null);
  const [fields, setFields] = useState(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [failure, setFailure] = useState("");

  const setField = (field: keyof ContactFields, value: string) => {
    setFields((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    if (status !== "sending") setStatus("idle");
  };

  const showErrors = (found: ContactErrors) => {
    setErrors(found);
    setStatus("idle");
    const first = FIELD_ORDER.find((field) => found[field]);
    const input = first && formRef.current?.elements.namedItem(first);
    if (input instanceof HTMLElement) input.focus();
  };

  const fail = (message: string) => {
    setFailure(message);
    setStatus("failed");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const website = new FormData(event.currentTarget).get("website");
    const cleaned = cleanContact({ ...fields });
    const found = validateContact(cleaned);
    if (Object.keys(found).length > 0) return showErrors(found);

    if (delivery === "mailto") {
      window.location.href = contactMailto(site.email, cleaned);
      setStatus("opened-email-app");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...cleaned, website }),
      });
      if (response.ok) {
        setFields(EMPTY);
        setStatus("sent");
        return;
      }
      const result = await response.json().catch(() => ({}));
      if (result.errors) return showErrors(result.errors);
      fail(
        response.status === 429
          ? "You've sent several messages in a short time. Please wait 10 minutes and try again."
          : "Your message wasn't sent. It's still here, so you can try again.",
      );
    } catch {
      fail(
        "Your message wasn't sent. Check your connection and try again. Your text is still here.",
      );
    }
  };

  return { formRef, fields, errors, status, failure, setField, handleSubmit };
}
