"use client";

import { useRef, useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { products } from "@/data/products";
import { brand } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { normalizeContact, validateContact, type ContactErrors } from "@/lib/validation";

type Status = "idle" | "loading" | "success" | "error";

const issueTypes = ["Bug Report", "Feature Request", "Account / Billing", "General Question"] as const;

const inputClass =
  "w-full rounded-2xl border border-[#E8EAF0]/12 bg-[#080A0F]/85 px-4 py-3 text-[15px] text-[#E8EAF0] placeholder:text-[#E8EAF0]/35 transition-[border-color,box-shadow,background-color] duration-200 focus:border-[#555BFF] focus:bg-[#080A0F] focus:outline-none focus:ring-4 focus:ring-[#555BFF]/20";

/**
 * Structured product support and bug-report form for GR Studio Creator apps.
 */
export function SupportTicketForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [app, setApp] = useState(products[0]?.name ?? "KidLearn");
  const [issueType, setIssueType] = useState<string>(issueTypes[0]);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const device = String(formData.get("device") ?? "").trim();
    const details = String(formData.get("message") ?? "").trim();

    const payload = normalizeContact({
      name,
      email,
      subject: `Support [${app} - ${issueType}]`,
      message: [
        `Product: ${app}`,
        `Category: ${issueType}`,
        device ? `Device / OS: ${device}` : "Device / OS: Not specified",
        "",
        details,
      ].join("\n"),
    });

    const fieldErrors = validateContact(payload);
    if (fieldErrors.name || fieldErrors.email || fieldErrors.message) {
      setErrors({ name: fieldErrors.name, email: fieldErrors.email, message: fieldErrors.message });
      setStatus("idle");
      return;
    }

    setErrors({});
    setStatus("loading");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, _hp: formData.get("_hp") ?? "" }),
      });

      const result = (await response.json().catch(() => null)) as
        | { ok: boolean; message?: string; errors?: ContactErrors }
        | null;

      if (response.ok && result?.ok) {
        formRef.current?.reset();
        setStatus("success");
        return;
      }

      if (response.status === 503) {
        const subject = encodeURIComponent(payload.subject);
        const body = encodeURIComponent(payload.message);
        window.location.href = `mailto:${brand.email}?subject=${subject}&body=${body}`;
        setFeedback(`Your email app should open with a support ticket addressed to ${brand.email}.`);
        setStatus("error");
        return;
      }

      if (result?.errors) setErrors(result.errors);
      setFeedback(result?.message ?? `Unable to submit right now. Please email ${brand.email}.`);
      setStatus("error");
    } catch {
      setFeedback(`Connection error. Please try again or email ${brand.email}.`);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-[28px] border border-[#65D9E8]/35 bg-[#171B26]/85 p-8 shadow-[0_24px_70px_rgba(0,0,0,0.5)] backdrop-blur-md sm:p-10"
      >
        <div className="flex items-start gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#555BFF] text-white shadow-[0_0_24px_rgba(85,91,255,0.45)]">
            <Icon name="check" size={22} strokeWidth={2.4} />
          </span>
          <div>
            <p className="font-mono text-[11px] tracking-[0.16em] text-[#65D9E8] uppercase">Ticket Logged</p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#E8EAF0]">Support request sent</h3>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#E8EAF0]/75">
              Thanks for reporting this for <strong className="text-white">{app}</strong>. We&apos;ll review your details and reply to your email address.
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-5 inline-flex min-h-10 items-center rounded-full border border-[#E8EAF0]/15 bg-white/[0.04] px-4 py-2 font-mono text-xs text-[#E8EAF0]/80 transition-colors hover:border-[#65D9E8]/50 hover:text-white"
            >
              Submit another request
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[28px] border border-[#E8EAF0]/12 bg-[#171B26]/85 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.5)] backdrop-blur-md sm:p-8 lg:p-10"
    >
      <div className="grid gap-6 md:grid-cols-2">
        {/* Product Selector */}
        <div>
          <p className="font-mono text-[11px] tracking-wider text-[#E8EAF0]/75 uppercase">1. Select Product</p>
          <div role="group" aria-label="Select product" className="mt-2.5 flex flex-wrap gap-2">
            {[...products.map((p) => p.name), "Website / Other"].map((item) => {
              const active = app === item;
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setApp(item)}
                  className={cn(
                    "min-h-9 rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all",
                    active
                      ? "border-[#555BFF] bg-[#555BFF]/20 text-white shadow-[0_0_16px_rgba(85,91,255,0.25)]"
                      : "border-[#E8EAF0]/12 bg-[#080A0F]/60 text-[#E8EAF0]/70 hover:border-[#65D9E8]/40 hover:text-white",
                  )}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Selector */}
        <div>
          <p className="font-mono text-[11px] tracking-wider text-[#E8EAF0]/75 uppercase">2. Issue Type</p>
          <div role="group" aria-label="Select issue type" className="mt-2.5 flex flex-wrap gap-2">
            {issueTypes.map((type) => {
              const active = issueType === type;
              return (
                <button
                  key={type}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setIssueType(type)}
                  className={cn(
                    "min-h-9 rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all",
                    active
                      ? "border-[#65D9E8]/70 bg-[#65D9E8]/15 text-[#65D9E8]"
                      : "border-[#E8EAF0]/12 bg-[#080A0F]/60 text-[#E8EAF0]/70 hover:border-[#65D9E8]/40 hover:text-white",
                  )}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="support-name" className="block font-mono text-[11px] tracking-wider text-[#E8EAF0]/75 uppercase">
            Name
          </label>
          <input
            id="support-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={errors.name ? true : undefined}
            className={cn(inputClass, "mt-2", errors.name && "border-rose-400/70")}
          />
          {errors.name && <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="support-email" className="block font-mono text-[11px] tracking-wider text-[#E8EAF0]/75 uppercase">
            Email
          </label>
          <input
            id="support-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={errors.email ? true : undefined}
            className={cn(inputClass, "mt-2", errors.email && "border-rose-400/70")}
          />
          {errors.email && <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="support-device" className="block font-mono text-[11px] tracking-wider text-[#E8EAF0]/75 uppercase">
            Device / Android Version <span className="text-[#E8EAF0]/40">(Optional)</span>
          </label>
          <input
            id="support-device"
            name="device"
            type="text"
            placeholder="e.g. Samsung S23, Android 14"
            className={cn(inputClass, "mt-2")}
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="support-message" className="block font-mono text-[11px] tracking-wider text-[#E8EAF0]/75 uppercase">
          Details &amp; Steps to Reproduce
        </label>
        <textarea
          id="support-message"
          name="message"
          rows={4}
          required
          placeholder="Describe what happened, what you expected, or the feature you'd like to see..."
          aria-invalid={errors.message ? true : undefined}
          className={cn(inputClass, "mt-2 min-h-[120px] resize-y", errors.message && "border-rose-400/70")}
        />
        {errors.message && <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>}
      </div>

      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="support-hp">Leave this field empty</label>
        <input id="support-hp" name="_hp" type="text" tabIndex={-1} autoComplete="new-password" />
      </div>

      {status === "error" && feedback && (
        <div role="alert" className="mt-4 flex items-start gap-2.5 rounded-2xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-sm text-rose-200">
          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-rose-500 text-xs font-bold text-white">!</span>
          <p>{feedback}</p>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 border-t border-[#E8EAF0]/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[11px] text-[#E8EAF0]/55">
          Ticket tagged as <span className="text-[#65D9E8]">Support [{app} - {issueType}]</span>
        </p>
        <button
          type="submit"
          disabled={status === "loading"}
          className="sheen inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#555BFF] px-6 py-2.5 text-sm font-medium text-white shadow-[0_0_24px_rgba(85,91,255,0.4)] transition-all hover:-translate-y-0.5 hover:bg-[#6469ff] disabled:opacity-60"
        >
          <span>{status === "loading" ? "Sending..." : "Send Support Request"}</span>
          {status !== "loading" && <Icon name="arrow-right" size={16} />}
        </button>
      </div>
    </form>
  );
}
