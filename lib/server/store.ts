import crypto from "crypto";
import type { AuthUser } from "@/lib/auth";
import type { ClientRecord, ClientUser, ClientWithUsers } from "@/lib/clients";
import type { ContactMessage, MessageInput } from "@/lib/messages";

// One Redis hash: login email -> account. Keeping the client and its first login
// in a single field lets HSETNX create both atomically, and one hash for every
// login keeps emails unique across clients.
const ACCOUNTS_KEY = "medreview24:accounts";
const MESSAGES_KEY = "medreview24:messages";
const MESSAGES_SHOWN = 200;

interface Account {
  client: ClientRecord;
  /** Set for additional users; the primary contact's account has none. */
  user?: ClientUser;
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

async function getAccount(email: string): Promise<Account | null> {
  const raw = await redis<string | null>("HGET", ACCOUNTS_KEY, email);
  return raw ? (JSON.parse(raw) as Account) : null;
}

/** Newest client first; each client's additional users oldest first. */
export async function listClients(): Promise<ClientWithUsers[]> {
  const accounts = (await redis<string[]>("HVALS", ACCOUNTS_KEY)).map((raw) => JSON.parse(raw) as Account);
  return accounts
    .filter((account) => !account.user)
    .map(({ client }) => ({
      ...client,
      users: accounts
        .flatMap((account) => (account.user && account.client.id === client.id ? [account.user] : []))
        .sort((a, b) => a.createdAt.localeCompare(b.createdAt)),
    }))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function findUser(email: string): Promise<{ user: AuthUser; passwordHash: string } | null> {
  const account = await getAccount(email);
  if (!account) return null;
  const { client, user, passwordHash } = account;
  return {
    user: {
      email: user?.email ?? client.contactEmail,
      name: user?.name ?? client.contactName,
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

/** Returns null if the email already has an account. */
export async function addClientUser(
  { id, organizationName, orgType, contactName, contactEmail, createdAt }: ClientRecord,
  details: Omit<ClientUser, "createdAt">,
  passwordHash: string,
): Promise<ClientUser | null> {
  const user: ClientUser = { ...details, createdAt: new Date().toISOString() };
  const client: ClientRecord = { id, organizationName, orgType, contactName, contactEmail, createdAt };
  const account: Account = { client, user, passwordHash };
  const created = await redis<number>("HSETNX", ACCOUNTS_KEY, user.email, JSON.stringify(account));
  return created === 1 ? user : null;
}

/** Works for the primary contact and additional users; false if the client has no such login. */
export async function setPassword(clientId: string, email: string, passwordHash: string): Promise<boolean> {
  const account = await getAccount(email);
  if (account?.client.id !== clientId) return false;
  await redis("HSET", ACCOUNTS_KEY, email, JSON.stringify({ ...account, passwordHash }));
  return true;
}

/** Removes an additional user. The primary contact's login is the client itself, so it is refused here. */
export async function removeClientUser(clientId: string, email: string): Promise<boolean> {
  const account = await getAccount(email);
  if (!account?.user || account.client.id !== clientId) return false;
  return (await redis<number>("HDEL", ACCOUNTS_KEY, email)) === 1;
}

/** Removes a client and every login it has. */
export async function removeClient(id: string): Promise<boolean> {
  const client = (await listClients()).find((c) => c.id === id);
  if (!client) return false;
  await redis("HDEL", ACCOUNTS_KEY, client.contactEmail, ...client.users.map((u) => u.email));
  return true;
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
