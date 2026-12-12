import { getServerSession, isAdminSession } from "@/lib/auth";
import { getD1Database } from "@/lib/db";
import { toCsv } from "@/lib/reports";

export async function GET(request: Request) {
  const session = await getServerSession();
  if (!isAdminSession(session)) {
    return Response.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const db = await getD1Database();
  if (!db) {
    return Response.json({ ok: false, error: "Cloudflare D1 database is not bound." }, { status: 503 });
  }

  const url = new URL(request.url);
  const type = url.searchParams.get("type") || "leads";

  if (type === "leads") {
    const rows = (
      await db.prepare("SELECT id, name, email, source, stage, score, created_at FROM leads ORDER BY created_at DESC").all<{
        id: string;
        name: string;
        email: string;
        source: string;
        stage: string;
        score: number;
        created_at: string;
      }>()
    ).results;
    const csv = toCsv(
      ["ID", "Name", "Email", "Source", "Stage", "Score", "Created At"],
      rows.map((r) => [r.id, r.name, r.email, r.source, r.stage, r.score, r.created_at]),
    );
    return new Response(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="gr-leads-report.csv"',
      },
    });
  }

  if (type === "projects") {
    const rows = (
      await db.prepare("SELECT id, client_id, name, status, priority, deadline_at FROM projects ORDER BY created_at DESC").all<{
        id: string;
        client_id: string;
        name: string;
        status: string;
        priority: string;
        deadline_at: string | null;
      }>()
    ).results;
    const csv = toCsv(
      ["ID", "Client ID", "Name", "Status", "Priority", "Deadline"],
      rows.map((r) => [r.id, r.client_id, r.name, r.status, r.priority, r.deadline_at ?? ""]),
    );
    return new Response(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="gr-projects-report.csv"',
      },
    });
  }

  return Response.json({ ok: false, error: "Unsupported report type. Allowed: leads, projects." }, { status: 400 });
}
