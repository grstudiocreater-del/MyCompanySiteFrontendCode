import { products } from "@/data/products";
import { normalizeContact, validateContact } from "@/lib/validation";

const WINDOW_MS = 60 * 1000;
const MAX_REQUESTS = 20;
const hits = new Map<string, number[]>();

function isRateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > MAX_REQUESTS;
}

/**
 * Sandboxed demo API for /api-playground.
 * Never exposes secrets or proxies external URLs.
 */
export async function GET(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return Response.json({ ok: false, error: "Rate limit exceeded (max 20 req/min)." }, { status: 429 });
  }

  const url = new URL(request.url);
  const resource = url.searchParams.get("resource") || "products";

  if (resource === "products") {
    return Response.json(
      {
        ok: true,
        count: products.length,
        items: products.map((p) => ({
          slug: p.slug,
          name: p.name,
          category: p.category,
          status: p.status,
        })),
      },
      { status: 200 },
    );
  }

  return Response.json(
    { ok: false, error: "Unsupported demo resource. Allowed: products." },
    { status: 400 },
  );
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return Response.json({ ok: false, error: "Rate limit exceeded (max 20 req/min)." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON request body." }, { status: 400 });
  }

  const normalized = normalizeContact(body);
  const errors = validateContact(normalized);

  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, valid: false, errors }, { status: 422 });
  }

  return Response.json(
    {
      ok: true,
      valid: true,
      note: "Dry-run validation succeeded (no email sent from playground).",
      normalized,
    },
    { status: 200 },
  );
}
