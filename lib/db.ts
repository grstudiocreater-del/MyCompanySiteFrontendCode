import { getCloudflareContext } from "@opennextjs/cloudflare";

export type D1PreparedStatement = {
  bind: (...values: unknown[]) => D1PreparedStatement;
  first: <T = Record<string, unknown>>() => Promise<T | null>;
  all: <T = Record<string, unknown>>() => Promise<{ results: T[] }>;
  run: () => Promise<{ success: boolean; meta?: Record<string, unknown> }>;
};

export type D1DatabaseLike = {
  prepare: (query: string) => D1PreparedStatement;
};

/**
 * Resolves the optional Cloudflare D1 binding (`DB`) if configured in wrangler.jsonc.
 * Returns null cleanly during local dev or when D1 is not yet provisioned.
 */
export async function getD1Database(): Promise<D1DatabaseLike | null> {
  try {
    const ctx = await getCloudflareContext({ async: true });
    const env = ctx.env as Record<string, unknown> | undefined;
    const db = env?.DB as D1DatabaseLike | undefined;
    return db && typeof db.prepare === "function" ? db : null;
  } catch {
    return null;
  }
}
