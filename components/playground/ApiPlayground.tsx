"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

type DemoPreset = {
  id: string;
  label: string;
  method: "GET" | "POST";
  endpoint: "/api/demo?resource=products" | "/api/health" | "/api/demo";
  description: string;
  defaultBody?: string;
};

const presets: DemoPreset[] = [
  {
    id: "get-products",
    label: "GET /api/demo?resource=products",
    method: "GET",
    endpoint: "/api/demo?resource=products",
    description: "Returns public metadata for GR Studio Creator's Google Play applications.",
  },
  {
    id: "get-health",
    label: "GET /api/health",
    method: "GET",
    endpoint: "/api/health",
    description: "Checks live Worker runtime and server delivery configuration status.",
  },
  {
    id: "post-validate",
    label: "POST /api/demo (Validate Payload)",
    method: "POST",
    endpoint: "/api/demo",
    description: "Tests shared server-side input normalization & validation without sending emails.",
    defaultBody: JSON.stringify(
      {
        name: "Alex Rivera",
        email: "alex@example.com",
        subject: "API Validation Test",
        message: "Testing the shared TypeScript validation endpoint.",
      },
      null,
      2,
    ),
  },
];

export function ApiPlayground() {
  const [presetId, setPresetId] = useState(presets[0].id);
  const preset = presets.find((p) => p.id === presetId) ?? presets[0];

  const [bodyText, setBodyText] = useState(preset.defaultBody ?? "");
  const [loading, setLoading] = useState(false);
  const [statusCode, setStatusCode] = useState<number | null>(null);
  const [durationMs, setDurationMs] = useState<number | null>(null);
  const [responseText, setResponseText] = useState<string>("");

  function selectPreset(next: DemoPreset) {
    setPresetId(next.id);
    setBodyText(next.defaultBody ?? "");
    setStatusCode(null);
    setDurationMs(null);
    setResponseText("");
  }

  async function executeRequest() {
    if (loading) return;
    setLoading(true);
    const start = performance.now();

    try {
      const response = await fetch(preset.endpoint, {
        method: preset.method,
        headers: preset.method === "POST" ? { "Content-Type": "application/json" } : undefined,
        body: preset.method === "POST" ? bodyText : undefined,
      });

      const elapsed = Math.round(performance.now() - start);
      const data = await response.json().catch(() => ({ error: "Non-JSON response" }));

      setStatusCode(response.status);
      setDurationMs(elapsed);
      setResponseText(JSON.stringify(data, null, 2));
    } catch {
      setStatusCode(0);
      setDurationMs(Math.round(performance.now() - start));
      setResponseText(JSON.stringify({ error: "Network request failed" }, null, 2));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#65D9E8]/25 bg-[#171B26]/75 p-4 text-xs leading-relaxed text-[#E8EAF0]/75 sm:text-sm">
        <strong className="font-mono text-[#65D9E8] uppercase">Sandboxed Environment:</strong> Requests are restricted to allowlisted demo endpoints (<code className="font-mono text-white">/api/demo</code>, <code className="font-mono text-white">/api/health</code>) with rate limiting (20 req/min). Arbitrary external URLs and production secrets are never accessible.
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Request Builder */}
        <div className="rounded-[24px] border border-[#E8EAF0]/12 bg-[#171B26]/85 p-6 sm:p-7">
          <p className="font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">Select Endpoint</p>
          <div className="mt-3 space-y-2">
            {presets.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={preset.id === item.id}
                onClick={() => selectPreset(item)}
                className={cn(
                  "flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left font-mono text-xs transition-colors",
                  preset.id === item.id
                    ? "border-[#555BFF] bg-[#555BFF]/20 text-white"
                    : "border-[#E8EAF0]/12 bg-[#080A0F]/70 text-[#E8EAF0]/75 hover:text-white",
                )}
              >
                <span className="truncate">{item.label}</span>
                <span className="rounded bg-white/[0.08] px-2 py-0.5 text-[10px]">{item.method}</span>
              </button>
            ))}
          </div>

          <p className="mt-4 text-xs leading-relaxed text-[#E8EAF0]/70">{preset.description}</p>

          {preset.method === "POST" && (
            <div className="mt-5">
              <label htmlFor="playground-body" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">
                JSON Request Body
              </label>
              <textarea
                id="playground-body"
                rows={8}
                value={bodyText}
                onChange={(e) => setBodyText(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-[#E8EAF0]/12 bg-[#080A0F] p-3.5 font-mono text-xs text-[#E8EAF0] focus:border-[#555BFF] focus:outline-none"
              />
            </div>
          )}

          <button
            type="button"
            disabled={loading}
            onClick={executeRequest}
            className="sheen mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#555BFF] px-6 py-2.5 text-sm font-medium text-white shadow-[0_0_24px_rgba(85,91,255,0.4)] hover:bg-[#6469ff] disabled:opacity-60"
          >
            <span>{loading ? "Executing..." : `Execute ${preset.method} Request`}</span>
            {!loading && <Icon name="arrow-right" size={16} />}
          </button>
        </div>

        {/* JSON Response Viewer */}
        <div className="rounded-[24px] border border-[#E8EAF0]/12 bg-[#171B26]/85 p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8EAF0]/10 pb-4">
            <p className="font-mono text-xs tracking-[0.16em] text-[#A477FF] uppercase">Response Viewer</p>
            <div className="flex items-center gap-2 font-mono text-xs">
              {statusCode !== null && (
                <span
                  className={cn(
                    "rounded-full border px-2.5 py-0.5",
                    statusCode >= 200 && statusCode < 300
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                      : "border-amber-500/40 bg-amber-500/10 text-amber-300",
                  )}
                >
                  HTTP {statusCode}
                </span>
              )}
              {durationMs !== null && (
                <span className="rounded-full border border-[#E8EAF0]/15 bg-[#080A0F] px-2.5 py-0.5 text-[#65D9E8]">
                  {durationMs} ms
                </span>
              )}
            </div>
          </div>

          <pre className="mt-4 max-h-[380px] overflow-auto rounded-2xl border border-[#E8EAF0]/10 bg-[#080A0F] p-4 font-mono text-xs leading-relaxed text-[#E8EAF0]/90">
            <code>{responseText || "// Click Execute to inspect the live JSON response"}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
