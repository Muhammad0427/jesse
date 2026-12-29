import crypto from "crypto";
import type { AuthUser, UserRole } from "@/lib/auth";
import { findUser } from "@/lib/server/store";

export const SESSION_TIMEOUT_MS = 30 * 60 * 1000;
const MIN_ADMIN_PASSWORD_LENGTH = 12;

export interface TokenPayload {
  email: string;
  role: UserRole;
  exp: number;
  /** Ties a client's session to their current password; the admin's has none. */
  credential?: string;
}

/** Changes whenever the password is set, even to the same value, because each hash has its own salt. */
export function credentialId(passwordHash: string): string {
  return crypto.createHash("sha256").update(passwordHash).digest("base64url");
}

export function errorResponse(status: number, error: string) {
  return Response.json({ error }, { status });
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt:${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [scheme, salt, hash] = stored.split(":");
  if (scheme !== "scrypt" || !salt || !hash) return false;
  const expected = Buffer.from(hash, "hex");
  const actual = crypto.scryptSync(password, salt, 64);
  return expected.length === actual.length && crypto.timingSafeEqual(expected, actual);
}

/** The admin account lives in environment variables so no credentials are in the repo. */
export function getAdmin(): { user: AuthUser; password: string } | null {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) return null;
  if (password.length < MIN_ADMIN_PASSWORD_LENGTH) {
    console.error(`ADMIN_PASSWORD must be at least ${MIN_ADMIN_PASSWORD_LENGTH} characters; admin login is disabled.`);
    return null;
  }
  return {
    user: { email, name: "Admin", role: "admin", organization: "Medreview24 Admin" },
    password,
  };
}

export function verifyAdminPassword(password: string, expected: string): boolean {
  const digest = (s: string) => crypto.createHash("sha256").update(s).digest();
  return crypto.timingSafeEqual(digest(password), digest(expected));
}

function sign(payload: string, secret: string): Buffer {
  return crypto.createHmac("sha256", secret).update(payload).digest();
}

export function signToken(payload: TokenPayload, secret: string): string {
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${encoded}.${sign(encoded, secret).toString("base64url")}`;
}

function verifyToken(token: string, secret: string): TokenPayload | null {
  const [encoded, signature, extra] = token.split(".");
  if (!encoded || !signature || extra !== undefined) return null;
  const expected = sign(encoded, secret);
  const actual = Buffer.from(signature, "base64url");
  if (actual.length !== expected.length || !crypto.timingSafeEqual(actual, expected)) return null;
  try {
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString()) as TokenPayload;
    return payload.exp && Date.now() <= payload.exp ? payload : null;
  } catch {
    return null;
  }
}

/** Returns the caller's session, or the error response to send back. */
export function requireSession(request: Request, role?: UserRole): TokenPayload | Response {
  const secret = process.env.SESSION_SECRET;
  if (!secret) return errorResponse(500, "Session secret not configured");

  const header = request.headers.get("authorization") ?? "";
  const session = header.startsWith("Bearer ") ? verifyToken(header.slice(7), secret) : null;
  if (!session) return errorResponse(401, "Unauthorized. Please sign in again.");
  if (role && session.role !== role) {
    return errorResponse(403, "You do not have permission to do that.");
  }
  return session;
}

/** Like requireSession, but also refuses a client login that was removed or had its password reset. */
export async function requireActiveSession(request: Request): Promise<TokenPayload | Response> {
  const session = requireSession(request);
  if (session instanceof Response || session.role === "admin") return session;

  try {
    const match = await findUser(session.email);
    if (match && session.credential === credentialId(match.passwordHash)) return session;
    return errorResponse(401, "Unauthorized. Please sign in again.");
  } catch (err) {
    console.error("session check error:", err);
    return errorResponse(500, "Could not check your login. Please try again.");
  }
}
