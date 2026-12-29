import { errorResponse, hashPassword, requireSession } from "@/lib/server/auth";
import { isAdminEmail, loginProblem, passwordProblem, storeError, text } from "@/lib/server/clientRequests";
import { addClientUser, listClients, removeClientUser, setPassword } from "@/lib/server/store";

type Context = { params: Promise<{ id: string }> };

export async function POST(request: Request, { params }: Context) {
  const session = requireSession(request, "admin");
  if (session instanceof Response) return session;

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return errorResponse(400, "Invalid request body");

  const name = text(body.name);
  const email = text(body.email).toLowerCase();
  const password = typeof body.password === "string" ? body.password : "";

  if (!name || !email || !password) return errorResponse(400, "All fields are required.");
  const problem = loginProblem(email, password);
  if (problem) return errorResponse(400, problem);

  try {
    const { id } = await params;
    const client = (await listClients()).find((c) => c.id === id);
    if (!client) return errorResponse(404, "Client not found.");

    const user = isAdminEmail(email)
      ? null
      : await addClientUser(client, { name, email }, hashPassword(password));
    if (!user) return errorResponse(409, "That email is already in use.");
    return Response.json({ user }, { status: 201 });
  } catch (err) {
    return storeError(err, "Failed to add user.");
  }
}

/** Sets a new password for any of the client's logins, including the primary contact's. */
export async function PATCH(request: Request, { params }: Context) {
  const session = requireSession(request, "admin");
  if (session instanceof Response) return session;

  const body = await request.json().catch(() => null);
  const email = text(body?.email).toLowerCase();
  const password = typeof body?.password === "string" ? body.password : "";
  if (!email || !password) return errorResponse(400, "All fields are required.");
  const problem = passwordProblem(password);
  if (problem) return errorResponse(400, problem);

  try {
    const { id } = await params;
    const changed = await setPassword(id, email, hashPassword(password));
    return changed ? Response.json({ ok: true }) : errorResponse(404, "User not found.");
  } catch (err) {
    return storeError(err, "Failed to reset password.");
  }
}

export async function DELETE(request: Request, { params }: Context) {
  const session = requireSession(request, "admin");
  if (session instanceof Response) return session;

  const body = await request.json().catch(() => null);
  const email = text(body?.email).toLowerCase();
  if (!email) return errorResponse(400, "All fields are required.");

  try {
    const { id } = await params;
    const removed = await removeClientUser(id, email);
    return removed ? Response.json({ ok: true }) : errorResponse(404, "User not found.");
  } catch (err) {
    return storeError(err, "Failed to remove user.");
  }
}
