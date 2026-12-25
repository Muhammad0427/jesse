import type { AuthUser } from "@/lib/auth";
import {
  SESSION_TIMEOUT_MS,
  errorResponse,
  getAdmin,
  signToken,
  verifyAdminPassword,
  verifyPassword,
} from "@/lib/server/auth";
import { StoreNotConfiguredError, findUser } from "@/lib/server/store";

async function authenticate(email: string, password: string): Promise<AuthUser | null> {
  const admin = getAdmin();
  if (admin && email === admin.user.email) {
    return verifyAdminPassword(password, admin.password) ? admin.user : null;
  }
  const match = await findUser(email);
  return match && verifyPassword(password, match.passwordHash) ? match.user : null;
}

export async function POST(request: Request) {
  const secret = process.env.SESSION_SECRET;
  if (!secret) return errorResponse(500, "Session secret not configured");

  const body = await request.json().catch(() => null);
  if (typeof body?.email !== "string" || typeof body?.password !== "string") {
    return errorResponse(400, "Invalid request body");
  }

  try {
    const user = await authenticate(body.email.trim().toLowerCase(), body.password);
    if (!user) return errorResponse(401, "Invalid email or password. Please try again.");

    const expiresAt = Date.now() + SESSION_TIMEOUT_MS;
    const token = signToken({ email: user.email, role: user.role, exp: expiresAt }, secret);
    return Response.json({ user, token, expiresAt });
  } catch (err) {
    console.error("login error:", err);
    return err instanceof StoreNotConfiguredError
      ? errorResponse(500, "Account storage not configured")
      : errorResponse(500, "Login failed. Please try again.");
  }
}
