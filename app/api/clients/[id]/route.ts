import { errorResponse, requireSession } from "@/lib/server/auth";
import { storeError } from "@/lib/server/clientRequests";
import { removeClient } from "@/lib/server/store";

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = requireSession(request, "admin");
  if (session instanceof Response) return session;

  try {
    const { id } = await params;
    const removed = await removeClient(id);
    return removed ? Response.json({ ok: true }) : errorResponse(404, "Client not found.");
  } catch (err) {
    return storeError(err, "Failed to remove client.");
  }
}
