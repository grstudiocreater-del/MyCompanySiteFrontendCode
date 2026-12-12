"use client";

import { useSearchParams } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { trackEvent } from "@/lib/analytics";
import { brand } from "@/lib/brand";
import { cn } from "@/lib/utils";
import {
  CONTACT_LIMITS,
  normalizeContact,
  validateContact,
  type ContactErrors,
  type ContactField,
} from "@/lib/validation";

type Status = "idle" | "loading" | "success" | "error";

const fields: Array<{
  name: ContactField;
  label: string;
  type?: string;
  autoComplete?: string;
  multiline?: boolean;
  placeholder: string;
}> = [
  { name: "name", label: "Name", autoComplete: "name", placeholder: "Your name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "you@example.com" },
  { name: "subject", label: "Subject", placeholder: "What's this about?" },
  { name: "message", label: "Message", multiline: true, placeholder: "Tell us a little about your idea or question…" },
];

const inputClass =
  "w-full rounded-2xl border border-[#E8EAF0]/12 bg-[#080A0F]/85 px-4 py-3.5 text-[16px] text-[#E8EAF0] placeholder:text-[#E8EAF0]/35 transition-[border-color,box-shadow,background-color] duration-200 focus:border-[#555BFF] focus:bg-[#080A0F] focus:outline-none focus:ring-4 focus:ring-[#555BFF]/20";

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const searchParams = useSearchParams();
  const initialSubject = searchParams.get("subject") ?? undefined;
  const initialMessage = searchParams.get("message") ?? undefined;
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [message, setMessage] = useState("");

  function focusFirstError(fieldErrors: ContactErrors) {
    const first = fields.find((field) => fieldErrors[field.name]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus();
  }

  function openEmailDraft(data: ReturnType<typeof normalizeContact>) {
    const subject = encodeURIComponent(`[Website] ${data.subject}`);
    const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject}\n\n${data.message}`);
    window.location.href = `mailto:${brand.email}?subject=${subject}&body=${body}`;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;

    const formData = new FormData(event.currentTarget);
    const data = normalizeContact(Object.fromEntries(formData));
    const fieldErrors = validateContact(data);

    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      setStatus("idle");
      focusFirstError(fieldErrors);
      return;
    }

    setErrors({});
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, _hp: formData.get("_hp") ?? "" }),
      });
      const result = (await response.json().catch(() => null)) as
        | { ok: boolean; message?: string; errors?: ContactErrors }
        | null;

      if (response.ok && result?.ok) {
        trackEvent("contact_form_submitted");
        formRef.current?.reset();
        setStatus("success");
        return;
      }

      // A local email app is a useful fallback until a server delivery provider is configured.
      if (response.status === 503) {
        openEmailDraft(data);
        setMessage(`Your email app should open with a message addressed to ${brand.email}.`);
        setStatus("error");
        return;
      }

      if (result?.errors) {
        setErrors(result.errors);
        focusFirstError(result.errors);
      }
      setMessage(result?.message ?? `Something went wrong. Please try again or email ${brand.email}.`);
      setStatus("error");
    } catch {
      setMessage(`We couldn't reach the server. Check your connection and try again, or email ${brand.email}.`);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex min-h-[440px] flex-col items-start justify-center rounded-[28px] border border-[#65D9E8]/35 bg-[#171B26]/85 p-8 shadow-[0_24px_70px_rgba(0,0,0,0.55)] backdrop-blur-md sm:p-12"
      >
        <span className="grid size-14 place-items-center rounded-full bg-[#555BFF] text-white shadow-[0_0_28px_rgba(85,91,255,0.45)] animate-settle">
          <Icon name="check" size={26} strokeWidth={2.4} />
        </span>
        <p className="mt-6 font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">Transmission Confirmed</p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#E8EAF0]">
          Message sent. Thank you!
        </h2>
        <p className="mt-3 max-w-md leading-relaxed text-[#E8EAF0]/75">
          We&apos;ve received your message. Any reply will go to the email address you provided.
        </p>
        <Button
          variant="secondary"
          className="mt-8 border-[#E8EAF0]/20 bg-white/[0.04] text-[#E8EAF0] hover:border-[#65D9E8]/50 hover:bg-white/[0.09]"
          onClick={() => setStatus("idle")}
        >
          Send another message
        </Button>
      </div>
    );
  }

  const loading = status === "loading";

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="contact-form-title"
      aria-busy={loading}
      className="relative overflow-hidden rounded-[28px] border border-[#E8EAF0]/12 bg-[#171B26]/85 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.5)] backdrop-blur-md sm:p-10"
    >
      {/* Top prism hairline */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#555BFF]/60 to-transparent"
      />

      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] tracking-[0.16em] text-[#65D9E8] uppercase">Direct Inquiry</p>
          <h2 id="contact-form-title" className="mt-1.5 font-display text-2xl font-bold tracking-[-0.02em] text-[#E8EAF0]">
            Send us a message
          </h2>
        </div>
        <p className="font-mono text-xs text-[#E8EAF0]/50">All fields required</p>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {fields.map((field) => {
          const error = errors[field.name];
          const id = `contact-${field.name}`;
          const errorId = `${id}-error`;
          const shared = {
            id,
            name: field.name,
            required: true,
            placeholder: field.placeholder,
            defaultValue:
              field.name === "subject"
                ? initialSubject
                : field.name === "message"
                  ? initialMessage
                  : undefined,
            disabled: loading,
            maxLength: field.name === "message" ? CONTACT_LIMITS.message : CONTACT_LIMITS[field.name],
            "aria-invalid": error ? true : undefined,
            "aria-describedby": error ? errorId : undefined,
            className: cn(
              inputClass,
              error && "border-red-400/70 focus:border-red-400 focus:ring-red-400/20",
            ),
          };

          return (
            <div key={field.name} className={cn(field.multiline || field.name === "subject" ? "sm:col-span-2" : undefined)}>
              <label htmlFor={id} className="mb-2 block font-mono text-xs tracking-wider text-[#E8EAF0]/80 uppercase">
                {field.label}
              </label>
              {field.multiline ? (
                <textarea {...shared} rows={6} className={cn(shared.className, "resize-y")} />
              ) : (
                <input {...shared} type={field.type ?? "text"} autoComplete={field.autoComplete} />
              )}
              {error && (
                <p id={errorId} className="mt-2 flex items-center gap-1.5 text-sm text-red-400">
                  <span aria-hidden className="grid size-4 place-items-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                    !
                  </span>
                  {error}
                </p>
              )}
            </div>
          );
        })}

        {/* Honeypot — hidden from people and assistive tech */}
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="contact-hp">Leave this field empty</label>
          <input id="contact-hp" name="_hp" type="text" tabIndex={-1} autoComplete="new-password" />
        </div>
      </div>

      <div aria-live="polite" className="empty:hidden">
        {status === "error" && message && (
          <div role="alert" className="mt-6 flex gap-3 rounded-2xl border border-red-500/35 bg-red-950/50 p-4 text-sm leading-relaxed text-red-200">
            <span aria-hidden className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-red-500 text-[11px] font-bold text-white">
              !
            </span>
            <p>{message}</p>
          </div>
        )}
      </div>

      <div className="mt-8 flex flex-col gap-4 border-t border-[#E8EAF0]/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          size="lg"
          disabled={loading}
          arrow={!loading}
          className="sheen bg-[#555BFF] bg-none shadow-[0_0_24px_rgba(85,91,255,0.4)] hover:bg-[#6469ff] sm:min-w-44"
        >
          {loading ? (
            <>
              <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Sending…
            </>
          ) : (
            "Send message"
          )}
        </Button>
        <p className="text-sm text-[#E8EAF0]/60">
          Prefer email?{" "}
          <a
            href={`mailto:${brand.email}`}
            className="font-medium text-[#E8EAF0] underline decoration-[#E8EAF0]/30 underline-offset-4 transition-colors hover:text-[#65D9E8]"
          >
            {brand.email}
          </a>
        </p>
      </div>
    </form>
  );
}
