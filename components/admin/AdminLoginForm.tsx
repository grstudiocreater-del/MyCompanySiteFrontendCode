"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";

export function AdminLoginForm({ configured }: { configured: boolean }) {
  const router = useRouter();
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading || !configured) return;
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "admin", token }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !data?.ok) {
        setError(data?.error ?? "Authentication failed.");
        return;
      }
      router.refresh();
    } catch {
      setError("Network error during login.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[28px] border border-[#E8EAF0]/12 bg-[#171B26]/85 p-6 sm:p-8">
      <p className="font-mono text-xs tracking-[0.16em] text-amber-300 uppercase">
        Administrator Authentication
      </p>
      <h2 className="mt-2 font-display text-2xl font-bold text-white">Sign in to Command Center</h2>

      {!configured && (
        <div className="mt-4 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 text-xs leading-relaxed text-amber-200/90">
          <strong>Setup Required:</strong> Set <code className="font-mono text-white">ADMIN_ACCESS_TOKEN</code> (and optionally <code className="font-mono text-white">SESSION_SECRET</code>) in your environment secrets to enable administrator login.
        </div>
      )}

      <div className="mt-5">
        <label htmlFor="admin-token" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">
          Admin Access Token
        </label>
        <input
          id="admin-token"
          type="password"
          required
          disabled={!configured}
          value={token}
          onChange={(e) => setToken(e.target.value)}
          placeholder="Enter ADMIN_ACCESS_TOKEN"
          className="mt-2 w-full rounded-2xl border border-[#E8EAF0]/12 bg-[#080A0F]/85 px-4 py-3 text-sm text-[#E8EAF0] focus:border-[#555BFF] focus:outline-none disabled:opacity-50"
        />
      </div>

      {error && <p role="alert" className="mt-3 text-sm text-rose-400">{error}</p>}

      <button
        type="submit"
        disabled={loading || !configured}
        className="sheen mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#555BFF] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#6469ff] disabled:opacity-50"
      >
        <span>{loading ? "Signing in..." : "Sign In"}</span>
        <Icon name="arrow-right" size={16} />
      </button>
    </form>
  );
}
