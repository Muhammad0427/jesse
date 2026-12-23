import crypto from "crypto";
import { getStore } from "@netlify/blobs";

const STORE_NAME = "medreview24-accounts";
const DATA_KEY = "accounts";

function store() {
  return getStore(STORE_NAME);
}

async function loadData() {
  const data = await store().get(DATA_KEY, { type: "json" });
  return data || { clients: [], users: {} };
}

async function saveData(data) {
  await store().setJSON(DATA_KEY, data);
}

export async function listClients() {
  const data = await loadData();
  return data.clients;
}

export async function findAddedUser(email) {
  const data = await loadData();
  return data.users[email] || null;
}

export async function addClient({ organizationName, orgType, contactName, contactEmail, passwordHash }) {
  const data = await loadData();
  if (data.users[contactEmail]) {
    throw new Error("EMAIL_TAKEN");
  }
  const client = {
    id: crypto.randomUUID(),
    organizationName,
    orgType,
    contactName,
    contactEmail,
    createdAt: new Date().toISOString(),
  };
  data.clients.push(client);
  data.users[contactEmail] = {
    password: passwordHash,
    user: { email: contactEmail, name: contactName, role: orgType, organization: organizationName },
  };
  await saveData(data);
  return client;
}
