import { errorResponse, getAdmin } from "@/lib/server/auth";
import { StoreNotConfiguredError } from "@/lib/server/store";

const MIN_PASSWORD_LENGTH = 8;

export const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

export const isAdminEmail = (email: string) => email === getAdmin()?.user.email;

/** Returns what is wrong with a new login, or null if it is fine. */
export function loginProblem(email: string, password: string): string | null {
  if (!/^\S+@\S+\.\S+$/.test(email)) return "Enter a valid contact email.";
  return passwordProblem(password);
}

export function passwordProblem(password: string): string | null {
  return password.length < MIN_PASSWORD_LENGTH
    ? `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`
    : null;
}

export function storeError(err: unknown, message: string) {
  console.error("clients error:", err);
  return errorResponse(
    500,
    err instanceof StoreNotConfiguredError ? "Account storage not configured" : message,
  );
}
