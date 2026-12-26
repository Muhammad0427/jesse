import { MESSAGE_LIMITS, type MessageInput } from "@/lib/messages";
import { errorResponse, requireSession } from "@/lib/server/auth";
import { addMessage, allowMessage, listMessages } from "@/lib/server/store";
import { CONTACT_EMAIL } from "@/lib/site";

const FIELDS = Object.keys(MESSAGE_LIMITS) as (keyof MessageInput)[];

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return errorResponse(400, "Invalid request body");

  const input = {} as MessageInput;
  for (const field of FIELDS) {
    const value = typeof body[field] === "string" ? body[field].trim() : "";
    if (value.length > MESSAGE_LIMITS[field]) {
      return errorResponse(400, `The ${field} field is too long (maximum ${MESSAGE_LIMITS[field]} characters).`);
    }
    input[field] = value;
  }
  if (!input.name || !input.email || !input.organization) {
    return errorResponse(400, "Name, email, and organization are required.");
  }
  if (!/^\S+@\S+\.\S+$/.test(input.email)) return errorResponse(400, "Enter a valid email address.");

  try {
    // Vercel sets x-forwarded-for itself, so callers cannot spoof it.
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
    if (!(await allowMessage(ip))) {
      return errorResponse(429, `Too many messages right now. Please email ${CONTACT_EMAIL} instead.`);
    }
    await addMessage(input);
    return Response.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("contact error:", err);
    return errorResponse(500, `Your message could not be sent. Please email ${CONTACT_EMAIL} instead.`);
  }
}

export async function GET(request: Request) {
  const session = requireSession(request, "admin");
  if (session instanceof Response) return session;

  try {
    return Response.json({ messages: await listMessages() });
  } catch (err) {
    console.error("contact error:", err);
    return errorResponse(500, "Failed to load messages.");
  }
}
