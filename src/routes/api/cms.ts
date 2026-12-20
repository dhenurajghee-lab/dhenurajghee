import { createFileRoute } from "@tanstack/react-router";

import type { SiteContent } from "@/lib/cms-types";
import {
  ADMIN_COOKIE_NAME,
  discardDraftContent,
  getDraftContent,
  getPublishedContent,
  parseCookie,
  publishDraftContent,
  readCmsEnvelope,
  saveDraftContent,
  verifySessionToken,
} from "@/server/cms-storage.server";

function jsonResponse(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

async function requireAdmin(request: Request) {
  const token = parseCookie(request.headers.get("cookie"), ADMIN_COOKIE_NAME);
  return await verifySessionToken(token);
}

export const Route = createFileRoute("/api/cms")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const mode = url.searchParams.get("mode");

        if (mode === "admin") {
          const session = await requireAdmin(request);
          if (!session) return jsonResponse({ error: "Unauthorized" }, 401);
          const envelope = await readCmsEnvelope();
          return jsonResponse(envelope);
        }

        if (mode === "preview") {
          const session = await requireAdmin(request);
          if (!session) return jsonResponse({ error: "Unauthorized" }, 401);
          const draft = await getDraftContent();
          return jsonResponse(draft);
        }

        const published = await getPublishedContent();
        return jsonResponse(published);
      },
      POST: async ({ request }) => {
        const session = await requireAdmin(request);
        if (!session) return jsonResponse({ error: "Unauthorized" }, 401);

        const body = (await request.json().catch(() => ({}))) as {
          action?: string;
          draft?: SiteContent;
        };

        if (body.action === "save-draft" && body.draft) {
          const envelope = await saveDraftContent(body.draft);
          return jsonResponse(envelope);
        }

        if (body.action === "publish") {
          const envelope = await publishDraftContent();
          return jsonResponse(envelope);
        }

        if (body.action === "discard") {
          const envelope = await discardDraftContent();
          return jsonResponse(envelope);
        }

        return jsonResponse({ error: "Invalid action" }, 400);
      },
    },
  },
});
