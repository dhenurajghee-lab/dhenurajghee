import { createFileRoute } from "@tanstack/react-router";

import { readUploadedMedia } from "@/server/cms-storage.server";

export const Route = createFileRoute("/api/media/$filename")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const media = await readUploadedMedia(params.filename);
        if (!media) {
          return new Response("Not found", { status: 404 });
        }
        return new Response(new Uint8Array(media.buffer), {
          status: 200,
          headers: {
            "content-type": media.contentType,
            "cache-control": "public, max-age=31536000, immutable",
          },
        });
      },
    },
  },
});
