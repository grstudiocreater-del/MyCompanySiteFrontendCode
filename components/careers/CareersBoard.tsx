"use client";

import { useRef, useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { brand } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { normalizeContact, validateContact, type ContactErrors } from "@/lib/validation";

const tracks = ["Engineering Role", "Internship Opportunity", "Freelance Collaboration"] as const;

const inputClass =
  "w-full rounded-2xl border border-[#E8EAF0]/12 bg-[#080A0F]/85 px-4 py-3 text-[15px] text-[#E8EAF0] placeholder:text-[#E8EAF0]/35 focus:border-[#555BFF] focus:outline-none focus:ring-4 focus:ring-[#555BFF]/20";

/**
 * Honest careers & collaboration inquiry board.
 * Displays only genuine open opportunities (none fabricated) plus a collaboration inquiry form.
 */
export function CareersBoard() {
  const formRef = useRef<HTMLFormElement>(null);
  const [track, setTrack] = useState<(typeof tracks)[number]>("Freelance Collaboration");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const skills = String(formData.get("skills") ?? "").trim();
    const portfolio = String(formData.get("portfolio") ?? "").trim();
    const note = String(formData.get("message") ?? "").trim();

    const payload = normalizeContact({
      name,
      email,
      subject: `Careers / Collaboration [${track}]: ${name}`,
      message: [
        `Track: ${track}`,
        `Skills / Stack: ${skills || "Not specified"}`,
        `Portfolio / Resume / GitHub Link: ${portfolio || "Not provided"}`,
        "",
        note,
      ].join("\n"),
    });

    const fieldErrors = validateContact(payload);
    if (fieldErrors.name || fieldErrors.email || fieldErrors.message) {
      setErrors({ name: fieldErrors.name, email: fieldErrors.email, message: fieldErrors.message });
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

      const result = (await response.json().catch(() => null)) as { ok?: boolean; message?: string } | null;
      if (response.ok && result?.ok) {
        formRef.current?.reset();
        setStatus("success");
        return;
      }

      setFeedback(result?.message ?? `Unable to submit right now. Please email ${brand.email}.`);
      setStatus("error");
    } catch {
      setFeedback(`Connection error. Please try again or email ${brand.email}.`);
      setStatus("error");
    }
  }

  return (
    <div className="space-y-12">
      {/* Honest Open Positions State */}
      <div className="rounded-[28px] border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6 sm:p-8">
        <p className="font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">Open Opportunities</p>
        <h2 className="mt-2 font-display text-2xl font-bold text-[#E8EAF0]">Current Openings &amp; Collaboration</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#E8EAF0]/75">
          We only publish verified openings here. While no fixed full-time job postings are currently listed, we welcome inquiries from skilled mobile, web, backend, and UI/UX collaborators for upcoming projects and internships.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            { title: "Engineering Roles", desc: "Mobile (Kotlin, Swift, React Native, Flutter), Web (Next.js/React), and Backend (Node, Go, Python)." },
            { title: "Internship Opportunities", desc: "Hands-on product engineering mentorship across live web and mobile codebases." },
            { title: "Freelance Collaboration", desc: "Specialist engineers and designers for scoped project sprints." },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-[#E8EAF0]/10 bg-[#080A0F]/75 p-5">
              <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#E8EAF0]/65">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Application / Collaboration Form */}
      {status === "success" ? (
        <div role="status" className="rounded-[28px] border border-[#65D9E8]/35 bg-[#171B26]/85 p-8">
          <h3 className="font-display text-2xl font-bold text-white">Application / Inquiry Sent</h3>
          <p className="mt-2 text-sm text-[#E8EAF0]/75">
            Thank you for reaching out. We&apos;ll review your profile and get in touch if there&apos;s a fit.
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-4 rounded-full border border-[#E8EAF0]/15 bg-white/[0.04] px-4 py-1.5 font-mono text-xs text-[#E8EAF0]"
          >
            Submit another inquiry
          </button>
        </div>
      ) : (
        <form ref={formRef} onSubmit={handleSubmit} noValidate className="rounded-[28px] border border-[#E8EAF0]/12 bg-[#171B26]/85 p-6 sm:p-8">
          <p className="font-mono text-xs tracking-[0.16em] text-[#A477FF] uppercase">Apply or Collaborate</p>
          <h3 className="mt-1 font-display text-2xl font-bold text-white">Send Your Profile</h3>

          <div className="mt-4 flex flex-wrap gap-2">
            {tracks.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={track === item}
                onClick={() => setTrack(item)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors",
                  track === item
                    ? "border-[#555BFF] bg-[#555BFF]/20 text-white"
                    : "border-[#E8EAF0]/12 bg-[#080A0F]/65 text-[#E8EAF0]/70 hover:text-white",
                )}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="car-name" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">Name *</label>
              <input id="car-name" name="name" type="text" required placeholder="Your name" className={cn(inputClass, "mt-2")} />
              {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="car-email" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">Email *</label>
              <input id="car-email" name="email" type="email" required placeholder="you@example.com" className={cn(inputClass, "mt-2")} />
              {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="car-skills" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">Primary Skills / Stack</label>
              <input id="car-skills" name="skills" type="text" placeholder="e.g. Kotlin, Next.js, Go, UI/UX" className={cn(inputClass, "mt-2")} />
            </div>
            <div>
              <label htmlFor="car-portfolio" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">Resume / GitHub / Portfolio URL</label>
              <input id="car-portfolio" name="portfolio" type="url" placeholder="https://github.com/..." className={cn(inputClass, "mt-2")} />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="car-message" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">About Your Work *</label>
            <textarea
              id="car-message"
              name="message"
              rows={4}
              required
              placeholder="Tell us about projects you've shipped and how you'd like to collaborate..."
              className={cn(inputClass, "mt-2")}
            />
            {errors.message && <p className="mt-1 text-xs text-rose-400">{errors.message}</p>}
          </div>

          <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="car-hp">Leave this field empty</label>
            <input id="car-hp" name="_hp" type="text" tabIndex={-1} autoComplete="new-password" />
          </div>

          {status === "error" && feedback && <p role="alert" className="mt-4 text-sm text-rose-300">{feedback}</p>}

          <div className="mt-6 flex justify-end">
            <button
              type="submit"
              disabled={status === "loading"}
              className="sheen inline-flex min-h-11 items-center gap-2 rounded-full bg-[#555BFF] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#6469ff] disabled:opacity-60"
            >
              <span>{status === "loading" ? "Sending..." : "Submit Application"}</span>
              {status !== "loading" && <Icon name="arrow-right" size={16} />}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
