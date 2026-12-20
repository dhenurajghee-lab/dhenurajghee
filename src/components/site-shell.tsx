import { useState, type ReactNode } from "react";
import { ArrowUpRight, Facebook, Instagram, Mail, Menu, X } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { orderMessage, whatsappUrl } from "@/data/store";
import { useSiteContent } from "@/lib/cms-context";
import { BrandMark, WhatsAppIcon } from "@/components/brand";

const navigation = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  const { content } = useSiteContent();
  const store = content.store;
  const waHref = whatsappUrl(orderMessage(undefined, undefined, store.name), store.whatsappNumber);

  return (
    <div className="site-shell">
      <SiteHeader />
      <main className="site-main">{children}</main>
      <SiteFooter />
      <a
        className="floating-whatsapp"
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${store.name} on WhatsApp`}
        title={`Chat with ${store.name} on WhatsApp`}
      >
        <WhatsAppIcon />
        <span className="floating-whatsapp__label">Chat with us</span>
      </a>
    </div>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { content, isPreview } = useSiteContent();
  const store = content.store;
  const previewSearch = isPreview ? { preview: "1" } : {};
  const waHref = whatsappUrl(orderMessage(undefined, undefined, store.name), store.whatsappNumber);

  return (
    <>
      <div className="announcement-bar">
        <span>{store.tagline}</span>
        <span className="announcement-bar__dot" aria-hidden="true">
          ·
        </span>
        <span>{store.badge}</span>
      </div>
      <header className="site-header">
        <div className="site-header__inner page-wrap">
          <Link
            className="brand-lockup"
            to="/"
            search={previewSearch}
            aria-label={`${store.name} home`}
            onClick={() => setMenuOpen(false)}
          >
            <BrandMark />
            <span className="brand-lockup__text">
              <strong>{store.name}</strong>
              <small>{store.productSubtitle.toUpperCase()}</small>
            </span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                search={previewSearch}
                activeProps={{ className: "nav-link is-active" }}
                inactiveProps={{ className: "nav-link" }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <a
            className="button button-header"
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Order on WhatsApp</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <button
            className="mobile-menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>
        {menuOpen && (
          <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                search={previewSearch}
                activeProps={{ className: "mobile-nav__link is-active" }}
                inactiveProps={{ className: "mobile-nav__link" }}
                activeOptions={{ exact: item.to === "/" }}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <a
              className="mobile-nav__order"
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="button-whatsapp__icon" />
              Order on WhatsApp
            </a>
          </nav>
        )}
      </header>
    </>
  );
}

function SiteFooter() {
  const { content, isPreview } = useSiteContent();
  const store = content.store;
  const previewSearch = isPreview ? { preview: "1" } : {};
  const waHref = whatsappUrl(orderMessage(undefined, undefined, store.name), store.whatsappNumber);

  return (
    <footer className="site-footer">
      <div className="page-wrap">
        <div className="site-footer__main">
          <div className="site-footer__brand">
            <Link
              className="brand-lockup brand-lockup--footer"
              to="/"
              search={previewSearch}
              aria-label={`${store.name} home`}
            >
              <BrandMark />
              <span className="brand-lockup__text">
                <strong>{store.name}</strong>
                <small>FROM THE FARMS OF RAJASTHAN</small>
              </span>
            </Link>
            <p>
              {store.tagline}. Authentic A2 Gir Cow Ghee — Bilona Churned &amp; Made From Curd at{" "}
              {store.farmLocation}.
            </p>
            <span className="footer-location">{store.location}</span>
          </div>
          <div className="site-footer__column">
            <span className="footer-heading">Explore</span>
            {navigation.slice(1).map((item) => (
              <Link key={item.to} to={item.to} search={previewSearch}>
                {item.label}
              </Link>
            ))}
          </div>
          <div className="site-footer__column site-footer__contact">
            <span className="footer-heading">Contact Information</span>
            <span>{store.phoneDisplay}</span>
            <a href={`mailto:${store.email}`}>
              <Mail size={14} aria-hidden="true" /> {store.email}
            </a>
            <a href={waHref} target="_blank" rel="noopener noreferrer">
              WhatsApp us <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <span>{store.delivery}</span>
            {store.fssaiLicenseNumber && (
              <small>FSSAI Licence No: {store.fssaiLicenseNumber}</small>
            )}
            {(store.socials.instagram || store.socials.facebook) && (
              <div className="footer-socials" aria-label="Social media">
                {store.socials.instagram && (
                  <a
                    href={store.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                  >
                    <Instagram size={17} aria-hidden="true" />
                  </a>
                )}
                {store.socials.facebook && (
                  <a
                    href={store.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                  >
                    <Facebook size={17} aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
        <div className="site-footer__bottom">
          <span>
            © {new Date().getFullYear()} {store.name} ({store.operator}). All rights reserved.
          </span>
          <div className="site-footer__legal">
            <Link to="/privacy" search={previewSearch}>
              Privacy policy
            </Link>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}
            >
              Cookie settings
            </button>
          </div>
          <span className="footer-signoff">
            Make in India · 100% Pure &amp; Natural <span aria-hidden="true">✳</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
