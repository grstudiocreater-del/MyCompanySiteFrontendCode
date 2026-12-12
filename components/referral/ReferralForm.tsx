"use client";

import { useRef, useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { brand } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { normalizeContact, validateContact } from "@/lib/validation";

const inputClass =
  "w-full rounded-2xl border border-[#E8EAF0]/12 bg-[#080A0F]/85 px-4 py-3 text-[15px] text-[#E8EAF0] placeholder:text-[#E8EAF0]/35 focus:border-[#555BFF] focus:outline-none focus:ring-4 focus:ring-[#555BFF]/20";

/**
 * Client referral registration form with self-referral prevention and no unconfigured reward claims.
 */
export function ReferralForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;

    const formData = new FormData(event.currentTarget);
    const referrerName = String(formData.get("referrerName") ?? "").trim();
    const referrerEmail = String(formData.get("referrerEmail") ?? "").trim().toLowerCase();
    const referredName = String(formData.get("referredName") ?? "").trim();
    const referredEmail = String(formData.get("referredEmail") ?? "").trim().toLowerCase();
    const projectSummary = String(formData.get("projectSummary") ?? "").trim();

    if (referrerEmail && referredEmail && referrerEmail === referredEmail) {
      setError("Self-referrals are not permitted. Please enter a different contact email for the referred client.");
      return;
    }

    const payload = normalizeContact({
      name: referrerName,
      email: referrerEmail,
      subject: `Client Referral: ${referredName || referredEmail}`,
      message: [
        `Referrer: ${referrerName} (${referrerEmail})`,
        `Referred Client: ${referredName || "Not provided"} (${referredEmail || "Not provided"})`,
        "",
        `Project Context:\n${projectSummary}`,
      ].join("\n"),
    });

    const validation = validateContact(payload);
    if (Object.keys(validation).length > 0) {
      setError(Object.values(validation)[0] ?? "Please check your referral details.");
      return;
    }

    setError("");
    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, _hp: formData.get("_hp") ?? "" }),
      });

      const result = (await response.json().catch(() => null)) as { ok?: boolean; message?: string } | null;
      if (response.ok && result?.ok) {
        formRef.current?.reset();
        setStatus("success");
        return;
      }

      setError(result?.message ?? `Unable to register referral. Please email ${brand.email}.`);
      setStatus("idle");
    } catch {
      setError(`Connection error. Please try again or email ${brand.email}.`);
      setStatus("idle");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-[28px] border border-[#65D9E8]/35 bg-[#171B26]/85 p-8">
        <h2 className="font-display text-2xl font-bold text-white">Referral Submitted for Review</h2>
        <p className="mt-2 text-sm text-[#E8EAF0]/75">
          We&apos;ve logged your referral introduction and will follow up once reviewed.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-4 rounded-full border border-[#E8EAF0]/15 bg-white/[0.04] px-4 py-1.5 font-mono text-xs text-[#E8EAF0]"
        >
          Submit another referral
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="rounded-[28px] border border-[#E8EAF0]/12 bg-[#171B26]/85 p-6 sm:p-8">
      <div className="rounded-2xl border border-[#65D9E8]/25 bg-[#080A0F]/75 p-4 text-xs leading-relaxed text-[#E8EAF0]/75">
        <strong>Program Notice:</strong> Referral terms and rewards are configured per partnership agreement (no fixed public reward is advertised here). Self-referrals and duplicate submissions are filtered automatically.
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="ref-your-name" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">Your Name *</label>
          <input id="ref-your-name" name="referrerName" type="text" required placeholder="Your full name" className={cn(inputClass, "mt-2")} />
        </div>
        <div>
          <label htmlFor="ref-your-email" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">Your Email *</label>
          <input id="ref-your-email" name="referrerEmail" type="email" required placeholder="you@company.com" className={cn(inputClass, "mt-2")} />
        </div>
        <div>
          <label htmlFor="ref-client-name" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">Referred Contact Name *</label>
          <input id="ref-client-name" name="referredName" type="text" required placeholder="Client name" className={cn(inputClass, "mt-2")} />
        </div>
        <div>
          <label htmlFor="ref-client-email" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">Referred Contact Email *</label>
          <input id="ref-client-email" name="referredEmail" type="email" required placeholder="client@company.com" className={cn(inputClass, "mt-2")} />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="ref-summary" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">Project Details *</label>
        <textarea
          id="ref-summary"
          name="projectSummary"
          rows={4}
          required
          placeholder="What is the referred client looking to build?"
          className={cn(inputClass, "mt-2")}
        />
      </div>

      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="ref-hp">Leave this field empty</label>
        <input id="ref-hp" name="_hp" type="text" tabIndex={-1} autoComplete="new-password" />
      </div>

      {error && <p role="alert" className="mt-4 text-sm text-rose-400">{error}</p>}

      <div className="mt-6 flex justify-end">
        <button
          type="submit"
          disabled={status === "loading"}
          className="sheen inline-flex min-h-11 items-center gap-2 rounded-full bg-[#555BFF] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#6469ff] disabled:opacity-60"
        >
          <span>{status === "loading" ? "Submitting..." : "Register Referral"}</span>
          {status !== "loading" && <Icon name="arrow-right" size={16} />}
        </button>
      </div>
    </form>
  );
}
