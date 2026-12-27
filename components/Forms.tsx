"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { sendContact, sendPasses, sendSignup, type FormResult } from "@/lib/send";
import { formMessages } from "@/content/site";

type Errors = Record<string, string>;

const EMAIL = /^\S+@\S+\.\S+$/;
const fieldClass =
  "h-[3.375rem] w-full rounded-[4px] border-2 border-ink bg-white px-3.5 py-3 text-[1.125rem] text-ink";

function check(name: string, value: string, type: string) {
  const v = value.trim();
  if (name === "people") return /^\d+$/.test(v) && +v >= 1 && +v <= 50 ? "" : formMessages.peopleMissing;
  if (!v) return name === "name" ? formMessages.nameMissing : name === "message" ? formMessages.messageMissing : formMessages.emailMissing;
  if (type === "email" && !EMAIL.test(v)) return formMessages.emailInvalid;
  return "";
}

// `prefix` keeps element IDs unique when two forms on a page share field names.
function useForm(action: (data: FormData) => Promise<FormResult>, prefix = "") {
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLParagraphElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [failed, setFailed] = useState("");
  const [sent, setSent] = useState(false);
  const [pending, start] = useTransition();
  const shownAt = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (shownAt.current) shownAt.current.value = String(Date.now());
  }, []);
  useEffect(() => {
    if (sent) done.current?.focus({ preventScroll: true });
  }, [sent]);

  const fields = () =>
    [...(form.current?.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input[data-check],textarea[data-check]") ?? [])];

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next: Errors = {};
    for (const f of fields()) {
      const msg = check(f.name, f.value, f.type);
      if (msg) next[f.name] = msg;
    }
    setErrors(next);
    setFailed("");
    const firstBad = fields().find((f) => next[f.name]);
    if (firstBad) return firstBad.focus();
    const data = new FormData(e.currentTarget);
    start(async () => {
      const result = await action(data);
      if (result.ok) setSent(true);
      else setFailed(result.message);
    });
  }

  // Once a field has shown an error, re-check it as the visitor types.
  function onInput(e: React.FormEvent<HTMLFormElement>) {
    const f = e.target as HTMLInputElement;
    if (!errors[f.name]) return;
    setErrors((prev) => ({ ...prev, [f.name]: check(f.name, f.value, f.type) }));
  }

  const describe = (name: string) =>
    errors[name] ? { "aria-invalid": true as const, "aria-describedby": `${prefix}${name}-error` } : {};

  // Hidden from people; only bots fill it in.
  const spamFields = (
    <>
      <input ref={shownAt} type="hidden" name="shownAt" defaultValue="" />
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
    </>
  );

  return { form, done, errors, failed, sent, pending, onSubmit, onInput, describe, spamFields };
}

export function ContactForm({ labels, button }: { labels: { name: string; email: string; message: string }; button: string }) {
  const { form, done, errors, failed, sent, pending, onSubmit, onInput, describe, spamFields } = useForm(sendContact);

  if (sent) {
    return (
      <p ref={done} tabIndex={-1} className="text-[1.25rem] leading-[1.4] font-bold outline-none">
        {formMessages.contactSent}
      </p>
    );
  }

  return (
    <form ref={form} noValidate onSubmit={onSubmit} onInput={onInput} className="relative flex flex-col gap-6">
      {spamFields}
      {(["name", "email"] as const).map((name) => (
        <div key={name} className="flex flex-col gap-1.5">
          <label htmlFor={name} className="text-label font-bold">
            {labels[name]}
          </label>
          <input
            id={name}
            name={name}
            type={name === "email" ? "email" : "text"}
            autoComplete={name}
            data-check
            className={fieldClass}
            {...describe(name)}
          />
          {errors[name] && (
            <p id={`${name}-error`} className="text-[1rem] leading-[1.35] font-bold text-error">
              {errors[name]}
            </p>
          )}
        </div>
      ))}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-label font-bold">
          {labels.message}
        </label>
        <textarea id="message" name="message" rows={5} data-check className={`${fieldClass} h-auto resize-y`} {...describe("message")} />
        {errors.message && (
          <p id="message-error" className="text-[1rem] leading-[1.35] font-bold text-error">
            {errors.message}
          </p>
        )}
      </div>
      <button
        type="submit"
        disabled={pending}
        className="h-14 cursor-pointer rounded-[4px] border-2 border-ink bg-ink text-button font-extrabold text-white button-motion hover:bg-white hover:text-ink disabled:cursor-wait disabled:opacity-70"
      >
        {button}
      </button>
      {/* Sits under the button without adding height, so the section doesn't grow */}
      <p role="alert" className="absolute top-full left-0 mt-3 text-[1rem] leading-[1.35] font-bold text-error empty:hidden">
        {failed}
      </p>
    </form>
  );
}

export function SignupForm({ label, placeholder, button }: { label: string; placeholder: string; button: string }) {
  const { form, done, errors, failed, sent, pending, onSubmit, onInput, describe, spamFields } = useForm(sendSignup);

  if (sent) {
    return (
      <p ref={done} tabIndex={-1} className="text-[1.25rem] leading-[1.4] font-bold outline-none">
        {formMessages.signupDone}
      </p>
    );
  }

  return (
    <form ref={form} noValidate onSubmit={onSubmit} onInput={onInput} className="relative flex flex-col gap-1.5">
      {spamFields}
      <label htmlFor="signup" className="mb-1.5 text-[1.25rem] leading-[1.3] font-bold">
        {label}
      </label>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
        <input
          id="signup"
          name="signup"
          type="email"
          autoComplete="email"
          placeholder={placeholder}
          data-check
          className={`${fieldClass} border-white placeholder:text-ink/60`}
          {...describe("signup")}
        />
        <button
          type="submit"
          disabled={pending}
          className="h-[3.375rem] cursor-pointer rounded-[4px] border-2 border-white px-5 text-[1.125rem] font-extrabold text-white button-motion hover:bg-white hover:text-ink disabled:cursor-wait disabled:opacity-70"
        >
          {button}
        </button>
      </div>
      {errors.signup && (
        <p id="signup-error" className="text-[1rem] leading-[1.35] font-bold text-error-on-ink">
          {errors.signup}
        </p>
      )}
      <p role="alert" className="text-[1rem] leading-[1.35] font-bold text-error-on-ink empty:hidden">
        {failed}
      </p>
    </form>
  );
}

export function PassesForm() {
  const { form, done, errors, failed, sent, pending, onSubmit, onInput, describe, spamFields } = useForm(sendPasses, "passes-");

  if (sent) {
    return (
      <p ref={done} tabIndex={-1} className="text-[1.25rem] leading-[1.4] font-bold outline-none">
        {formMessages.passesSent}
      </p>
    );
  }

  const fields = [
    { name: "name", label: "Name", type: "text", autoComplete: "name" },
    { name: "email", label: "Email", type: "email", autoComplete: "email" },
    { name: "people", label: formMessages.passesPeople, type: "number", autoComplete: "off" },
  ];

  return (
    <form ref={form} noValidate onSubmit={onSubmit} onInput={onInput} className="relative flex flex-col gap-5">
      {spamFields}
      {fields.map((f) => (
        <div key={f.name} className="flex flex-col gap-1.5">
          <label htmlFor={`passes-${f.name}`} className="text-label font-bold">
            {f.label}
          </label>
          <input
            id={`passes-${f.name}`}
            name={f.name}
            type={f.type}
            autoComplete={f.autoComplete}
            {...(f.name === "people" ? { min: 1, max: 50, inputMode: "numeric" as const, defaultValue: "1" } : {})}
            data-check
            className={fieldClass}
            {...describe(f.name)}
          />
          {errors[f.name] && (
            <p id={`passes-${f.name}-error`} className="text-[1rem] leading-[1.35] font-bold text-error">
              {errors[f.name]}
            </p>
          )}
        </div>
      ))}
      <button
        type="submit"
        disabled={pending}
        className="mt-1 h-14 cursor-pointer rounded-[4px] border-2 border-ink bg-ink text-button font-extrabold text-white button-motion hover:bg-white hover:text-ink disabled:cursor-wait disabled:opacity-70"
      >
        {formMessages.passesButton}
      </button>
      <p role="alert" className="-mt-2 text-[1rem] leading-[1.35] font-bold text-error empty:hidden">
        {failed}
      </p>
    </form>
  );
}
