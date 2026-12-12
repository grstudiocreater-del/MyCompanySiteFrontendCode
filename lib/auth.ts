import { cookies } from "next/headers";

export type UserRole = "studio_admin" | "team_member" | "client_admin" | "client_member";

export type AuthSession = {
  userId: string;
  email: string;
  name: string;
  role: UserRole;
  clientId?: string;
  exp: number;
};

export const SESSION_COOKIE_NAME = "gr_session";
const encoder = new TextEncoder();

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(input: string): Uint8Array {
  const padded = input.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((input.length + 3) % 4);
  const binary = atob(padded);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
  return out;
}

function getSigningSecret(): string | null {
  return process.env.SESSION_SECRET?.trim() || process.env.ADMIN_ACCESS_TOKEN?.trim() || null;
}

async function signValue(payloadB64: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(payloadB64));
  return toBase64Url(new Uint8Array(sig));
}

export function timingSafeEqualStr(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/**
 * Signs an AuthSession into a compact HMAC-SHA256 token (Cloudflare Workers compatible).
 */
export async function createSessionToken(session: Omit<AuthSession, "exp">, ttlSeconds = 60 * 60 * 12): Promise<string | null> {
  const secret = getSigningSecret();
  if (!secret) return null;

  const full: AuthSession = {
    ...session,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  };
  const payloadB64 = toBase64Url(encoder.encode(JSON.stringify(full)));
  const sig = await signValue(payloadB64, secret);
  return `${payloadB64}.${sig}`;
}

export async function verifySessionToken(token: string | undefined): Promise<AuthSession | null> {
  const secret = getSigningSecret();
  if (!secret || !token || !token.includes(".")) return null;

  const [payloadB64, sig] = token.split(".");
  if (!payloadB64 || !sig) return null;

  const expectedSig = await signValue(payloadB64, secret);
  if (!timingSafeEqualStr(sig, expectedSig)) return null;

  try {
    const json = new TextDecoder().decode(fromBase64Url(payloadB64));
    const parsed = JSON.parse(json) as AuthSession;
    if (!parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function getServerSession(): Promise<AuthSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function isAdminSession(session: AuthSession | null): session is AuthSession {
  return Boolean(session && (session.role === "studio_admin" || session.role === "team_member"));
}

export function isClientSession(session: AuthSession | null): session is AuthSession {
  return Boolean(
    session &&
      (session.role === "client_admin" || session.role === "client_member") &&
      Boolean(session.clientId),
  );
}
