import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Flame,
  Heart,
  Leaf,
  ShieldCheck,
  Sparkles,
  Sun,
} from "lucide-react";

import { BrandMark, WhatsAppIcon } from "@/components/brand";
import { ProductIllustration } from "@/components/product-illustration";
import { Reveal } from "@/components/reveal";
import { orderMessage, whatsappUrl } from "@/data/store";
import { useSiteContent } from "@/lib/cms-context";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dhenuraj Organic | A2 Gir Cow Ghee — Bilona Churned" },
      {
        name: "description",
        content:
          "Dhenuraj A2 Gir Cow Ghee — From the farms of Rajasthan to your home. Bilona Churned, Made From Curd, Made by Farmers, FSSAI Certified & Lab Tested.",
      },
      { property: "og:title", content: "Dhenuraj Organic | A2 Gir Cow Ghee" },
      {
        property: "og:description",
        content:
          "From the farms of Rajasthan to your home. Bilona Churned | Made From Curd. Order on WhatsApp for India-wide delivery.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  const { content, isPreview } = useSiteContent();
  const {
    store,
    hero,
    homeSections,
    bilonaSteps,
    bilonaVideos,
    aboutPillars,
    farmFeatures,
    gheeBenefits,
    packagingDetails,
    nutritionalInfo,
    certifications,
    products,
  } = content;

  const previewSearch = isPreview ? { preview: "1" } : {};
  const waHero = whatsappUrl(
    orderMessage(store.productHeadline, "500 ml", store.name),
    store.whatsappNumber
  );
  const waGeneral = whatsappUrl(
    orderMessage(undefined, undefined, store.name),
    store.whatsappNumber
  );

  return (
    <>
      <section className="hero-section">
        <div className="hero-ambient" aria-hidden="true" />
        <div className="page-wrap hero-grid">
          <div className="hero-copy">
            <h1 className="hero-enter hero-enter--2">
              {hero.titleLine1}
              <br />
              <em>{hero.titleAccent}</em>
            </h1>
            <p className="hero-description hero-enter hero-enter--3">
              {hero.descriptionLine1}
              <br />
              {hero.descriptionLine2}
            </p>
            <div className="hero-actions hero-enter hero-enter--4">
              <a
                className="button button-primary button-large button-sheen"
                href={waHero}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="button-whatsapp__icon" />
                {hero.ctaLabel}
              </a>
              <Link className="text-link" to="/products" search={previewSearch}>
                {hero.secondaryLinkLabel} <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div
            className="hero-visual hero-enter hero-enter--visual"
            aria-label={`Original ${store.productHeadline} photographs`}
          >
            <div className="hero-visual__sun" />
            <div className="hero-visual__product hero-visual__product--ghee">
              <img
                className="hero-original-photo"
                src={hero.images.main}
                alt={`${store.productHeadline} jar`}
                loading="eager"
              />
            </div>
            <div className="hero-visual__product hero-visual__product--oil">
              <img
                className="hero-original-photo"
                src={hero.images.secondary}
                alt={`${store.name} Made by Farmers jar`}
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <div className="hero-visual__product hero-visual__product--honey">
              <img
                className="hero-original-photo"
                src={hero.images.tertiary}
                alt={`${store.name} FSSAI Registration Certificate and jar`}
                loading="eager"
              />
            </div>
            <div className="hero-visual__seal">
              <span>{store.brandShort}</span>
              <BrandMark />
            </div>
          </div>
        </div>
        <div className="hero-bottom-band">
          <div className="page-wrap hero-bottom-band__inner">
            {hero.bandItems.map((item, idx) => (
              <span key={`${item}-${idx}`} style={{ display: "contents" }}>
                {idx > 0 && <i aria-hidden="true">✳</i>}
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section craft-section" id="bilona-method">
        <div className="page-wrap">
          <Reveal>
            <div className="section-heading section-heading--split">
              <div>
                <p className="eyebrow">{homeSections.bilonaEyebrow}</p>
                <h2>
                  {homeSections.bilonaTitle} <em>{homeSections.bilonaTitleAccent}</em>
                </h2>
              </div>
              <span className="bilona-result-pill">
                <Sparkles size={15} aria-hidden="true" /> {homeSections.bilonaResult}
              </span>
            </div>
          </Reveal>

          <div className="bilona-steps-grid">
            {bilonaSteps.map((item, idx) => (
              <Reveal key={`${item.step}-${idx}`} delay={idx * 70}>
                <article className="bilona-step-card">
                  <span className="bilona-step-card__num">{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <div className="bilona-videos-header">
              <p className="eyebrow">{homeSections.bilonaVideosEyebrow}</p>
              <h3>{homeSections.bilonaVideosTitle}</h3>
            </div>
            <div className="bilona-videos-grid">
              {bilonaVideos.map((video, idx) => (
                <article className="bilona-video-card" key={`${video.src}-${idx}`}>
                  <div className="bilona-video-card__media">
                    <video
                      src={video.src}
                      controls
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-label={video.title}
                    />
                    <span className="bilona-video-card__badge">{video.step}</span>
                  </div>
                  <div className="bilona-video-card__body">
                    <h4>{video.title}</h4>
                    <p>{video.caption}</p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section about-pillars-section">
        <div className="page-wrap">
          <Reveal>
            <div className="section-heading section-heading--split">
              <div>
                <p className="eyebrow">{homeSections.aboutEyebrow}</p>
                <h2>
                  {homeSections.aboutTitle} <em>{homeSections.aboutTitleAccent}</em>
                </h2>
              </div>
              <Link to="/about" search={previewSearch} className="text-link">
                Read our full story <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <div className="about-pillars-grid">
            {aboutPillars.map((pillar, idx) => (
              <Reveal key={`${pillar.title}-${idx}`} delay={idx * 80}>
                <article className="about-pillar-card">
                  <span className="about-pillar-card__index">0{idx + 1}</span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section farm-section">
        <div className="page-wrap farm-layout">
          <Reveal className="farm-intro">
            <p className="eyebrow eyebrow--light">{homeSections.farmEyebrow}</p>
            <h2>
              {homeSections.farmTitle} <em>{store.farmLocation}.</em>
            </h2>
            <p>{homeSections.farmDescription}</p>
            <div className="farm-photo-frame">
              <img
                src={homeSections.farmImage}
                alt={`Farmers with Gir cows and ${store.productHeadline} jar`}
                loading="lazy"
              />
            </div>
          </Reveal>
          <div className="farm-features-grid">
            {farmFeatures.map((feature, idx) => (
              <Reveal key={`${feature.title}-${idx}`} delay={idx * 70}>
                <article className="farm-feature-card">
                  <span className="farm-feature-card__icon">
                    <Sun size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section benefits-section">
        <div className="page-wrap">
          <Reveal>
            <div className="section-heading section-heading--center">
              <p className="eyebrow">{homeSections.benefitsEyebrow}</p>
              <h2>
                {homeSections.benefitsTitle} <em>{homeSections.benefitsTitleAccent}</em>
              </h2>
            </div>
          </Reveal>
          <div className="benefits-grid">
            {gheeBenefits.map((benefit, idx) => (
              <Reveal key={`${benefit.title}-${idx}`} delay={idx * 70}>
                <article className="benefit-card">
                  <span className="benefit-card__icon">
                    {idx % 3 === 0 ? (
                      <Heart size={22} aria-hidden="true" />
                    ) : idx % 3 === 1 ? (
                      <Flame size={22} aria-hidden="true" />
                    ) : (
                      <Leaf size={22} aria-hidden="true" />
                    )}
                  </span>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section nutrition-section" id="nutrition">
        <div className="page-wrap">
          <Reveal>
            <div className="section-heading section-heading--split">
              <div>
                <p className="eyebrow">{homeSections.nutritionEyebrow}</p>
                <h2>
                  {homeSections.nutritionTitle} <em>{homeSections.nutritionTitleAccent}</em>
                </h2>
              </div>
              <a
                className="button button-primary button-sheen"
                href={waHero}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="button-whatsapp__icon" /> Order 500 ml Jar
              </a>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div className="label-banner-frame">
              <img
                src={homeSections.labelBannerImage}
                alt={`Official ${store.productHeadline} label`}
                loading="lazy"
              />
            </div>
          </Reveal>

          <div className="nutrition-grid">
            <Reveal delay={90}>
              <div className="packaging-card">
                <h3>Packaging &amp; Storage</h3>
                <dl className="packaging-list">
                  {packagingDetails.map((item) => (
                    <div className="packaging-list__row" key={item.label}>
                      <dt>{item.label}</dt>
                      <dd>{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="nutrition-card">
                <h3>Nutritional Information (Approx. Values per 100g)</h3>
                <table className="nutrition-table">
                  <thead>
                    <tr>
                      <th>Nutrient</th>
                      <th>Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {nutritionalInfo.map((row) => (
                      <tr key={row.nutrient}>
                        <td>{row.nutrient}</td>
                        <td>{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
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
                {homeSections.certTitle} <em>{homeSections.certTitleAccent}</em>
              </h2>
            </Reveal>
            <div className="certification-grid">
              {certifications.map((cert, idx) => (
                <Reveal key={`${cert.title}-${idx}`} delay={idx * 70}>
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

      <section className="section category-section">
        <div className="page-wrap">
          <Reveal>
            <div className="section-heading section-heading--split">
              <div>
                <p className="eyebrow">{homeSections.pantryEyebrow}</p>
                <h2>
                  {homeSections.pantryTitle} <em>{homeSections.pantryTitleAccent}</em>
                </h2>
              </div>
              <Link to="/products" search={previewSearch} className="text-link">
                View all products <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <div className="category-grid">
            {products.map((product, index) => (
              <Reveal key={product.id} delay={index * 90}>
                <Link
                  className={`category-card category-card--${product.id}`}
                  to="/products"
                  search={previewSearch}
                >
                  <span className="category-card__number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <ProductIllustration
                    kind={product.id}
                    src={product.image}
                    alt={product.name}
                    compact
                  />
                  <div className="category-card__copy">
                    <span className="eyebrow eyebrow--small">{product.category}</span>
                    <h3>{product.name}</h3>
                    <span className="category-card__link">
                      Discover <ArrowRight size={16} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section how-section">
        <div className="page-wrap how-layout">
          <Reveal className="how-heading">
            <p className="eyebrow">{homeSections.howEyebrow}</p>
            <h2>
              {homeSections.howTitle} <em>{homeSections.howTitleAccent}</em>
            </h2>
            <p>{homeSections.howSubtitle}</p>
          </Reveal>
          <div className="how-steps">
            {homeSections.howSteps.map((step, idx) => (
              <Reveal key={`${step.number}-${idx}`} delay={60 + idx * 80}>
                <Step number={step.number} title={step.title} text={step.text} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="closing-cta">
        <div className="page-wrap closing-cta__inner">
          <Reveal>
            <div>
              <p className="eyebrow eyebrow--light">{homeSections.closingEyebrow}</p>
              <h2>
                {homeSections.closingTitle} <em>{homeSections.closingTitleAccent}</em>
              </h2>
            </div>
          </Reveal>
          <a
            className="button button-light button-large button-sheen"
            href={waGeneral}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon className="button-whatsapp__icon" /> {homeSections.closingCtaLabel}
          </a>
        </div>
      </section>
    </>
  );
}

function Step({ number, title, text }: { number: string; title: string; text: string }) {
  return (
    <article className="how-step">
      <span className="how-step__number">{number}</span>
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      <ArrowRight className="how-step__arrow" size={20} aria-hidden="true" />
    </article>
  );
}
