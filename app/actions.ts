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

// Every form is emailed through FormSubmit (formsubmit.co) to the address in the hosting
// setting FORMS_EMAIL, so the address never appears in the site's public code. The first
// message ever sent makes FormSubmit email that address an "Activate Form" link; nothing is
// delivered until it's clicked. Until FORMS_EMAIL is set, sending fails.
// FormSubmit only accepts posts that name the page they came from. It's always the real
// domain, so the activation keeps working when the site moves there.
const SITE = "https://www.fieldsofluckrun.com/";

async function deliver(
  subject: string,
  fields: Record<string, string>,
  autoresponse?: string,
): Promise<FormResult> {
  const to = process.env.FORMS_EMAIL;
  if (!to) return { ok: false, message: formMessages.sendFailed };
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(to)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json", Origin: SITE.slice(0, -1), Referer: SITE },
      body: JSON.stringify({
        ...fields,
        _subject: subject,
        _template: "table",
        _captcha: "false",
        ...(autoresponse ? { _autoresponse: autoresponse } : {}),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    const result = (await res.json().catch(() => null)) as { success?: string | boolean } | null;
    if (res.ok && String(result?.success) === "true") return { ok: true };
    console.error("Form not delivered", res.status, result);
    return { ok: false, message: formMessages.sendFailed };
  } catch (error) {
    console.error("Form not delivered", error);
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
  return deliver(`Website message from ${name}`, { name, email, message });
}

export async function sendSignup(data: FormData): Promise<FormResult> {
  if (looksLikeSpam(data)) return { ok: false, message: formMessages.sendFailed };
  const email = String(data.get("signup") ?? "").trim();
  if (!EMAIL.test(email) || email.length > 320) return { ok: false, message: formMessages.sendFailed };
  return deliver("New email signup", { email });
}

export async function sendPasses(data: FormData): Promise<FormResult> {
  if (looksLikeSpam(data)) return { ok: false, message: formMessages.sendFailed };
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const people = Number(data.get("people"));
  if (!name || name.length > 200 || !EMAIL.test(email) || !Number.isInteger(people) || people < 1 || people > 50) {
    return { ok: false, message: formMessages.sendFailed };
  }
  return deliver(
    `Spectator passes: ${name}, ${people}`,
    { name, email, people: String(people) },
    formMessages.passesEmail,
  );
}
