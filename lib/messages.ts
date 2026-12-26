/** Shared by the public forms, the API route, and the admin dashboard. */
export interface MessageInput {
  name: string;
  email: string;
  organization: string;
  role: string;
  topic: string;
  message: string;
}

export interface ContactMessage extends MessageInput {
  id: string;
  createdAt: string;
}

export const MESSAGE_LIMITS: Record<keyof MessageInput, number> = {
  name: 200,
  email: 254,
  organization: 200,
  role: 200,
  topic: 200,
  message: 5000,
};

export async function sendMessage(input: MessageInput): Promise<void> {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  }).catch(() => null);
  if (!res?.ok) {
    const data = await res?.json().catch(() => null);
    throw new Error(data?.error || "Your message could not be sent. Please try again.");
  }
}
