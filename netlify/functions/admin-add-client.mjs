import { DEMO_USERS, verifyToken, hashPassword } from "./_auth.mjs";
import { addClient } from "./_store.mjs";

const VALID_ORG_TYPES = ["hospital", "carrier"];

export const handler = async (event) => {
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
      },
      body: "",
    };
  }

  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  const secret = process.env.SESSION_SECRET;
  if (!secret) {
    return { statusCode: 500, body: JSON.stringify({ error: "Session secret not configured" }) };
  }

  const authHeader = event.headers.authorization || event.headers.Authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;
  const payload = verifyToken(token, secret);
  if (!payload) {
    return { statusCode: 401, body: JSON.stringify({ error: "Unauthorized. Please sign in again." }) };
  }
  if (payload.role !== "admin") {
    return { statusCode: 403, body: JSON.stringify({ error: "Only admins can add client accounts." }) };
  }

  let organizationName, orgType, contactName, contactEmail, password;
  try {
    const body = JSON.parse(event.body || "{}");
    organizationName = (body.organizationName || "").trim();
    orgType = body.orgType;
    contactName = (body.contactName || "").trim();
    contactEmail = (body.contactEmail || "").trim().toLowerCase();
    password = body.password || "";
  } catch {
    return { statusCode: 400, body: JSON.stringify({ error: "Invalid request body" }) };
  }

  if (!organizationName || !contactName || !contactEmail || !password) {
    return { statusCode: 400, body: JSON.stringify({ error: "All fields are required." }) };
  }
  if (!VALID_ORG_TYPES.includes(orgType)) {
    return { statusCode: 400, body: JSON.stringify({ error: "Organization type must be hospital or carrier." }) };
  }
  if (!/^\S+@\S+\.\S+$/.test(contactEmail)) {
    return { statusCode: 400, body: JSON.stringify({ error: "Enter a valid contact email." }) };
  }
  if (password.length < 8) {
    return { statusCode: 400, body: JSON.stringify({ error: "Password must be at least 8 characters." }) };
  }
  if (DEMO_USERS[contactEmail]) {
    return { statusCode: 409, body: JSON.stringify({ error: "That email is already in use." }) };
  }

  try {
    const client = await addClient({
      organizationName,
      orgType,
      contactName,
      contactEmail,
      passwordHash: hashPassword(password),
    });
    return {
      statusCode: 201,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ client }),
    };
  } catch (err) {
    if (err.message === "EMAIL_TAKEN") {
      return { statusCode: 409, body: JSON.stringify({ error: "That email is already in use." }) };
    }
    console.error("admin-add-client error:", err);
    return { statusCode: 500, body: JSON.stringify({ error: "Failed to add client." }) };
  }
};
