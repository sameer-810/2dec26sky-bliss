"use client";

import { AlertCircle, Loader2, Send } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { subjects, validateEnquiry, type EnquiryField, type ErrorCode } from "@/lib/contact-schema";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

type Status = "idle" | "sending" | "success" | "error";
type Props = { locale: Locale; t: Dictionary["form"]; subjectLabels: Record<(typeof subjects)[number], string>; contactLine: ReactNode };

/** Keeps phone numbers inside translated RTL text in left-to-right order. */
const isolateNumbers = (text: string) => text.split(/(\+[\d\s-]*\d)/).map((part, i) => (i % 2 ? <bdi key={i} dir="ltr">{part}</bdi> : part));

const inputClass =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-ink outline-none transition-[border-color,box-shadow] placeholder:text-muted/60 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 aria-[invalid=true]:border-red-500 aria-[invalid=true]:focus:ring-red-500/15";

export function ContactForm({ locale, t, subjectLabels, contactLine }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const startedAt = useRef(Date.now());
  const [errors, setErrors] = useState<Partial<Record<EnquiryField, ErrorCode>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState(t.errorText);

  // Preselect the subject when arriving from a service page (?subject=sea-freight).
  useEffect(() => {
    const preset = new URLSearchParams(window.location.search).get("subject");
    const select = formRef.current?.elements.namedItem("subject");
    if (preset && select instanceof HTMLSelectElement && (subjects as readonly string[]).includes(preset)) select.value = preset;
  }, []);

  const read = () => Object.fromEntries(new FormData(formRef.current ?? undefined)) as Record<string, string>;

  function checkField(name: EnquiryField) {
    const result = validateEnquiry(read());
    setErrors((prev) => ({ ...prev, [name]: result.ok ? undefined : result.errors[name] }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = read();
    const result = validateEnquiry(values);
    if (!result.ok) {
      setErrors(result.errors);
      const first = Object.keys(result.errors)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...result.data, website: values.website ?? "", startedAt: startedAt.current, locale }),
      });
      const json = (await res.json()) as { success: boolean; message: string; errors: Partial<Record<EnquiryField, ErrorCode>> | null };
      if (res.ok && json.success) {
        setStatus("success");
        formRef.current?.reset();
        return;
      }
      if (res.status === 422 && json.errors) setErrors(json.errors);
      setErrorMessage(res.status === 429 ? t.errorRateLimited : t.errorText);
      setStatus("error");
    } catch {
      setErrorMessage(t.errorText);
      setStatus("error");
    }
  }

  const field = (name: EnquiryField, label: string, control: ReactNode, opts: { required?: boolean; hint?: string; className?: string } = {}) => (
    <div className={opts.className}>
      <label htmlFor={`f-${name}`} className="mb-2 block text-sm font-semibold text-ink">
        {label}
        {opts.required && <span className="text-brand-500"> *</span>}
      </label>
      {control}
      {opts.hint && !errors[name] && (
        <p id={`f-${name}-hint`} className="mt-1.5 text-xs text-muted">
          {isolateNumbers(opts.hint)}
        </p>
      )}
      <AnimatePresence>
        {errors[name] && (
          <motion.p id={`f-${name}-error`} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600" role="alert">
            <AlertCircle className="size-3.5 shrink-0" aria-hidden />
            {isolateNumbers(t.errors[errors[name] as ErrorCode])}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );

  const aria = (name: EnquiryField, hint = false) => ({
    id: `f-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `f-${name}-error` : hint ? `f-${name}-hint` : undefined,
    onBlur: () => checkField(name),
    className: inputClass,
  });

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div key="success" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="flex flex-col items-center py-16 text-center" role="status">
            <svg viewBox="0 0 52 52" className="size-20" aria-hidden>
              <motion.circle cx="26" cy="26" r="24" fill="none" stroke="#0b8ac7" strokeWidth="2.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }} />
              <motion.path d="M15 27 l7 7 l15 -15" fill="none" stroke="#0b8ac7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.5 }} />
            </svg>
            <h3 className="mt-6 font-display text-2xl font-bold text-navy-900">{t.successTitle}</h3>
            <p className="mt-2 text-muted">{t.successText}</p>
            <button
              type="button"
              onClick={() => {
                startedAt.current = Date.now();
                setStatus("idle");
              }}
              className="mt-8 rounded-full border border-line px-6 py-3 font-semibold text-ink transition-colors hover:border-brand-500 hover:text-brand-600"
            >
              {t.sendAnother}
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" ref={formRef} noValidate onSubmit={onSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid gap-5 sm:grid-cols-2">
            {field("firstName", t.firstName, <input type="text" dir="auto" autoComplete="given-name" required maxLength={60} {...aria("firstName")} />, { required: true })}
            {field("lastName", t.lastName, <input type="text" dir="auto" autoComplete="family-name" required maxLength={60} {...aria("lastName")} />, { required: true })}
            {field("email", t.email, <input type="email" autoComplete="email" required maxLength={120} dir="ltr" {...aria("email")} />, { required: true })}
            {field("company", t.company, <input type="text" dir="auto" autoComplete="organization" maxLength={120} {...aria("company")} />)}

            <fieldset className="sm:col-span-2">
              <legend className="mb-2 text-sm font-semibold text-ink">
                {t.preferredContact}
                <span className="text-brand-500"> *</span>
              </legend>
              <div className="flex flex-wrap gap-3">
                {(["email", "phone"] as const).map((v) => (
                  <label key={v} className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-line px-4 py-3 text-sm font-medium transition-colors has-[:checked]:border-brand-500 has-[:checked]:bg-brand-50 has-[:checked]:text-brand-700">
                    <input type="radio" name="preferredContact" value={v} defaultChecked={v === "email"} className="size-4 accent-brand-500" />
                    {v === "email" ? t.preferredEmail : t.preferredPhone}
                  </label>
                ))}
              </div>
            </fieldset>

            {field("phone", t.phone, <input type="tel" autoComplete="tel" required maxLength={25} dir="ltr" placeholder="+91 81045 55437" {...aria("phone", true)} />, { required: true, hint: t.phoneHint })}
            {field("skype", t.skype, <input type="text" maxLength={60} dir="ltr" {...aria("skype")} />)}

            {field(
              "subject",
              t.subject,
              <select required defaultValue="" {...aria("subject")}>
                <option value="" disabled>
                  {t.subjectPlaceholder}
                </option>
                {subjects.map((s) => (
                  <option key={s} value={s}>
                    {subjectLabels[s]}
                  </option>
                ))}
              </select>,
              { required: true, className: "sm:col-span-2" },
            )}
            {field("message", t.message, <textarea dir="auto" rows={6} required maxLength={3000} placeholder={t.messagePlaceholder} {...aria("message")} />, { required: true, className: "sm:col-span-2" })}

            {/* Honeypot: hidden from people and assistive tech, filled in by bots. */}
            <div aria-hidden className="absolute -start-[9999px] size-px overflow-hidden">
              <label>
                Website
                <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <AnimatePresence>
              {status === "error" && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="sm:col-span-2" role="alert">
                  <div className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                    <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden />
                    <div>
                      <p className="font-semibold">{t.errorTitle}</p>
                      <p className="mt-1">{errorMessage}</p>
                      <div className="mt-2">{contactLine}</div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="sm:col-span-2">
              <motion.button
                type="submit"
                disabled={status === "sending"}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-brand-500 px-8 py-4 font-semibold text-white shadow-lg shadow-brand-500/25 transition-colors hover:bg-brand-600 disabled:cursor-wait disabled:opacity-80 sm:w-auto"
              >
                {status === "sending" ? <Loader2 className="size-5 animate-spin" aria-hidden /> : <Send className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" aria-hidden />}
                <span aria-live="polite">{status === "sending" ? t.sending : t.submit}</span>
              </motion.button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
