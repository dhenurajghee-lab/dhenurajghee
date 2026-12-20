import { ArrowRight } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { useSiteContent } from "@/lib/cms-context";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products | Dhenuraj A2 Gir Cow Ghee & Pantry Staples" },
      {
        name: "description",
        content:
          "Explore Dhenuraj A2 Gir Cow Ghee (Bilona Churned | Made From Curd), complete nutritional information, packaging details, and pantry staples. Order on WhatsApp.",
      },
      { property: "og:title", content: "Dhenuraj Organic Products | A2 Gir Cow Ghee" },
      {
        property: "og:description",
        content: "Choose your jar size and ask us about prices and delivery on WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const { content, isPreview } = useSiteContent();
  const { store, products, productsPage, homeSections, packagingDetails, nutritionalInfo } =
    content;
  const previewSearch = isPreview ? { preview: "1" } : {};

  return (
    <>
      <section className="page-intro page-intro--products">
        <div className="page-wrap page-intro__inner">
          <div>
            <p className="eyebrow">{productsPage.introEyebrow}</p>
            <h1>
              {store.productHeadline} &amp; <em>{productsPage.introTitleAccent}</em>
            </h1>
            <p>
              {store.productSubtitle} — {store.badge}. {productsPage.introDescription}
            </p>
          </div>
          <div className="page-intro__note">
            <span>01 — {String(products.length).padStart(2, "0")}</span>
            <strong>{store.tagline}</strong>
          </div>
        </div>
      </section>
      <section className="section products-page-section">
        <div className="page-wrap">
          <div className="products-toolbar">
            <p>
              <strong>{products.length} A2 Gir Cow Ghee packs</strong>
              <span> · {productsPage.toolbarNote}</span>
            </p>
            <Link className="text-link" to="/contact" search={previewSearch}>
              Ask us anything <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="products-grid">
            {products.map((product, index) => (
              <Reveal key={product.id} delay={index * 100}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>

          {homeSections.labelBannerImage && (
            <Reveal delay={100}>
              <div className="label-banner-frame label-banner-frame--products">
                <img
                  src={homeSections.labelBannerImage}
                  alt={`${store.productHeadline} product label with nutritional information and FSSAI certification`}
                  loading="lazy"
                />
              </div>
            </Reveal>
          )}

          <div className="nutrition-grid">
            <Reveal delay={120}>
              <div className="packaging-card">
                <h3>Product Label &amp; Packaging Details</h3>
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

            <Reveal delay={160}>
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

          <div className="products-note">
            <span className="products-note__mark">✳</span>
            <p>{productsPage.bottomNote}</p>
          </div>
        </div>
      </section>
    </>
  );
}
