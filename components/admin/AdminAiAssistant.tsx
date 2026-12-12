"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";

const sampleQuestions = [
  "Which leads need follow-up?",
  "Which projects are active right now?",
  "What invoices are currently unpaid?",
  "Summarize recent business operations.",
];

export function AdminAiAssistant() {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");

  async function handleAsk(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/ai-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; answer?: string; error?: string } | null;
      if (!res.ok || !data?.ok) {
        setError(data?.error ?? "Unable to query assistant.");
        return;
      }
      setAnswer(data.answer ?? "");
    } catch {
      setError("Network error.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#65D9E8]/25 bg-[#171B26]/80 p-4 text-xs text-[#E8EAF0]/75">
        <strong>Read-Only Guardrail:</strong> This assistant can summarize live D1 records but cannot send emails, delete records, approve proposals, or alter invoice payment status.
      </div>

      <form onSubmit={handleAsk} className="rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/85 p-6">
        <div className="flex flex-wrap gap-2">
          {sampleQuestions.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => setQuestion(q)}
              className="rounded-full border border-[#E8EAF0]/12 bg-[#080A0F] px-3 py-1 text-xs text-[#E8EAF0]/75 hover:text-white"
            >
              {q}
            </button>
          ))}
        </div>

        <textarea
          rows={3}
          required
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask about leads, projects, invoices, or operational status..."
          className="mt-4 w-full rounded-2xl border border-[#E8EAF0]/12 bg-[#080A0F] p-4 text-sm text-[#E8EAF0] focus:border-[#555BFF] focus:outline-none"
        />

        {error && <p role="alert" className="mt-2 text-sm text-rose-400">{error}</p>}

        <div className="mt-4 flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="sheen inline-flex min-h-10 items-center gap-2 rounded-full bg-[#555BFF] px-5 py-2 text-sm font-medium text-white hover:bg-[#6469ff] disabled:opacity-60"
          >
            <span>{loading ? "Querying..." : "Ask Operations Assistant"}</span>
            <Icon name="spark" size={15} />
          </button>
        </div>
      </form>

      {answer && (
        <div className="rounded-2xl border border-[#555BFF]/30 bg-[#171B26]/85 p-6 text-sm leading-relaxed text-[#E8EAF0]/90">
          {answer}
        </div>
      )}
    </div>
  );
}
