"use client";

import { useMemo, useRef, useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { products } from "@/data/products";
import type { RoadmapItem, RoadmapStatus } from "@/data/roadmap";
import { brand } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { normalizeContact, validateContact, type ContactErrors } from "@/lib/validation";

const statuses: Array<"All" | RoadmapStatus> = [
  "All",
  "Under Review",
  "Planned",
  "In Development",
  "Released",
  "Declined",
];

const inputClass =
  "w-full rounded-2xl border border-[#E8EAF0]/12 bg-[#080A0F]/85 px-4 py-3 text-[15px] text-[#E8EAF0] placeholder:text-[#E8EAF0]/35 focus:border-[#555BFF] focus:outline-none focus:ring-4 focus:ring-[#555BFF]/20";

export function FeedbackPortal({ items }: { items: RoadmapItem[] }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [selectedProduct, setSelectedProduct] = useState<string>("All");
  const [selectedStatus, setSelectedStatus] = useState<"All" | RoadmapStatus>("All");
  const [search, setSearch] = useState("");

  // Submission state
  const [submitProduct, setSubmitProduct] = useState(products[0]?.name ?? "KidLearn");
  const [submitType, setSubmitType] = useState<"Feature Suggestion" | "Bug Report">("Feature Suggestion");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [feedback, setFeedback] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      const prodMatch = selectedProduct === "All" || item.productName === selectedProduct;
      const statusMatch = selectedStatus === "All" || item.status === selectedStatus;
      const searchMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.productName.toLowerCase().includes(q);
      return prodMatch && statusMatch && searchMatch;
    });
  }, [items, search, selectedProduct, selectedStatus]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const title = String(formData.get("title") ?? "").trim();
    const details = String(formData.get("message") ?? "").trim();

    const payload = normalizeContact({
      name,
      email,
      subject: `Feedback [${submitProduct} - ${submitType}]: ${title || "General"}`,
      message: [
        `Product: ${submitProduct}`,
        `Type: ${submitType}`,
        `Title: ${title}`,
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
        window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(payload.message)}`;
        setFeedback(`Your email app should open with feedback addressed to ${brand.email}.`);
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

  return (
    <div className="space-y-12">
      {/* Architecture Note */}
      <div className="rounded-2xl border border-[#65D9E8]/25 bg-[#171B26]/75 p-4 text-xs leading-relaxed text-[#E8EAF0]/75 sm:text-sm">
        <strong className="font-mono text-[#65D9E8] uppercase">Storage &amp; Moderation Status:</strong> New feature suggestions and bug reports submitted here are delivered directly to our engineering inbox via Resend. Public upvoting and admin status moderation require connecting Cloudflare D1 + authenticated admin sessions (not yet provisioned in <code className="font-mono text-white">wrangler.jsonc</code>).
      </div>

      {/* Roadmap & Public Listing */}
      <div className="space-y-6">
        <div className="flex flex-col gap-4 border-b border-[#E8EAF0]/10 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {["All", ...products.map((p) => p.name)].map((prod) => (
                <button
                  key={prod}
                  type="button"
                  aria-pressed={selectedProduct === prod}
                  onClick={() => setSelectedProduct(prod)}
                  className={cn(
                    "min-h-9 rounded-full border px-3.5 py-1 font-mono text-xs transition-colors",
                    selectedProduct === prod
                      ? "border-[#555BFF] bg-[#555BFF]/20 text-white"
                      : "border-[#E8EAF0]/12 bg-[#171B26]/70 text-[#E8EAF0]/70 hover:text-white",
                  )}
                >
                  {prod}
                </button>
              ))}
            </div>

            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search roadmap..."
              aria-label="Search roadmap"
              className="w-full rounded-full border border-[#E8EAF0]/12 bg-[#171B26]/80 px-4 py-2 text-sm text-[#E8EAF0] placeholder:text-[#E8EAF0]/40 focus:border-[#555BFF] focus:outline-none sm:w-64"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {statuses.map((st) => (
              <button
                key={st}
                type="button"
                aria-pressed={selectedStatus === st}
                onClick={() => setSelectedStatus(st)}
                className={cn(
                  "rounded-full border px-3 py-1 font-mono text-[11px] uppercase transition-colors",
                  selectedStatus === st
                    ? "border-[#65D9E8]/60 bg-[#65D9E8]/15 text-[#65D9E8]"
                    : "border-[#E8EAF0]/10 bg-[#080A0F]/60 text-[#E8EAF0]/60 hover:text-white",
                )}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#E8EAF0]/10 bg-[#171B26]/60 p-8 text-center text-sm text-[#E8EAF0]/65">
            No roadmap items match the current filter.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="rounded-[24px] border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-[#E8EAF0]/15 bg-[#080A0F]/75 px-3 py-0.5 font-mono text-[11px] text-[#E8EAF0]">
                    {item.productName}
                  </span>
                  <span className="rounded-full border border-[#A477FF]/40 bg-[#A477FF]/12 px-3 py-0.5 font-mono text-[11px] text-[#A477FF] uppercase">
                    {item.status}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[#E8EAF0]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#E8EAF0]/70">{item.summary}</p>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Submit Feedback Form */}
      {status === "success" ? (
        <div role="status" className="rounded-[28px] border border-[#65D9E8]/35 bg-[#171B26]/85 p-8">
          <div className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#555BFF] text-white">
              <Icon name="check" size={20} strokeWidth={2.4} />
            </span>
            <div>
              <h3 className="font-display text-2xl font-bold text-[#E8EAF0]">Feedback submitted</h3>
              <p className="mt-1 text-sm text-[#E8EAF0]/75">
                Thank you! Your {submitType.toLowerCase()} for <strong className="text-white">{submitProduct}</strong> has been sent to our team for review.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-4 rounded-full border border-[#E8EAF0]/15 bg-white/[0.04] px-4 py-1.5 font-mono text-xs text-[#E8EAF0]/80 hover:text-white"
              >
                Submit another item
              </button>
            </div>
          </div>
        </div>
      ) : (
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          noValidate
          className="rounded-[28px] border border-[#E8EAF0]/12 bg-[#171B26]/85 p-6 sm:p-8"
        >
          <p className="font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">Submit Feedback</p>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#E8EAF0]">
            Suggest a feature or report a bug
          </h2>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <p className="font-mono text-[11px] text-[#E8EAF0]/75 uppercase">Product</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {products.map((p) => (
                  <button
                    key={p.slug}
                    type="button"
                    aria-pressed={submitProduct === p.name}
                    onClick={() => setSubmitProduct(p.name)}
                    className={cn(
                      "rounded-full border px-3 py-1 font-mono text-xs transition-colors",
                      submitProduct === p.name
                        ? "border-[#555BFF] bg-[#555BFF]/20 text-white"
                        : "border-[#E8EAF0]/12 bg-[#080A0F]/65 text-[#E8EAF0]/70 hover:text-white",
                    )}
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] text-[#E8EAF0]/75 uppercase">Feedback Type</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {(["Feature Suggestion", "Bug Report"] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    aria-pressed={submitType === type}
                    onClick={() => setSubmitType(type)}
                    className={cn(
                      "rounded-full border px-3 py-1 font-mono text-xs transition-colors",
                      submitType === type
                        ? "border-[#65D9E8]/60 bg-[#65D9E8]/15 text-[#65D9E8]"
                        : "border-[#E8EAF0]/12 bg-[#080A0F]/65 text-[#E8EAF0]/70 hover:text-white",
                    )}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="fb-name" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">Name</label>
              <input id="fb-name" name="name" type="text" required placeholder="Your name" className={cn(inputClass, "mt-2")} />
              {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="fb-email" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">Email</label>
              <input id="fb-email" name="email" type="email" required placeholder="you@example.com" className={cn(inputClass, "mt-2")} />
              {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="fb-title" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">Short Title</label>
              <input id="fb-title" name="title" type="text" placeholder="Summary of idea or issue" className={cn(inputClass, "mt-2")} />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="fb-message" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">Details</label>
            <textarea
              id="fb-message"
              name="message"
              rows={4}
              required
              placeholder="Describe your suggestion or the steps to reproduce the issue..."
              className={cn(inputClass, "mt-2 resize-y")}
            />
            {errors.message && <p className="mt-1 text-xs text-rose-400">{errors.message}</p>}
          </div>

          <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="fb-hp">Leave this field empty</label>
            <input id="fb-hp" name="_hp" type="text" tabIndex={-1} autoComplete="new-password" />
          </div>

          {status === "error" && feedback && (
            <p role="alert" className="mt-4 text-sm text-rose-300">{feedback}</p>
          )}

          <div className="mt-6 flex justify-end">
            <button
              type="submit"
              disabled={status === "loading"}
              className="sheen inline-flex min-h-11 items-center gap-2 rounded-full bg-[#555BFF] px-6 py-2.5 text-sm font-medium text-white shadow-[0_0_24px_rgba(85,91,255,0.4)] hover:bg-[#6469ff] disabled:opacity-60"
            >
              <span>{status === "loading" ? "Submitting..." : "Submit Feedback"}</span>
              {status !== "loading" && <Icon name="arrow-right" size={16} />}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
