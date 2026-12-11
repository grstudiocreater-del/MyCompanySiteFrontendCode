"use client";

import { useRef, useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { brand } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { normalizeContact, validateContact, type ContactErrors } from "@/lib/validation";

type BetaAccessFormProps = {
  productName: string;
  packageId?: string;
};

type Status = "idle" | "loading" | "success" | "error";

const inputClass =
  "w-full rounded-2xl border border-[#E8EAF0]/12 bg-[#080A0F]/85 px-4 py-3 text-[15px] text-[#E8EAF0] placeholder:text-[#E8EAF0]/35 transition-[border-color,box-shadow,background-color] duration-200 focus:border-[#555BFF] focus:bg-[#080A0F] focus:outline-none focus:ring-4 focus:ring-[#555BFF]/20";

/**
 * Allows visitors to request access to a Google Play closed-testing track.
 */
export function BetaAccessForm({ productName, packageId }: BetaAccessFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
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

    const payload = normalizeContact({
      name,
      email,
      subject: `Beta Access Request: ${productName}`,
      message: [
        `App: ${productName}${packageId ? ` (${packageId})` : ""}`,
        `Google Play Email: ${email}`,
        device ? `Device / Android OS: ${device}` : "Device / Android OS: Not specified",
        "",
        `Please add my Google Play account to the ${productName} closed-testing track.`,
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
        const subject = encodeURIComponent(`Join ${productName} Closed Testing`);
        const body = encodeURIComponent(payload.message);
        window.location.href = `mailto:${brand.email}?subject=${subject}&body=${body}`;
        setFeedback(`Your email app should open with a beta request addressed to ${brand.email}.`);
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
            <p className="font-mono text-[11px] tracking-[0.16em] text-[#65D9E8] uppercase">
              Beta Request Received
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#E8EAF0]">
              You&apos;re on the list for {productName}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#E8EAF0]/75">
              We&apos;ll add your Google Play email to the closed-testing track and send an invite link shortly.
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-4 inline-flex min-h-9 items-center rounded-full border border-[#E8EAF0]/15 bg-white/[0.04] px-4 py-1.5 font-mono text-xs text-[#E8EAF0]/80 transition-colors hover:border-[#65D9E8]/50 hover:text-white"
            >
              Request for another account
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
      className="rounded-[28px] border border-[#A477FF]/25 bg-[#171B26]/85 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.45)] backdrop-blur-md sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8EAF0]/10 pb-5">
        <div>
          <p className="font-mono text-[11px] tracking-[0.16em] text-[#A477FF] uppercase">
            Closed Testing Access
          </p>
          <h3 className="mt-1 font-display text-xl font-bold tracking-[-0.02em] text-[#E8EAF0] sm:text-2xl">
            Join the {productName} Beta Track
          </h3>
        </div>
        <span className="rounded-full border border-[#A477FF]/35 bg-[#A477FF]/10 px-3 py-1 font-mono text-[11px] text-[#A477FF] uppercase">
          Google Play Opt-In
        </span>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-[#E8EAF0]/70">
        Enter the Google Play email address you use on your Android device and we&apos;ll invite you to the closed-testing release.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="beta-name" className="block font-mono text-[11px] tracking-wider text-[#E8EAF0]/75 uppercase">
            Your Name
          </label>
          <input
            id="beta-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Alex Rivera"
            aria-invalid={errors.name ? true : undefined}
            className={cn(inputClass, "mt-2", errors.name && "border-rose-400/70")}
          />
          {errors.name && <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="beta-email" className="block font-mono text-[11px] tracking-wider text-[#E8EAF0]/75 uppercase">
            Google Play Email
          </label>
          <input
            id="beta-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@gmail.com"
            aria-invalid={errors.email ? true : undefined}
            className={cn(inputClass, "mt-2", errors.email && "border-rose-400/70")}
          />
          {errors.email && <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="beta-device" className="block font-mono text-[11px] tracking-wider text-[#E8EAF0]/75 uppercase">
            Device / Android OS <span className="text-[#E8EAF0]/40">(Optional)</span>
          </label>
          <input
            id="beta-device"
            name="device"
            type="text"
            placeholder="e.g. Pixel 8, Android 15"
            className={cn(inputClass, "mt-2")}
          />
        </div>
      </div>

      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="beta-hp">Leave this field empty</label>
        <input id="beta-hp" name="_hp" type="text" tabIndex={-1} autoComplete="new-password" />
      </div>

      {status === "error" && feedback && (
        <div role="alert" className="mt-4 flex items-start gap-2.5 rounded-2xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-sm text-rose-200">
          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-rose-500 text-xs font-bold text-white">!</span>
          <p>{feedback}</p>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[11px] text-[#E8EAF0]/50">
          Sent directly to {brand.email}
        </p>
        <button
          type="submit"
          disabled={status === "loading"}
          className="sheen inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#555BFF] px-6 py-2.5 text-sm font-medium text-white shadow-[0_0_24px_rgba(85,91,255,0.4)] transition-all hover:-translate-y-0.5 hover:bg-[#6469ff] disabled:opacity-60"
        >
          <span>{status === "loading" ? "Submitting..." : "Request Beta Access"}</span>
          {status !== "loading" && <Icon name="arrow-right" size={16} />}
        </button>
      </div>
    </form>
  );
}
