import { verifyToken } from "./_auth.mjs";
import { listClients } from "./_store.mjs";

export const handler = async (event) => {
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Methods": "GET, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
      },
      body: "",
    };
  }

  if (event.httpMethod !== "GET") {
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
    return { statusCode: 403, body: JSON.stringify({ error: "Only admins can view client accounts." }) };
  }

  try {
    const clients = await listClients();
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clients }),
    };
  } catch (err) {
    console.error("admin-list-clients error:", err);
    return { statusCode: 500, body: JSON.stringify({ error: "Failed to load clients." }) };
  }
};
