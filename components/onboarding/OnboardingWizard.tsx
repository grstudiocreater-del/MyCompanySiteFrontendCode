"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { brand } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { normalizeContact, validateContact } from "@/lib/validation";

const STORAGE_KEY = "gr_onboarding_draft_v1";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const steps = [
  "Client Info",
  "Project Info",
  "Business Goals",
  "Technical Scope",
  "Design References",
  "File Attachments",
  "Stakeholders",
  "Review & Submit",
] as const;

type OnboardingDraft = {
  clientName: string;
  clientEmail: string;
  companyName: string;
  projectTitle: string;
  projectSummary: string;
  businessGoals: string;
  targetUsers: string;
  platforms: string;
  techPreferences: string;
  designLinks: string;
  attachmentNotes: string;
  stakeholders: string;
};

const emptyDraft: OnboardingDraft = {
  clientName: "",
  clientEmail: "",
  companyName: "",
  projectTitle: "",
  projectSummary: "",
  businessGoals: "",
  targetUsers: "",
  platforms: "Mobile & Web",
  techPreferences: "",
  designLinks: "",
  attachmentNotes: "",
  stakeholders: "",
};

const inputClass =
  "w-full rounded-2xl border border-[#E8EAF0]/12 bg-[#080A0F]/85 px-4 py-3 text-[15px] text-[#E8EAF0] placeholder:text-[#E8EAF0]/35 focus:border-[#555BFF] focus:outline-none focus:ring-4 focus:ring-[#555BFF]/20";

function validateStep(stepIndex: number, draft: OnboardingDraft): string {
  switch (stepIndex) {
    case 0: {
      if (draft.clientName.trim().length < 2) return "Please enter your full name (at least 2 characters).";
      if (!EMAIL_PATTERN.test(draft.clientEmail.trim())) return "Please enter a valid work email address.";
      if (draft.companyName.trim().length < 2) return "Please enter your company or organization name.";
      return "";
    }
    case 1: {
      if (draft.projectTitle.trim().length < 3) return "Please enter a project title (at least 3 characters).";
      if (draft.projectSummary.trim().length < 10) return "Please enter a brief project summary (at least 10 characters).";
      return "";
    }
    case 2: {
      if (draft.businessGoals.trim().length < 10) return "Please describe your business objectives (at least 10 characters).";
      if (draft.targetUsers.trim().length < 5) return "Please describe your target users or regions.";
      return "";
    }
    case 3: {
      if (draft.platforms.trim().length < 2) return "Please specify your target platforms.";
      if (draft.techPreferences.trim().length < 2) return "Please enter preferred tech stack or write 'Team Recommends'.";
      return "";
    }
    case 4: {
      if (draft.designLinks.trim().length < 5) return "Please provide design reference links or write 'No design files yet'.";
      return "";
    }
    case 5: {
      if (draft.attachmentNotes.trim().length < 5) return "Please share document links or write 'No attachments yet'.";
      return "";
    }
    case 6: {
      if (draft.stakeholders.trim().length < 3) return "Please list project stakeholders or decision makers.";
      return "";
    }
    default:
      return "";
  }
}

export function OnboardingWizard() {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<OnboardingDraft>(emptyDraft);
  const [savedNotice, setSavedNotice] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<OnboardingDraft>;
          setDraft((prev) => ({ ...prev, ...parsed }));
        }
      } catch {
        // Ignore invalid local draft
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const currentStepError = validateStep(step, draft);
  const canProceed = currentStepError === "";

  function updateField<K extends keyof OnboardingDraft>(key: K, value: OnboardingDraft[K]) {
    setDraft((prev) => ({ ...prev, [key]: value }));
    setError("");
  }

  function saveDraft() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
      setSavedNotice("Draft saved locally in this browser.");
      setTimeout(() => setSavedNotice(""), 3000);
    } catch {
      setSavedNotice("Unable to save draft in this browser.");
    }
  }

  function nextStep() {
    const stepErr = validateStep(step, draft);
    if (stepErr) {
      setError(stepErr);
      return;
    }
    setError("");
    setStep((s) => Math.min(steps.length - 1, s + 1));
  }

  async function handleSubmit() {
    if (status === "loading") return;

    for (let i = 0; i < steps.length - 1; i++) {
      const stepErr = validateStep(i, draft);
      if (stepErr) {
        setStep(i);
        setError(stepErr);
        return;
      }
    }

    const payload = normalizeContact({
      name: draft.clientName,
      email: draft.clientEmail,
      subject: `Client Onboarding: ${draft.projectTitle || "New Project"}`,
      message: [
        `Company: ${draft.companyName}`,
        `Project Title: ${draft.projectTitle}`,
        `Summary: ${draft.projectSummary}`,
        `Business Goals: ${draft.businessGoals}`,
        `Target Users: ${draft.targetUsers}`,
        `Platforms: ${draft.platforms}`,
        `Tech Preferences: ${draft.techPreferences}`,
        `Design References: ${draft.designLinks}`,
        `Attachment / Spec Links: ${draft.attachmentNotes}`,
        `Stakeholders: ${draft.stakeholders}`,
      ].join("\n"),
    });

    const validation = validateContact(payload);
    if (Object.keys(validation).length > 0) {
      setError(Object.values(validation)[0] ?? "Please review your onboarding details.");
      return;
    }

    setStatus("loading");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, _hp: "" }),
      });
      const result = (await response.json().catch(() => null)) as { ok?: boolean; message?: string } | null;

      if (response.ok && result?.ok) {
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch {
          // ignore
        }
        setStatus("success");
        return;
      }

      setError(result?.message ?? `Unable to submit onboarding. Please email ${brand.email}.`);
      setStatus("idle");
    } catch {
      setError(`Connection error. Please try again or email ${brand.email}.`);
      setStatus("idle");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-[28px] border border-[#65D9E8]/35 bg-[#171B26]/85 p-8 sm:p-10">
        <div className="flex items-start gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#555BFF] text-white">
            <Icon name="check" size={22} strokeWidth={2.4} />
          </span>
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">Onboarding Submitted</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-white">We&apos;ve received your onboarding brief</h2>
            <p className="mt-2 text-sm text-[#E8EAF0]/75">
              Our engineering team will review your project specifications and follow up at{" "}
              <strong className="text-white">{draft.clientEmail}</strong>.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[28px] border border-[#E8EAF0]/12 bg-[#171B26]/85 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.5)] backdrop-blur-md sm:p-8 lg:p-10">
      {/* Progress Indicator */}
      <div className="border-b border-[#E8EAF0]/10 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-xs text-[#65D9E8] uppercase">
            Step {step + 1} of {steps.length} — {steps[step]}
          </p>
          <button
            type="button"
            onClick={saveDraft}
            className="rounded-full border border-[#E8EAF0]/15 bg-white/[0.04] px-3.5 py-1 font-mono text-[11px] text-[#E8EAF0]/80 hover:text-white"
          >
            Save Draft
          </button>
        </div>

        <div className="mt-4 grid grid-cols-4 gap-1.5 sm:grid-cols-8">
          {steps.map((label, idx) => (
            <button
              key={label}
              type="button"
              disabled={idx > step}
              onClick={() => idx <= step && setStep(idx)}
              title={label}
              aria-label={`Step ${idx + 1}: ${label}`}
              className={cn(
                "h-2 rounded-full transition-colors",
                idx <= step ? "bg-[#555BFF]" : "cursor-not-allowed bg-white/[0.08]",
              )}
            />
          ))}
        </div>
        {savedNotice && <p className="mt-2 font-mono text-[11px] text-emerald-300">{savedNotice}</p>}
      </div>

      {/* Step Content */}
      <div className="mt-6 space-y-4">
        {step === 0 && (
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="ob-client-name" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">Client Name *</label>
              <input
                id="ob-client-name"
                name="clientName"
                type="text"
                required
                value={draft.clientName}
                onChange={(e) => updateField("clientName", e.target.value)}
                placeholder="Full name"
                className={cn(inputClass, "mt-2")}
              />
            </div>
            <div>
              <label htmlFor="ob-client-email" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">Work Email *</label>
              <input
                id="ob-client-email"
                name="clientEmail"
                type="email"
                required
                value={draft.clientEmail}
                onChange={(e) => updateField("clientEmail", e.target.value)}
                placeholder="you@company.com"
                className={cn(inputClass, "mt-2")}
              />
            </div>
            <div>
              <label htmlFor="ob-company" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">Company / Organization *</label>
              <input
                id="ob-company"
                name="companyName"
                type="text"
                required
                value={draft.companyName}
                onChange={(e) => updateField("companyName", e.target.value)}
                placeholder="Company name"
                className={cn(inputClass, "mt-2")}
              />
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label htmlFor="ob-project-title" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">Project Title *</label>
              <input
                id="ob-project-title"
                name="projectTitle"
                type="text"
                required
                value={draft.projectTitle}
                onChange={(e) => updateField("projectTitle", e.target.value)}
                placeholder="e.g. Logistics Dispatch Mobile App"
                className={cn(inputClass, "mt-2")}
              />
            </div>
            <div>
              <label htmlFor="ob-project-summary" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">Project Summary *</label>
              <textarea
                id="ob-project-summary"
                name="projectSummary"
                rows={4}
                required
                value={draft.projectSummary}
                onChange={(e) => updateField("projectSummary", e.target.value)}
                placeholder="Describe the core product and problem you are solving..."
                className={cn(inputClass, "mt-2")}
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="ob-business-goals" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">Business Objectives *</label>
              <textarea
                id="ob-business-goals"
                name="businessGoals"
                rows={4}
                required
                value={draft.businessGoals}
                onChange={(e) => updateField("businessGoals", e.target.value)}
                placeholder="Key outcomes, launch milestones, or revenue model..."
                className={cn(inputClass, "mt-2")}
              />
            </div>
            <div>
              <label htmlFor="ob-target-users" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">Target Users &amp; Regions *</label>
              <textarea
                id="ob-target-users"
                name="targetUsers"
                rows={4}
                required
                value={draft.targetUsers}
                onChange={(e) => updateField("targetUsers", e.target.value)}
                placeholder="Who uses the app and where are they located?"
                className={cn(inputClass, "mt-2")}
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="ob-platforms" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">Target Platforms *</label>
              <input
                id="ob-platforms"
                name="platforms"
                type="text"
                required
                value={draft.platforms}
                onChange={(e) => updateField("platforms", e.target.value)}
                placeholder="Android, iOS, Web, Backend APIs"
                className={cn(inputClass, "mt-2")}
              />
            </div>
            <div>
              <label htmlFor="ob-tech" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">Preferred Tech / Integrations *</label>
              <input
                id="ob-tech"
                name="techPreferences"
                type="text"
                required
                value={draft.techPreferences}
                onChange={(e) => updateField("techPreferences", e.target.value)}
                placeholder="e.g. Kotlin, React Native, Next.js, Go, or Team Recommends"
                className={cn(inputClass, "mt-2")}
              />
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <label htmlFor="ob-design-links" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">
              Figma / Design References &amp; Brand Guidelines *
            </label>
            <textarea
              id="ob-design-links"
              name="designLinks"
              rows={4}
              required
              value={draft.designLinks}
              onChange={(e) => updateField("designLinks", e.target.value)}
              placeholder="Paste links to Figma, brand assets, or write 'No design files yet'..."
              className={cn(inputClass, "mt-2")}
            />
          </div>
        )}

        {step === 5 && (
          <div className="space-y-3">
            <div className="rounded-2xl border border-amber-400/25 bg-amber-400/10 p-4 text-xs leading-relaxed text-amber-200/90">
              <strong>Protected File Uploads:</strong> Direct binary file storage requires a private Cloudflare R2 bucket and client session auth (not yet provisioned). Share secure document links (Google Drive / Notion / Figma) below or write &ldquo;No attachments yet&rdquo;.
            </div>
            <label htmlFor="ob-attachments" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">
              Document / Spec Links *
            </label>
            <textarea
              id="ob-attachments"
              name="attachmentNotes"
              rows={3}
              required
              value={draft.attachmentNotes}
              onChange={(e) => updateField("attachmentNotes", e.target.value)}
              placeholder="Paste links to PRDs, architecture specs, or write 'No attachments yet'..."
              className={inputClass}
            />
          </div>
        )}

        {step === 6 && (
          <div>
            <label htmlFor="ob-stakeholders" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">
              Project Stakeholders &amp; Decision Makers *
            </label>
            <textarea
              id="ob-stakeholders"
              name="stakeholders"
              rows={3}
              required
              value={draft.stakeholders}
              onChange={(e) => updateField("stakeholders", e.target.value)}
              placeholder="Names and roles of team members involved in reviews/approvals..."
              className={cn(inputClass, "mt-2")}
            />
          </div>
        )}

        {step === 7 && (
          <div className="rounded-2xl border border-[#E8EAF0]/10 bg-[#080A0F]/80 p-5 text-sm space-y-2">
            <p className="font-mono text-xs text-[#65D9E8] uppercase">Final Review</p>
            <p><strong className="text-white">Client:</strong> {draft.clientName} ({draft.clientEmail}) — {draft.companyName}</p>
            <p><strong className="text-white">Project:</strong> {draft.projectTitle}</p>
            <p><strong className="text-white">Platforms:</strong> {draft.platforms}</p>
            <p><strong className="text-white">Tech Preferences:</strong> {draft.techPreferences}</p>
            <p><strong className="text-white">Stakeholders:</strong> {draft.stakeholders}</p>
          </div>
        )}

        {error && <p role="alert" className="text-sm text-rose-400">{error}</p>}
      </div>

      {/* Navigation Buttons */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8EAF0]/10 pt-5">
        <button
          type="button"
          disabled={step === 0}
          onClick={() => {
            setError("");
            setStep((s) => Math.max(0, s - 1));
          }}
          className="min-h-10 rounded-full border border-[#E8EAF0]/15 bg-white/[0.04] px-5 py-2 text-xs font-medium text-[#E8EAF0] disabled:opacity-40"
        >
          ← Previous
        </button>

        {step < steps.length - 1 ? (
          <button
            type="button"
            disabled={!canProceed}
            onClick={nextStep}
            title={!canProceed ? currentStepError : undefined}
            className="sheen inline-flex min-h-10 items-center gap-2 rounded-full bg-[#555BFF] px-6 py-2 text-sm font-medium text-white hover:bg-[#6469ff] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <span>Next Step</span>
            <Icon name="arrow-right" size={15} />
          </button>
        ) : (
          <button
            type="button"
            disabled={status === "loading"}
            onClick={handleSubmit}
            className="sheen inline-flex min-h-10 items-center gap-2 rounded-full bg-[#555BFF] px-6 py-2 text-sm font-medium text-white hover:bg-[#6469ff] disabled:opacity-60"
          >
            <span>{status === "loading" ? "Submitting..." : "Confirm & Submit Onboarding"}</span>
            {status !== "loading" && <Icon name="check" size={15} />}
          </button>
        )}
      </div>
    </div>
  );
}
