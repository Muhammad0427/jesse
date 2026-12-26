import { errorResponse, hashPassword, requireSession } from "@/lib/server/auth";
import { isAdminEmail, loginProblem, storeError, text } from "@/lib/server/clientRequests";
import { addClient, listClients } from "@/lib/server/store";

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
  const problem = loginProblem(contactEmail, password);
  if (problem) return errorResponse(400, problem);

  try {
    const client =
      isAdminEmail(contactEmail)
        ? null
        : await addClient({ organizationName, orgType, contactName, contactEmail }, hashPassword(password));
    if (!client) return errorResponse(409, "That email is already in use.");
    return Response.json({ client: { ...client, users: [] } }, { status: 201 });
  } catch (err) {
    return storeError(err, "Failed to add client.");
  }
}
