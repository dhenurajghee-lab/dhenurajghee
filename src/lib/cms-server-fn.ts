import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";

import type { SiteContent } from "@/lib/cms-types";

export const loadSiteContentFn = createServerFn({ method: "GET" })
  .inputValidator((data: { preview?: boolean } | undefined) => data ?? {})
  .handler(async ({ data }): Promise<{ content: SiteContent; isPreview: boolean }> => {
    const {
      ADMIN_COOKIE_NAME,
      getDraftContent,
      getPublishedContent,
      parseCookie,
      verifySessionToken,
    } = await import("@/server/cms-storage.server");

    if (data?.preview) {
      const req = getRequest();
      const token = parseCookie(req.headers.get("cookie"), ADMIN_COOKIE_NAME);
      const session = await verifySessionToken(token);
      if (session) {
        return { content: await getDraftContent(), isPreview: true };
      }
    }

    return { content: await getPublishedContent(), isPreview: false };
  });
