import { createContext, useContext, type ReactNode } from "react";

import { DEFAULT_SITE_CONTENT } from "@/data/store";
import type { SiteContent } from "@/lib/cms-types";

type CmsContextValue = {
  content: SiteContent;
  isPreview: boolean;
};

const CmsContext = createContext<CmsContextValue>({
  content: DEFAULT_SITE_CONTENT,
  isPreview: false,
});

export function CmsProvider({
  content,
  isPreview,
  children,
}: {
  content: SiteContent;
  isPreview: boolean;
  children: ReactNode;
}) {
  return (
    <CmsContext.Provider value={{ content, isPreview }}>
      {children}
    </CmsContext.Provider>
  );
}

export function useSiteContent(): CmsContextValue {
  return useContext(CmsContext);
}
