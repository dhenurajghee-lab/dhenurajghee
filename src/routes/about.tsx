import type { ReactNode } from "react";
import { ArrowRight, BadgeCheck, HeartHandshake, Leaf, ShieldCheck, Sun } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { Reveal } from "@/components/reveal";
import { orderMessage, whatsappUrl } from "@/data/store";
import { useSiteContent } from "@/lib/cms-context";
import { WhatsAppIcon } from "@/components/brand";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Dhenuraj Organic | From Rajasthan Farms to Your Home" },
      {
        name: "description",
        content:
          "Farmers from Rajasthan, dedicated to purity & tradition. Authentic A2 Gir Cow Ghee made with love & ancient Bilona wisdom at Village Seedpur, Rajasthan.",
      },
      { property: "og:title", content: "About Dhenuraj Organic | Purity & Tradition" },
      {
        property: "og:description",
        content: "From the farms of Rajasthan to your home. Honesty, purity & health in every jar.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { content, isPreview } = useSiteContent();
  const { store, aboutPage, aboutPillars, farmFeatures, certifications, homeSections } = content;
  const previewSearch = isPreview ? { preview: "1" } : {};
  const waHref = whatsappUrl(orderMessage(undefined, undefined, store.name), store.whatsappNumber);

  return (
    <>
      <section className="page-intro page-intro--about">
        <div className="page-wrap page-intro__inner">
          <div>
            <p className="eyebrow">{aboutPage.introEyebrow}</p>
            <h1>
              {store.tagline} — <em>{aboutPage.introTitleAccent}</em>
            </h1>
            <p>{aboutPage.introDescription}</p>
          </div>
          <div className="page-intro__note">
            <span>{store.farmLocation}</span>
            <strong>{store.badge}</strong>
          </div>
        </div>
      </section>

      <section className="section story-section">
        <div className="page-wrap story-grid">
          <div className="story-copy">
            <p className="eyebrow">{aboutPage.storyEyebrow}</p>
            <h2>
              {aboutPage.storyTitle} <em>{aboutPage.storyTitleAccent}</em>
            </h2>
            <div className="about-pillars-stack">
              {aboutPillars.map((pillar) => (
                <div key={pillar.title} className="about-pillar-inline">
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </div>
              ))}
            </div>
            <Link to="/products" search={previewSearch} className="text-link">
              Explore our products &amp; nutrition <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="story-art story-art--photos" aria-label={`${store.name} farm and jar`}>
            <img
              src={aboutPage.storyImageMain}
              alt={`${store.productHeadline} jar with farmers and Gir cows`}
              className="story-art__photo-main"
            />
            <img
              src={aboutPage.storyImageInset}
              alt={`${store.name} Made by Farmers jar`}
              className="story-art__photo-inset"
            />
          </div>
        </div>
      </section>

      <section className="section values-section">
        <div className="page-wrap">
          <div className="section-heading section-heading--center">
            <p className="eyebrow">OUR GIR COW FARM · {store.farmLocation.toUpperCase()}</p>
            <h2>
              {aboutPage.farmSectionTitle} <em>{aboutPage.farmSectionTitleAccent}</em>
            </h2>
          </div>
          <div className="values-grid">
            {farmFeatures.map((feature, idx) => (
              <Reveal key={feature.title} delay={idx * 70}>
                <ValueCard
                  icon={
                    idx % 3 === 0 ? (
                      <Sun size={24} aria-hidden="true" />
                    ) : idx % 3 === 1 ? (
                      <Leaf size={24} aria-hidden="true" />
                    ) : (
                      <HeartHandshake size={24} aria-hidden="true" />
                    )
                  }
                  title={feature.title}
                  text={feature.description}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section certification-section">
        <div className="page-wrap certification-layout">
          <Reveal className="certification-media">
            <img
              src={homeSections.certImage}
              alt={`FSSAI Registration Certificate ${store.fssaiLicenseNumber} and ${store.name}`}
              loading="lazy"
            />
          </Reveal>
          <div className="certification-content">
            <Reveal>
              <p className="eyebrow">{homeSections.certEyebrow}</p>
              <h2>
                {aboutPage.certTitle} <em>{aboutPage.certTitleAccent}</em>
              </h2>
            </Reveal>
            <div className="certification-grid">
              {certifications.map((cert, idx) => (
                <Reveal key={cert.title} delay={idx * 70}>
                  <article className="certification-card">
                    <span className="certification-card__icon">
                      {idx === 0 ? (
                        <BadgeCheck size={22} aria-hidden="true" />
                      ) : (
                        <ShieldCheck size={22} aria-hidden="true" />
                      )}
                    </span>
                    <div>
                      <h3>{cert.title}</h3>
                      <p>{cert.description}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="page-wrap about-cta__inner">
          <div>
            <p className="eyebrow eyebrow--light">FROM RAJASTHAN FARMS TO YOUR HOME</p>
            <h2>
              Let’s talk about <em>your next order.</em>
            </h2>
          </div>
          <a
            className="button button-light button-large"
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon className="button-whatsapp__icon" /> Message us on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}

function ValueCard({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return (
    <article className="value-card">
      <span className="value-card__icon">{icon}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}
