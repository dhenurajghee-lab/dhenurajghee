import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import consentDefaults from "../lib/consent-defaults.js?raw";
import { CookieConsent, CookieSettingsTrigger } from "@/components/cookie-consent";
import { SiteLayout } from "@/components/site-shell";
import { STORE } from "@/data/store";
import { CmsProvider } from "@/lib/cms-context";
import { loadSiteContentFn } from "@/lib/cms-server-fn";

const analyticsId = STORE.googleAnalyticsId;
const validAnalyticsId = /^G-[A-Z0-9]+$/.test(analyticsId);
const analyticsScripts = validAnalyticsId
  ? [
      { src: `https://www.googletagmanager.com/gtag/js?id=${analyticsId}`, defer: true },
      {
        children: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${analyticsId}');`,
      },
    ]
  : [];

function NotFoundComponent() {
  return (
    <div className="not-found-page">
      <div className="not-found-card">
        <span className="eyebrow">A little detour</span>
        <h1>404</h1>
        <h2>This page isn’t on our shelves.</h2>
        <p>The address may have changed. Head back to Dhanuj Raj and explore our pantry staples.</p>
        <Link to="/" className="button button-primary">
          Back to home
        </Link>
        <CookieSettingsTrigger />
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="not-found-page">
      <div className="not-found-card">
        <span className="eyebrow">One moment</span>
        <h1 className="not-found-card__title">This page didn’t load.</h1>
        <p>Something went wrong. Try again or head back to Dhanuj Raj.</p>
        <div className="not-found-card__actions">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="button button-primary"
          >
            Try again
          </button>
          <a href="/" className="button button-outline">
            Go home
          </a>
        </div>
        <CookieSettingsTrigger />
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  validateSearch: (search: Record<string, unknown>): { preview?: string } =>
    search["preview"] === "1" || search["preview"] === 1 || search["preview"] === true
      ? { preview: "1" }
      : {},
  loaderDeps: ({ search }) => ({ preview: search.preview === "1" }),
  loader: async ({ deps }) => {
    return await loadSiteContentFn({ data: { preview: deps.preview } });
  },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Dhenuraj Organic | A2 Gir Cow Ghee — Bilona Churned" },
      {
        name: "description",
        content:
          "Dhenuraj A2 Gir Cow Ghee — From the farms of Rajasthan to your home. Bilona Churned, Made From Curd, FSSAI Certified & Lab Tested.",
      },
      { name: "author", content: "Dhenuraj Organic" },
      { property: "og:title", content: "Dhenuraj Organic | A2 Gir Cow Ghee" },
      {
        property: "og:description",
        content: "From the farms of Rajasthan to your home. Pure A2 Gir Cow Ghee delivered across India.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    scripts: [{ children: consentDefaults }, ...analyticsScripts],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const { content, isPreview } = Route.useLoaderData();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isAdminRoute = pathname.startsWith("/admin");

  return (
    <QueryClientProvider client={queryClient}>
      <CmsProvider content={content} isPreview={isPreview}>
        {isAdminRoute ? (
          <Outlet />
        ) : (
          <>
            {isPreview && (
              <div
                style={{
                  background: "#92400e",
                  color: "#fffbeb",
                  padding: "8px 16px",
                  fontSize: "13px",
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "16px",
                  flexWrap: "wrap",
                  position: "sticky",
                  top: 0,
                  zIndex: 1000,
                }}
              >
                <span>PREVIEW MODE — You are viewing unpublished draft changes.</span>
                <Link
                  to="/admin"
                  style={{
                    color: "#fef3c7",
                    textDecoration: "underline",
                  }}
                >
                  Return to Admin Panel
                </Link>
              </div>
            )}
            <SiteLayout>
              {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
              <Outlet />
            </SiteLayout>
            <CookieConsent />
          </>
        )}
      </CmsProvider>
    </QueryClientProvider>
  );
}
