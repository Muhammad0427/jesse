import crypto from "crypto";
import type { AuthUser } from "@/lib/auth";
import type { ContactMessage, MessageInput } from "@/lib/messages";

// One Redis hash: contact email -> account. Keeping the client and its login in
// a single field lets HSETNX create both atomically.
const ACCOUNTS_KEY = "medreview24:accounts";
const MESSAGES_KEY = "medreview24:messages";
const MESSAGES_SHOWN = 200;

export interface ClientRecord {
  id: string;
  organizationName: string;
  orgType: "hospital" | "carrier";
  contactName: string;
  contactEmail: string;
  createdAt: string;
}

interface Account {
  client: ClientRecord;
  passwordHash: string;
}

export class StoreNotConfiguredError extends Error {}

async function redis<T>(...command: string[]): Promise<T> {
  // Vercel's Upstash integration sets the KV_* names; Upstash itself uses UPSTASH_*.
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) throw new StoreNotConfiguredError("Redis is not configured");

  const res = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Redis ${command[0]} failed with status ${res.status}`);
  return (await res.json()).result as T;
}

export async function listClients(): Promise<ClientRecord[]> {
  const accounts = await redis<string[]>("HVALS", ACCOUNTS_KEY);
  return accounts
    .map((raw) => (JSON.parse(raw) as Account).client)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function findUser(email: string): Promise<{ user: AuthUser; passwordHash: string } | null> {
  const raw = await redis<string | null>("HGET", ACCOUNTS_KEY, email);
  if (!raw) return null;
  const { client, passwordHash } = JSON.parse(raw) as Account;
  return {
    user: {
      email: client.contactEmail,
      name: client.contactName,
      role: client.orgType,
      organization: client.organizationName,
    },
    passwordHash,
  };
}

/** Returns null if the email already has an account. */
export async function addClient(
  details: Omit<ClientRecord, "id" | "createdAt">,
  passwordHash: string,
): Promise<ClientRecord | null> {
  const client: ClientRecord = { id: crypto.randomUUID(), ...details, createdAt: new Date().toISOString() };
  const account: Account = { client, passwordHash };
  const created = await redis<number>("HSETNX", ACCOUNTS_KEY, client.contactEmail, JSON.stringify(account));
  return created === 1 ? client : null;
}

/** Counts an attempt against the hourly limits; false once a sender (or the whole form) is over. */
export async function allowMessage(ip: string): Promise<boolean> {
  const sender = crypto.createHash("sha256").update(ip).digest("hex");
  const limits: [key: string, max: number][] = [
    [`${MESSAGES_KEY}:rate:${sender}`, 5],
    [`${MESSAGES_KEY}:rate:all`, 100],
  ];
  for (const [key, max] of limits) {
    const count = await redis<number>("INCR", key);
    await redis("EXPIRE", key, "3600", "NX");
    if (count > max) return false;
  }
  return true;
}

export async function addMessage(input: MessageInput): Promise<void> {
  const message: ContactMessage = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), ...input };
  await redis("LPUSH", MESSAGES_KEY, JSON.stringify(message));
}

/** Newest first. */
export async function listMessages(): Promise<ContactMessage[]> {
  const raw = await redis<string[]>("LRANGE", MESSAGES_KEY, "0", String(MESSAGES_SHOWN - 1));
  return raw.map((m) => JSON.parse(m) as ContactMessage);
}
