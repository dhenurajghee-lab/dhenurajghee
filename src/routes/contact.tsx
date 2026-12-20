import {
  ArrowUpRight,
  BadgeCheck,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  PackageCheck,
  Phone,
  Truck,
} from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { WhatsAppIcon } from "@/components/brand";
import { orderMessage, whatsappUrl } from "@/data/store";
import { useSiteContent } from "@/lib/cms-context";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Dhenuraj Organic | Order on WhatsApp" },
      {
        name: "description",
        content:
          "Contact Dhenuraj Organic (+91 9609632119, dhenurajin@gmail.com) at Badsahpur, Gurugram, Haryana - 122004. Order A2 Gir Cow Ghee on WhatsApp.",
      },
      { property: "og:title", content: "Contact Dhenuraj Organic | We’re a message away" },
      {
        property: "og:description",
        content: "Ask about A2 Gir Cow Ghee, prices and delivery directly on WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { content } = useSiteContent();
  const { store, contactPage } = content;
  const hasSocialLinks = Boolean(store.socials.instagram || store.socials.facebook);
  const waHref = whatsappUrl(orderMessage(undefined, undefined, store.name), store.whatsappNumber);

  return (
    <>
      <section className="page-intro page-intro--contact">
        <div className="page-wrap page-intro__inner">
          <div>
            <p className="eyebrow">{contactPage.introEyebrow}</p>
            <h1>
              {contactPage.introTitle} <em>{contactPage.introTitleAccent}</em>
            </h1>
            <p>{contactPage.introDescription}</p>
          </div>
          <div className="page-intro__note">
            <span>{store.operator}</span>
            <strong>{store.tagline}</strong>
          </div>
        </div>
      </section>

      <section className="section contact-section">
        <div className="page-wrap contact-layout">
          <div className="contact-main-card">
            <span className="contact-main-card__icon">
              <MessageCircle size={25} aria-hidden="true" />
            </span>
            <p className="eyebrow">{contactPage.cardEyebrow}</p>
            <h2>
              {contactPage.cardTitle} <em>{contactPage.cardTitleAccent}</em>
            </h2>
            <p>{contactPage.cardDescription}</p>
            <a
              className="button button-primary button-large"
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="button-whatsapp__icon" /> Order on WhatsApp{" "}
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <span className="contact-main-card__phone">
              <Phone size={15} aria-hidden="true" /> Phone / WhatsApp: {store.phoneDisplay}
            </span>
            <span className="contact-main-card__phone">
              <Mail size={15} aria-hidden="true" /> Email:{" "}
              <a href={`mailto:${store.email}`}>{store.email}</a>
            </span>
          </div>
          <div className="contact-details">
            <article className="contact-detail-card">
              <span className="contact-detail-card__icon">
                <MapPin size={21} aria-hidden="true" />
              </span>
              <div>
                <h3>Office &amp; Dispatch Address</h3>
                <p>{store.location}</p>
                <small>Farm Origin: {store.farmLocation}</small>
              </div>
            </article>
            <article className="contact-detail-card">
              <span className="contact-detail-card__icon">
                <Truck size={21} aria-hidden="true" />
              </span>
              <div>
                <h3>Delivery</h3>
                <p>{store.delivery}</p>
                <small>Ask us about options for your pin code.</small>
              </div>
            </article>
            <article className="contact-detail-card">
              <span className="contact-detail-card__icon">
                <PackageCheck size={21} aria-hidden="true" />
              </span>
              <div>
                <h3>{contactPage.paymentTitle}</h3>
                <p>{contactPage.paymentValue}</p>
                <small>{contactPage.paymentNote}</small>
              </div>
            </article>
            {store.fssaiLicenseNumber && (
              <article className="contact-detail-card">
                <span className="contact-detail-card__icon">
                  <BadgeCheck size={21} aria-hidden="true" />
                </span>
                <div>
                  <h3>FSSAI Licence</h3>
                  <p>{store.fssaiLicenseNumber}</p>
                  <small>MSME certified &amp; registered under Ministry of Corporate Affairs.</small>
                </div>
              </article>
            )}
            {hasSocialLinks && (
              <div className="contact-social-card">
                <h3>Find us online</h3>
                {store.socials.instagram && (
                  <a href={store.socials.instagram} target="_blank" rel="noopener noreferrer">
                    <Instagram size={18} aria-hidden="true" /> Instagram{" "}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
                {store.socials.facebook && (
                  <a href={store.socials.facebook} target="_blank" rel="noopener noreferrer">
                    <Facebook size={18} aria-hidden="true" /> Facebook{" "}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
        <div className="page-wrap contact-footnote">
          <span>✳</span>
          <p>
            For the latest prices and availability, please check with us directly before placing an
            order.
          </p>
        </div>
      </section>
    </>
  );
}
