import { NextResponse } from "next/server";
import { cleanContact, validateContact } from "@/lib/contact";
import { getContactConfig } from "@/lib/contact-server";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

// Kept in memory, so it resets on redeploy and is per server instance. It slows
// down simple abuse; it is not a hard limit.
const recent = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  recent.forEach((times, key) => {
    if (now - times[times.length - 1] > WINDOW_MS) recent.delete(key);
  });
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (times.length >= MAX_PER_WINDOW) return true;
  recent.set(ip, [...times, now]);
  return false;
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  // Hidden field that people never see. Only bots fill it in, so answer as if
  // the message was sent and drop it.
  if (body.website) return NextResponse.json({ ok: true });

  const fields = cleanContact(body);
  const errors = validateContact(fields);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: "invalid", errors }, { status: 422 });
  }

  const { apiKey, to, from } = getContactConfig();
  if (!apiKey || !to) {
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim();
  if (isRateLimited(ip || "unknown")) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: fields.email,
        subject: `Portfolio message from ${fields.name}`,
        text: `${fields.message}\n\n${fields.name}\n${fields.email}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error("Contact email was refused:", response.status);
      return NextResponse.json({ error: "send_failed" }, { status: 502 });
    }
  } catch (error) {
    console.error("Contact email could not be sent:", error);
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
