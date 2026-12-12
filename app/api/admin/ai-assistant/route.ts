import { getServerSession, isAdminSession } from "@/lib/auth";
import { getD1Database } from "@/lib/db";

const WINDOW_MS = 60 * 1000;
const MAX_REQUESTS = 15;
const hits = new Map<string, number[]>();

function isRateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > MAX_REQUESTS;
}

/**
 * Read-only Admin AI Business Assistant (/api/admin/ai-assistant).
 * Enforces admin RBAC, rate limits, audit logging, and strict non-mutation guardrails.
 */
export async function POST(request: Request) {
  const session = await getServerSession();
  if (!isAdminSession(session)) {
    return Response.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  if (isRateLimited(session.userId)) {
    return Response.json({ ok: false, error: "Rate limit exceeded." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const record = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  const question = typeof record.question === "string" ? record.question.trim() : "";

  if (question.length < 3 || question.length > 1000) {
    return Response.json({ ok: false, error: "Question must be 3 to 1,000 characters." }, { status: 422 });
  }

  const db = await getD1Database();
  if (!db) {
    return Response.json(
      {
        ok: true,
        answer:
          "Cloudflare D1 is not bound yet, so live lead, project, and invoice records are unavailable. Bind `DB` in wrangler.jsonc and apply db/schema.sql to enable live operational queries.",
        mode: "fallback",
      },
      { status: 200 },
    );
  }

  const leadsCount = (await db.prepare("SELECT COUNT(*) as c FROM leads WHERE stage NOT IN ('Won', 'Lost')").first<{ c: number }>())?.c ?? 0;
  const activeProjects = (await db.prepare("SELECT COUNT(*) as c FROM projects WHERE status = 'Active'").first<{ c: number }>())?.c ?? 0;
  const unpaidInvoices = (await db.prepare("SELECT COUNT(*) as c FROM invoices WHERE status IN ('Issued', 'Partial', 'Overdue')").first<{ c: number }>())?.c ?? 0;

  try {
    await db
      .prepare("INSERT INTO audit_logs (id, actor_id, actor_role, action, target_type, metadata_json) VALUES (?, ?, ?, 'ai_assistant_query', 'business_ops', ?)")
      .bind(crypto.randomUUID(), session.userId, session.role, JSON.stringify({ questionLength: question.length }))
      .run();
  } catch {
    // Audit log best-effort
  }

  const snapshot = `Open Leads: ${leadsCount}, Active Projects: ${activeProjects}, Unpaid Invoices: ${unpaidInvoices}.`;
  const geminiKey = process.env.GEMINI_API_KEY?.trim();

  if (!geminiKey) {
    return Response.json(
      {
        ok: true,
        answer: `Operational Snapshot (Rule-Based Summary): ${snapshot} Note: AI actions are strictly read-only; no emails or record changes are performed automatically.`,
        mode: "fallback",
      },
      { status: 200 },
    );
  }

  try {
    const prompt = [
      "You are a read-only operations assistant for GR Studio Creator admins.",
      "Rules: Never claim to send emails, delete records, approve proposals, or alter invoices.",
      `Verified D1 Snapshot: ${snapshot}`,
      `Admin Question: ${JSON.stringify(question)}`,
    ].join("\n");

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
      },
    );

    if (!res.ok) {
      return Response.json({ ok: true, answer: `Operational Snapshot: ${snapshot}`, mode: "fallback" }, { status: 200 });
    }

    const aiData = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const answer = aiData.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || `Operational Snapshot: ${snapshot}`;
    return Response.json({ ok: true, answer, mode: "ai" }, { status: 200 });
  } catch {
    return Response.json({ ok: true, answer: `Operational Snapshot: ${snapshot}`, mode: "fallback" }, { status: 200 });
  }
}
