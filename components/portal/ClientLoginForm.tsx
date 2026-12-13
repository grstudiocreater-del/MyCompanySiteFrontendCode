"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";

export function ClientLoginForm({ dbConfigured }: { dbConfigured: boolean }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const isDev = process.env.NODE_ENV !== "production";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    if (!dbConfigured) {
      setError("Client portal access is currently by invitation. Please contact our team for your workspace link.");
      return;
    }
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "client", email, token }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !data?.ok) {
        setError(data?.error ?? "Invalid client credentials.");
        return;
      }
      router.refresh();
    } catch {
      setError("Network error during sign-in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[28px] border border-[#E8EAF0]/12 bg-[#171B26]/85 p-6 sm:p-8">
      <p className="font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">Client Portal Sign-In</p>
      <h2 className="mt-2 font-display text-2xl font-bold text-white">Access Your Project Workspace</h2>

      {!dbConfigured && isDev && (
        <div className="mt-4 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 text-xs leading-relaxed text-amber-200/90">
          <strong>Database Not Bound (Dev Only):</strong> Client authentication requires binding Cloudflare D1 (<code className="font-mono text-white">DB</code>) and provisioning client user records.
        </div>
      )}

      <div className="mt-5 space-y-4">
        <div>
          <label htmlFor="portal-login-email" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">
            Work Email
          </label>
          <input
            id="portal-login-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="client@company.com"
            className="mt-2 w-full rounded-2xl border border-[#E8EAF0]/12 bg-[#080A0F]/85 px-4 py-3 text-sm text-[#E8EAF0] focus:border-[#555BFF] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="portal-login-token" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">
            Access Passcode
          </label>
          <input
            id="portal-login-token"
            type="password"
            required
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="••••••••••••"
            className="mt-2 w-full rounded-2xl border border-[#E8EAF0]/12 bg-[#080A0F]/85 px-4 py-3 text-sm text-[#E8EAF0] focus:border-[#555BFF] focus:outline-none"
          />
        </div>
      </div>

      {error && <p role="alert" className="mt-3 text-sm text-rose-400">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="sheen mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#555BFF] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#6469ff] disabled:opacity-50"
      >
        <span>{loading ? "Signing in..." : "Sign In"}</span>
        <Icon name="arrow-right" size={16} />
      </button>
    </form>
  );
}
