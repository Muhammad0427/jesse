import { errorResponse, hashPassword, requireSession } from "@/lib/server/auth";
import { isAdminEmail, loginProblem, storeError, text } from "@/lib/server/clientRequests";
import { addClientUser, listClients } from "@/lib/server/store";

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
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
