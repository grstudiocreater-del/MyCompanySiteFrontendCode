import { createSessionToken, SESSION_COOKIE_NAME, timingSafeEqualStr } from "@/lib/auth";
import { getD1Database } from "@/lib/db";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 10;
const attempts = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (attempts.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  attempts.set(ip, recent);
  return recent.length > MAX_ATTEMPTS;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return Response.json({ ok: false, error: "Too many login attempts. Please wait." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const record = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  const mode = record.mode === "client" ? "client" : "admin";
  const email = typeof record.email === "string" ? record.email.trim().toLowerCase() : "";
  const secretInput = typeof record.token === "string" ? record.token.trim() : "";

  const adminToken = process.env.ADMIN_ACCESS_TOKEN?.trim();

  if (mode === "admin") {
    if (!adminToken) {
      return Response.json(
        { ok: false, error: "ADMIN_ACCESS_TOKEN is not configured on the server." },
        { status: 503 },
      );
    }

    if (!secretInput || !timingSafeEqualStr(secretInput, adminToken)) {
      return Response.json({ ok: false, error: "Invalid administrator credentials." }, { status: 401 });
    }

    const token = await createSessionToken({
      userId: "studio-admin",
      email: email || "grstudiocreater@gmail.com",
      name: "GR Studio Administrator",
      role: "studio_admin",
    });

    if (!token) {
      return Response.json({ ok: false, error: "Session signing secret is missing." }, { status: 503 });
    }

    const res = Response.json({ ok: true, role: "studio_admin" }, { status: 200 });
    res.headers.set(
      "Set-Cookie",
      `${SESSION_COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=43200${
        process.env.NODE_ENV === "production" ? "; Secure" : ""
      }`,
    );
    return res;
  }

  // Client portal authentication requires D1 users table
  const db = await getD1Database();
  if (!db) {
    return Response.json(
      { ok: false, error: "Client authentication requires Cloudflare D1 database binding." },
      { status: 503 },
    );
  }

  if (!email || !secretInput) {
    return Response.json({ ok: false, error: "Email and access token are required." }, { status: 422 });
  }

  const user = await db
    .prepare("SELECT id, email, name, role, client_id, password_hash, active FROM users WHERE email = ? LIMIT 1")
    .bind(email)
    .first<{
      id: string;
      email: string;
      name: string;
      role: "client_admin" | "client_member" | "studio_admin" | "team_member";
      client_id: string | null;
      password_hash: string | null;
      active: number;
    }>();

  if (!user || !user.active || !user.password_hash || !timingSafeEqualStr(secretInput, user.password_hash)) {
    return Response.json({ ok: false, error: "Invalid client credentials." }, { status: 401 });
  }

  const token = await createSessionToken({
    userId: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    clientId: user.client_id ?? undefined,
  });

  if (!token) {
    return Response.json({ ok: false, error: "Session signing secret is missing." }, { status: 503 });
  }

  const res = Response.json({ ok: true, role: user.role }, { status: 200 });
  res.headers.set(
    "Set-Cookie",
    `${SESSION_COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=43200${
      process.env.NODE_ENV === "production" ? "; Secure" : ""
    }`,
  );
  return res;
}
