"use client";

import { useRef, useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { brand } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { normalizeContact, validateContact, type ContactErrors } from "@/lib/validation";

type Status = "idle" | "loading" | "success" | "error";

const timeSlots = ["Morning (9 AM - 12 PM IST)", "Afternoon (12 PM - 5 PM IST)", "Evening (5 PM - 9 PM IST)", "Flexible"] as const;

const inputClass =
  "w-full rounded-2xl border border-[#E8EAF0]/12 bg-[#080A0F]/85 px-4 py-3 text-[15px] text-[#E8EAF0] placeholder:text-[#E8EAF0]/35 transition-[border-color,box-shadow,background-color] duration-200 focus:border-[#555BFF] focus:bg-[#080A0F] focus:outline-none focus:ring-4 focus:ring-[#555BFF]/20";

/**
 * Compact lead-capture form for requesting a free 15-minute discovery call or callback.
 */
export function QuickCallbackForm({ source = "Website" }: { source?: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [slot, setSlot] = useState<string>(timeSlots[3]);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const goal = String(formData.get("goal") ?? "").trim();

    const payload = normalizeContact({
      name,
      email,
      subject: `Discovery Call Request (${source})`,
      message: [
        `Source Page: ${source}`,
        `Preferred Time: ${slot}`,
        phone ? `WhatsApp / Phone: ${phone}` : "WhatsApp / Phone: Not provided",
        "",
        goal ? `Project Goal: ${goal}` : "Requesting a free 15-minute discovery call.",
      ].join("\n"),
    });

    const fieldErrors = validateContact(payload);
    if (fieldErrors.name || fieldErrors.email) {
      setErrors({ name: fieldErrors.name, email: fieldErrors.email });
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
        window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(payload.message)}`;
        setFeedback(`Your email app should open with a callback request addressed to ${brand.email}.`);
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
        className="rounded-[28px] border border-[#65D9E8]/35 bg-[#171B26]/85 p-7 shadow-[0_24px_70px_rgba(0,0,0,0.45)] backdrop-blur-md sm:p-9"
      >
        <div className="flex items-start gap-4">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#555BFF] text-white shadow-[0_0_24px_rgba(85,91,255,0.45)]">
            <Icon name="check" size={20} strokeWidth={2.4} />
          </span>
          <div>
            <p className="font-mono text-[11px] tracking-[0.16em] text-[#65D9E8] uppercase">Callback Scheduled</p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#E8EAF0]">
              We&apos;ll reach out shortly
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#E8EAF0]/75">
              Govind Rajput will follow up on your email or WhatsApp for your preferred time window ({slot}).
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-4 inline-flex min-h-9 items-center rounded-full border border-[#E8EAF0]/15 bg-white/[0.04] px-4 py-1.5 font-mono text-xs text-[#E8EAF0]/80 transition-colors hover:border-[#65D9E8]/50 hover:text-white"
            >
              Send another request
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
      className="rounded-[28px] border border-[#555BFF]/30 bg-[#171B26]/85 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.45)] backdrop-blur-md sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8EAF0]/10 pb-5">
        <div>
          <p className="font-mono text-[11px] tracking-[0.16em] text-[#65D9E8] uppercase">
            Free 15-Min Discovery Call
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-[#E8EAF0]">
            Request a Callback
          </h3>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
          <span className="size-1.5 rounded-full bg-emerald-400" />
          Founder Direct
        </span>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label htmlFor={`cb-name-${source}`} className="block font-mono text-[11px] tracking-wider text-[#E8EAF0]/75 uppercase">
            Name
          </label>
          <input
            id={`cb-name-${source}`}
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
          <label htmlFor={`cb-email-${source}`} className="block font-mono text-[11px] tracking-wider text-[#E8EAF0]/75 uppercase">
            Email
          </label>
          <input
            id={`cb-email-${source}`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={errors.email ? true : undefined}
            className={cn(inputClass, "mt-2", errors.email && "border-rose-400/70")}
          />
          {errors.email && <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor={`cb-phone-${source}`} className="block font-mono text-[11px] tracking-wider text-[#E8EAF0]/75 uppercase">
            WhatsApp / Phone <span className="text-[#E8EAF0]/40">(Optional)</span>
          </label>
          <input
            id={`cb-phone-${source}`}
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98..."
            className={cn(inputClass, "mt-2")}
          />
        </div>

        <div>
          <label htmlFor={`cb-goal-${source}`} className="block font-mono text-[11px] tracking-wider text-[#E8EAF0]/75 uppercase">
            What are you building?
          </label>
          <input
            id={`cb-goal-${source}`}
            name="goal"
            type="text"
            placeholder="e.g. Android app, SaaS MVP..."
            className={cn(inputClass, "mt-2")}
          />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#E8EAF0]/10 pt-5">
        <div role="group" aria-label="Preferred callback time" className="flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-[11px] tracking-wider text-[#E8EAF0]/55 uppercase">Best Time:</span>
          {timeSlots.map((item) => {
            const active = slot === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => setSlot(item)}
                className={cn(
                  "rounded-full border px-3 py-1 font-mono text-[11px] transition-colors",
                  active
                    ? "border-[#555BFF] bg-[#555BFF]/20 text-white"
                    : "border-[#E8EAF0]/12 bg-[#080A0F]/60 text-[#E8EAF0]/65 hover:text-white",
                )}
              >
                {item}
              </button>
            );
          })}
        </div>

        <button
          type="submit"
          disabled={status === "loading"}
          className="sheen inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#555BFF] px-6 py-2.5 text-sm font-medium text-white shadow-[0_0_24px_rgba(85,91,255,0.4)] transition-all hover:-translate-y-0.5 hover:bg-[#6469ff] disabled:opacity-60"
        >
          <span>{status === "loading" ? "Sending..." : "Book Free Call"}</span>
          {status !== "loading" && <Icon name="arrow-right" size={16} />}
        </button>
      </div>

      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`cb-hp-${source}`}>Leave this field empty</label>
        <input id={`cb-hp-${source}`} name="_hp" type="text" tabIndex={-1} autoComplete="new-password" />
      </div>

      {status === "error" && feedback && (
        <div role="alert" className="mt-4 flex items-start gap-2.5 rounded-2xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-sm text-rose-200">
          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-rose-500 text-xs font-bold text-white">!</span>
          <p>{feedback}</p>
        </div>
      )}
    </form>
  );
}
