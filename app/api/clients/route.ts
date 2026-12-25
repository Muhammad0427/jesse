import { errorResponse, getAdmin, hashPassword, requireSession } from "@/lib/server/auth";
import { StoreNotConfiguredError, addClient, listClients } from "@/lib/server/store";

function storeError(err: unknown, message: string) {
  console.error("clients error:", err);
  return errorResponse(500, err instanceof StoreNotConfiguredError ? "Account storage not configured" : message);
}

export async function GET(request: Request) {
  const session = requireSession(request, "admin");
  if (session instanceof Response) return session;

  try {
    return Response.json({ clients: await listClients() });
  } catch (err) {
    return storeError(err, "Failed to load clients.");
  }
}

export async function POST(request: Request) {
  const session = requireSession(request, "admin");
  if (session instanceof Response) return session;

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return errorResponse(400, "Invalid request body");

  const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
  const organizationName = text(body.organizationName);
  const contactName = text(body.contactName);
  const contactEmail = text(body.contactEmail).toLowerCase();
  const password = typeof body.password === "string" ? body.password : "";
  const orgType = body.orgType;

  if (!organizationName || !contactName || !contactEmail || !password) {
    return errorResponse(400, "All fields are required.");
  }
  if (orgType !== "hospital" && orgType !== "carrier") {
    return errorResponse(400, "Organization type must be hospital or carrier.");
  }
  if (!/^\S+@\S+\.\S+$/.test(contactEmail)) {
    return errorResponse(400, "Enter a valid contact email.");
  }
  if (password.length < 8) {
    return errorResponse(400, "Password must be at least 8 characters.");
  }

  try {
    const client =
      contactEmail === getAdmin()?.user.email
        ? null
        : await addClient({ organizationName, orgType, contactName, contactEmail }, hashPassword(password));
    if (!client) return errorResponse(409, "That email is already in use.");
    return Response.json({ client }, { status: 201 });
  } catch (err) {
    return storeError(err, "Failed to add client.");
  }
}
