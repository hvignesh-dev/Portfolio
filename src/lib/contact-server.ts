import type { ContactDelivery } from "@/lib/contact";
import { site } from "@/lib/site";

/** Server only: reads the private email settings. */
export function getContactConfig() {
  return {
    apiKey: process.env.RESEND_API_KEY ?? "",
    to: process.env.CONTACT_TO_EMAIL || site.email,
    from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
  };
}

export function getContactDelivery(): ContactDelivery {
  const { apiKey, to } = getContactConfig();
  if (apiKey && to) return "server";
  return site.email ? "mailto" : "none";
}
