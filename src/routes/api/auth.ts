import { createFileRoute } from "@tanstack/react-router";

import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  parseCookie,
  updateAdminCredentials,
  verifyAdminCredentials,
  verifySessionToken,
} from "@/server/cms-storage.server";

function jsonResponse(data: unknown, status = 200, headers?: Record<string, string>) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      ...headers,
    },
  });
}

function buildCookie(value: string, maxAgeSeconds: number): string {
  return `${ADMIN_COOKIE_NAME}=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAgeSeconds}`;
}

export const Route = createFileRoute("/api/auth")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const token = parseCookie(request.headers.get("cookie"), ADMIN_COOKIE_NAME);
        const session = await verifySessionToken(token);
        if (!session) {
          return jsonResponse({ authenticated: false });
        }
        return jsonResponse({ authenticated: true, username: session.username });
      },
      POST: async ({ request }) => {
        const body = (await request.json().catch(() => ({}))) as {
          action?: string;
          username?: string;
          password?: string;
          currentPassword?: string;
        };

        if (body.action === "logout") {
          return jsonResponse(
            { ok: true, authenticated: false },
            200,
            { "set-cookie": buildCookie("", 0) }
          );
        }

        if (body.action === "update-credentials") {
          const token = parseCookie(request.headers.get("cookie"), ADMIN_COOKIE_NAME);
          const session = await verifySessionToken(token);
          if (!session) {
            return jsonResponse({ error: "Unauthorized" }, 401);
          }
          if (!body.currentPassword) {
            return jsonResponse({ error: "Current password is required." }, 400);
          }
          const valid = await verifyAdminCredentials(session.username, body.currentPassword);
          if (!valid) {
            return jsonResponse({ error: "Current password is incorrect." }, 403);
          }
          const nextUsername = (body.username || session.username).trim();
          await updateAdminCredentials(nextUsername, body.password || "");
          const newToken = await createSessionToken(nextUsername);
          return jsonResponse(
            { ok: true, username: nextUsername },
            200,
            { "set-cookie": buildCookie(newToken, 60 * 60 * 24 * 7) }
          );
        }

        // Default: login
        const username = body.username || "";
        const password = body.password || "";
        const valid = await verifyAdminCredentials(username, password);
        if (!valid) {
          return jsonResponse({ error: "Invalid username or password." }, 401);
        }

        const token = await createSessionToken(username.trim());
        return jsonResponse(
          { ok: true, authenticated: true, username: username.trim() },
          200,
          { "set-cookie": buildCookie(token, 60 * 60 * 24 * 7) }
        );
      },
    },
  },
});
