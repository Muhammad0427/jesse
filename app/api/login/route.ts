import type { AuthUser } from "@/lib/auth";
import {
  type TokenPayload,
  SESSION_TIMEOUT_MS,
  credentialId,
  errorResponse,
  getAdmin,
  signToken,
  verifyAdminPassword,
  verifyPassword,
} from "@/lib/server/auth";
import { StoreNotConfiguredError, findUser } from "@/lib/server/store";

async function authenticate(email: string, password: string): Promise<{ user: AuthUser; credential?: string } | null> {
  const admin = getAdmin();
  if (admin && email === admin.user.email) {
    return verifyAdminPassword(password, admin.password) ? { user: admin.user } : null;
  }
  const match = await findUser(email);
  return match && verifyPassword(password, match.passwordHash)
    ? { user: match.user, credential: credentialId(match.passwordHash) }
    : null;
}

export async function POST(request: Request) {
  const secret = process.env.SESSION_SECRET;
  if (!secret) return errorResponse(500, "Session secret not configured");

  const body = await request.json().catch(() => null);
  if (typeof body?.email !== "string" || typeof body?.password !== "string") {
    return errorResponse(400, "Invalid request body");
  }

  try {
    const match = await authenticate(body.email.trim().toLowerCase(), body.password);
    if (!match) return errorResponse(401, "Invalid email or password. Please try again.");

    const expiresAt = Date.now() + SESSION_TIMEOUT_MS;
    const { user, credential } = match;
    const payload: TokenPayload = { email: user.email, role: user.role, exp: expiresAt, credential };
    const token = signToken(payload, secret);
    return Response.json({ user, token, expiresAt });
  } catch (err) {
    console.error("login error:", err);
    return err instanceof StoreNotConfiguredError
      ? errorResponse(500, "Account storage not configured")
      : errorResponse(500, "Login failed. Please try again.");
  }
}
