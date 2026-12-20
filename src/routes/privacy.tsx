import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Dhanuj Raj" },
      {
        name: "description",
        content:
          "Learn how Dhanuj Raj’s website uses necessary storage and optional analytics, and how to change your choices.",
      },
      { property: "og:title", content: "Privacy Policy | Dhanuj Raj" },
      {
        property: "og:description",
        content: "Understand the website’s necessary storage and optional analytics choices.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <section className="section privacy-page">
      <div className="page-wrap privacy-page__inner">
        <p className="eyebrow">YOUR PRIVACY</p>
        <h1>
          Privacy <em>policy.</em>
        </h1>
        <p className="privacy-page__updated">
          A simple guide to the choices available on this website.
        </p>
        <div className="privacy-copy">
          <h2>Necessary storage</h2>
          <p>
            Some storage is needed for the website to work and to remember the privacy choice you
            make.
          </p>
          <h2>Analytics</h2>
          <p>
            Lovable counts visits without identifying you. If you accept analytics, the site also
            measures clicks. This helps Dhanuj Raj understand how the website is used.
          </p>
          <p>
            Google Analytics can be enabled by the site owner after a measurement ID is added. When
            enabled, it follows the same analytics choice shown in Cookie settings.
          </p>
          <h2>Change your choice</h2>
          <p>
            Use{" "}
            <button
              className="inline-settings-button"
              type="button"
              onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}
            >
              Cookie settings
            </button>{" "}
            at the bottom of any page to change your analytics choice. You can also use the controls
            shown below while reading this policy.
          </p>
          <h2>Contact</h2>
          <p>
            For questions about Dhanuj Raj’s products or orders,{" "}
            <Link to="/contact">visit the contact page</Link> and reach us on WhatsApp.
          </p>
        </div>
      </div>
    </section>
  );
}
