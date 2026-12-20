import { createFileRoute } from "@tanstack/react-router";

import {
  ADMIN_COOKIE_NAME,
  parseCookie,
  saveUploadedMedia,
  verifySessionToken,
} from "@/server/cms-storage.server";

function jsonResponse(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

export const Route = createFileRoute("/api/upload")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const token = parseCookie(request.headers.get("cookie"), ADMIN_COOKIE_NAME);
        const session = await verifySessionToken(token);
        if (!session) {
          return jsonResponse({ error: "Unauthorized" }, 401);
        }

        const formData = await request.formData().catch(() => null);
        if (!formData) {
          return jsonResponse({ error: "Invalid form data." }, 400);
        }

        const file = formData.get("file");
        if (!file || !(file instanceof File)) {
          return jsonResponse({ error: "No file uploaded." }, 400);
        }

        const arrayBuffer = await file.arrayBuffer();
        const url = await saveUploadedMedia(file.name, Buffer.from(arrayBuffer));
        return jsonResponse({ url, name: file.name, size: file.size });
      },
    },
  },
});
