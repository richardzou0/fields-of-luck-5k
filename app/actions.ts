"use server";

import { formMessages } from "@/content/site";

export type FormResult = { ok: true } | { ok: false; message: string };

const EMAIL = /^\S+@\S+\.\S+$/;

// Spam protection that asks nothing of visitors: a hidden field people never fill in,
// and a minimum time between the form appearing and being sent. Caught messages get the
// failure message, never a thank-you, in case a real person was caught by mistake.
function looksLikeSpam(data: FormData) {
  const trap = String(data.get("website") ?? "");
  const shownAt = Number(data.get("shownAt") ?? 0);
  return trap !== "" || !shownAt || Date.now() - shownAt < 1500;
}

// Messages and signups are posted as JSON to a webhook (Formspree, Zapier, Make, Slack and
// most email services accept one). The addresses are set in the hosting settings:
// CONTACT_FORM_WEBHOOK_URL and SIGNUP_FORM_WEBHOOK_URL. Until they are set, sending fails.
async function deliver(url: string | undefined, payload: Record<string, string>): Promise<FormResult> {
  if (!url) return { ok: false, message: formMessages.sendFailed };
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...payload, site: "fieldsofluckrun.com", sentAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(10_000),
    });
    return res.ok ? { ok: true } : { ok: false, message: formMessages.sendFailed };
  } catch {
    return { ok: false, message: formMessages.sendFailed };
  }
}

export async function sendContact(data: FormData): Promise<FormResult> {
  if (looksLikeSpam(data)) return { ok: false, message: formMessages.sendFailed };
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const message = String(data.get("message") ?? "").trim();
  if (!name || !EMAIL.test(email) || !message || message.length > 5000 || name.length > 200) {
    return { ok: false, message: formMessages.sendFailed };
  }
  return deliver(process.env.CONTACT_FORM_WEBHOOK_URL, { form: "contact", name, email, message });
}

export async function sendSignup(data: FormData): Promise<FormResult> {
  if (looksLikeSpam(data)) return { ok: false, message: formMessages.sendFailed };
  const email = String(data.get("signup") ?? "").trim();
  if (!EMAIL.test(email) || email.length > 320) return { ok: false, message: formMessages.sendFailed };
  return deliver(process.env.SIGNUP_FORM_WEBHOOK_URL, { form: "signup", email });
}
