import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  ExternalLink,
  FileText,
  Home,
  Info,
  Loader2,
  Lock,
  LogOut,
  Package,
  Plus,
  RotateCcw,
  Save,
  Send,
  Settings,
  Store,
  Trash2,
  X,
} from "lucide-react";

import { MediaUploadField } from "@/components/admin-media-field";
import type { CmsEnvelope, Product, SiteContent } from "@/lib/cms-types";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Panel | Dhenuraj Organic" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

type AdminTab = "products" | "home" | "about" | "nutrition" | "store" | "settings";

function AdminPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [username, setUsername] = useState("admin");

  const [loginUser, setLoginUser] = useState("admin");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [envelope, setEnvelope] = useState<CmsEnvelope | null>(null);
  const [draft, setDraft] = useState<SiteContent | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>("products");
  const [busyAction, setBusyAction] = useState<"save" | "publish" | "discard" | null>(null);
  const [statusMessage, setStatusMessage] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  // Preview modal state
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewPath, setPreviewPath] = useState("/");
  const [previewKey, setPreviewKey] = useState(0);

  // Admin credentials change state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [credMessage, setCredMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    void checkAuth();
  }, []);

  async function checkAuth() {
    try {
      const res = await fetch("/api/auth");
      const data = (await res.json()) as { authenticated?: boolean; username?: string };
      if (data.authenticated) {
        setAuthenticated(true);
        setUsername(data.username || "admin");
        setNewUsername(data.username || "admin");
        await loadAdminContent();
      }
    } finally {
      setAuthChecked(true);
    }
  }

  async function loadAdminContent() {
    const res = await fetch("/api/cms?mode=admin");
    if (res.ok) {
      const data = (await res.json()) as CmsEnvelope;
      setEnvelope(data);
      setDraft(data.draft);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError("");
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ action: "login", username: loginUser, password: loginPass }),
      });
      const data = (await res.json()) as { authenticated?: boolean; username?: string; error?: string };
      if (!res.ok || !data.authenticated) {
        setLoginError(data.error || "Invalid username or password.");
        return;
      }
      setAuthenticated(true);
      setUsername(data.username || loginUser);
      setNewUsername(data.username || loginUser);
      setLoginPass("");
      await loadAdminContent();
    } catch {
      setLoginError("Could not connect to server.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action: "logout" }),
    });
    setAuthenticated(false);
    setEnvelope(null);
    setDraft(null);
  }

  async function saveDraft(): Promise<boolean> {
    if (!draft) return false;
    setBusyAction("save");
    setStatusMessage(null);
    try {
      const res = await fetch("/api/cms", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ action: "save-draft", draft }),
      });
      const data = (await res.json()) as CmsEnvelope & { error?: string };
      if (!res.ok) throw new Error(data.error || "Failed to save draft.");
      setEnvelope(data);
      setDraft(data.draft);
      setStatusMessage({ type: "ok", text: "Draft saved. Click Preview to review or Publish to go live." });
      return true;
    } catch (err) {
      setStatusMessage({
        type: "err",
        text: err instanceof Error ? err.message : "Failed to save draft.",
      });
      return false;
    } finally {
      setBusyAction(null);
    }
  }

  async function handleOpenPreview() {
    const saved = await saveDraft();
    if (saved) {
      setPreviewKey((k) => k + 1);
      setPreviewOpen(true);
    }
  }

  async function handlePublish() {
    if (!draft) return;
    setBusyAction("publish");
    setStatusMessage(null);
    try {
      // Save latest edits to draft first, then publish
      const saveRes = await fetch("/api/cms", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ action: "save-draft", draft }),
      });
      if (!saveRes.ok) throw new Error("Failed to save draft before publishing.");

      const pubRes = await fetch("/api/cms", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ action: "publish" }),
      });
      const data = (await pubRes.json()) as CmsEnvelope & { error?: string };
      if (!pubRes.ok) throw new Error(data.error || "Failed to publish.");
      setEnvelope(data);
      setDraft(data.draft);
      setPreviewOpen(false);
      setStatusMessage({ type: "ok", text: "Published! Your live website is now updated." });
    } catch (err) {
      setStatusMessage({
        type: "err",
        text: err instanceof Error ? err.message : "Publish failed.",
      });
    } finally {
      setBusyAction(null);
    }
  }

  async function handleDiscard() {
    if (!confirm("Discard all unpublished draft changes and restore the live website version?")) {
      return;
    }
    setBusyAction("discard");
    setStatusMessage(null);
    try {
      const res = await fetch("/api/cms", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ action: "discard" }),
      });
      const data = (await res.json()) as CmsEnvelope & { error?: string };
      if (!res.ok) throw new Error(data.error || "Failed to discard.");
      setEnvelope(data);
      setDraft(data.draft);
      setStatusMessage({ type: "ok", text: "Draft reset to match the live published website." });
    } catch (err) {
      setStatusMessage({
        type: "err",
        text: err instanceof Error ? err.message : "Discard failed.",
      });
    } finally {
      setBusyAction(null);
    }
  }

  async function handleUpdateCredentials(e: React.FormEvent) {
    e.preventDefault();
    setCredMessage(null);
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        action: "update-credentials",
        username: newUsername,
        password: newPassword,
        currentPassword,
      }),
    });
    const data = (await res.json()) as { ok?: boolean; username?: string; error?: string };
    if (!res.ok || !data.ok) {
      setCredMessage({ type: "err", text: data.error || "Could not update login." });
      return;
    }
    setUsername(data.username || newUsername);
    setCurrentPassword("");
    setNewPassword("");
    setCredMessage({ type: "ok", text: "Admin login credentials updated!" });
  }

  if (!authChecked) {
    return (
      <div className="admin-center-screen">
        <Loader2 className="admin-spin" size={28} />
        <p>Loading Admin Panel...</p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="admin-center-screen">
        <form className="admin-login-card" onSubmit={handleLogin}>
          <div className="admin-login-icon">
            <Lock size={24} />
          </div>
          <h1>Dhenuraj Admin Panel</h1>
          <p>Sign in to manage products, text, photos, preview changes, and publish.</p>
          <div className="admin-field">
            <label className="admin-label">Username</label>
            <input
              type="text"
              className="admin-input"
              value={loginUser}
              onChange={(e) => setLoginUser(e.target.value)}
              required
            />
          </div>
          <div className="admin-field">
            <label className="admin-label">Password</label>
            <PasswordInput
              value={loginPass}
              onChange={setLoginPass}
              placeholder="Default: dhenuraj123"
              required
            />
          </div>
          {loginError && <p className="admin-error-text">{loginError}</p>}
          <button
            type="submit"
            className="admin-btn admin-btn--primary admin-btn--full"
            disabled={loggingIn}
          >
            {loggingIn ? "Signing in..." : "Sign In"}
          </button>
          <a href="/" className="admin-back-link">
            ← Back to public website
          </a>
        </form>
      </div>
    );
  }

  if (!draft || !envelope) {
    return (
      <div className="admin-center-screen">
        <Loader2 className="admin-spin" size={28} />
        <p>Loading website content...</p>
      </div>
    );
  }

  const hasLocalEdits = JSON.stringify(draft) !== JSON.stringify(envelope.published);

  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <div className="admin-topbar__left">
          <div>
            <strong>{draft.store.name}</strong>
            <span>Admin Panel · Signed in as {username}</span>
          </div>
          <span className={`admin-status-badge ${hasLocalEdits ? "is-draft" : "is-live"}`}>
            {hasLocalEdits ? "Unpublished Draft Changes" : "Live & Up to Date"}
          </span>
        </div>

        <div className="admin-topbar__actions">
          <button
            type="button"
            className="admin-btn admin-btn--secondary"
            onClick={saveDraft}
            disabled={busyAction !== null}
          >
            <Save size={16} /> {busyAction === "save" ? "Saving..." : "Save Draft"}
          </button>
          <button
            type="button"
            className="admin-btn admin-btn--secondary"
            onClick={handleOpenPreview}
            disabled={busyAction !== null}
          >
            <Eye size={16} /> Preview
          </button>
          <button
            type="button"
            className="admin-btn admin-btn--primary"
            onClick={handlePublish}
            disabled={busyAction !== null}
          >
            <Send size={16} /> {busyAction === "publish" ? "Publishing..." : "Publish"}
          </button>
          {hasLocalEdits && (
            <button
              type="button"
              className="admin-btn admin-btn--ghost"
              onClick={handleDiscard}
              disabled={busyAction !== null}
              title="Discard draft changes"
            >
              <RotateCcw size={16} /> Discard
            </button>
          )}
          <a href="/" target="_blank" rel="noopener noreferrer" className="admin-btn admin-btn--ghost">
            <ExternalLink size={16} /> Live Site
          </a>
          <button type="button" className="admin-btn admin-btn--ghost" onClick={handleLogout}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </header>

      {statusMessage && (
        <div className={`admin-toast ${statusMessage.type === "ok" ? "is-ok" : "is-err"}`}>
          <CheckCircle2 size={16} />
          <span>{statusMessage.text}</span>
          <button type="button" onClick={() => setStatusMessage(null)} aria-label="Dismiss">
            <X size={15} />
          </button>
        </div>
      )}

      <div className="admin-body">
        <aside className="admin-sidebar">
          <button
            type="button"
            className={`admin-nav-btn ${activeTab === "products" ? "is-active" : ""}`}
            onClick={() => setActiveTab("products")}
          >
            <Package size={18} /> Products ({draft.products.length})
          </button>
          <button
            type="button"
            className={`admin-nav-btn ${activeTab === "home" ? "is-active" : ""}`}
            onClick={() => setActiveTab("home")}
          >
            <Home size={18} /> Home Page
          </button>
          <button
            type="button"
            className={`admin-nav-btn ${activeTab === "about" ? "is-active" : ""}`}
            onClick={() => setActiveTab("about")}
          >
            <Info size={18} /> About, Farm &amp; Bilona
          </button>
          <button
            type="button"
            className={`admin-nav-btn ${activeTab === "nutrition" ? "is-active" : ""}`}
            onClick={() => setActiveTab("nutrition")}
          >
            <FileText size={18} /> Label &amp; Nutrition
          </button>
          <button
            type="button"
            className={`admin-nav-btn ${activeTab === "store" ? "is-active" : ""}`}
            onClick={() => setActiveTab("store")}
          >
            <Store size={18} /> Store &amp; Contact
          </button>
          <button
            type="button"
            className={`admin-nav-btn ${activeTab === "settings" ? "is-active" : ""}`}
            onClick={() => setActiveTab("settings")}
          >
            <Settings size={18} /> Admin Login Settings
          </button>
        </aside>

        <main className="admin-main">
          {activeTab === "products" && (
            <ProductsEditor
              products={draft.products}
              onChange={(products) => setDraft({ ...draft, products })}
            />
          )}

          {activeTab === "home" && (
            <HomeEditor draft={draft} onChange={setDraft} />
          )}

          {activeTab === "about" && (
            <AboutFarmBilonaEditor draft={draft} onChange={setDraft} />
          )}

          {activeTab === "nutrition" && (
            <NutritionEditor draft={draft} onChange={setDraft} />
          )}

          {activeTab === "store" && (
            <StoreContactEditor draft={draft} onChange={setDraft} />
          )}

          {activeTab === "settings" && (
            <section className="admin-section">
              <h2>Admin Login Settings</h2>
              <p className="admin-help">
                Change the username or password used to sign in to this Admin Panel.
              </p>
              <form className="admin-card admin-form-stack" onSubmit={handleUpdateCredentials}>
                <div className="admin-field">
                  <label className="admin-label">New Username</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={newUsername}
                    onChange={(e) => setNewUsername(e.target.value)}
                    required
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Current Password (Required)</label>
                  <PasswordInput
                    value={currentPassword}
                    onChange={setCurrentPassword}
                    required
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">New Password (leave blank to keep current)</label>
                  <PasswordInput
                    value={newPassword}
                    onChange={setNewPassword}
                  />
                </div>
                {credMessage && (
                  <p className={credMessage.type === "ok" ? "admin-ok-text" : "admin-error-text"}>
                    {credMessage.text}
                  </p>
                )}
                <div>
                  <button type="submit" className="admin-btn admin-btn--primary">
                    Update Login Credentials
                  </button>
                </div>
              </form>
            </section>
          )}
        </main>
      </div>

      {previewOpen && (
        <div className="admin-preview-modal" role="dialog" aria-modal="true" aria-label="Website Preview">
          <div className="admin-preview-bar">
            <div className="admin-preview-pages">
              <strong>Preview Mode:</strong>
              {[
                { path: "/", label: "Home" },
                { path: "/products", label: "Products" },
                { path: "/about", label: "About Us" },
                { path: "/contact", label: "Contact" },
              ].map((page) => (
                <button
                  key={page.path}
                  type="button"
                  className={`admin-btn ${previewPath === page.path ? "admin-btn--primary" : "admin-btn--secondary"}`}
                  onClick={() => setPreviewPath(page.path)}
                >
                  {page.label}
                </button>
              ))}
            </div>
            <div className="admin-preview-actions">
              <button
                type="button"
                className="admin-btn admin-btn--primary"
                onClick={handlePublish}
                disabled={busyAction !== null}
              >
                <Send size={16} /> {busyAction === "publish" ? "Publishing..." : "Publish Now"}
              </button>
              <button
                type="button"
                className="admin-btn admin-btn--secondary"
                onClick={() => setPreviewOpen(false)}
              >
                <X size={16} /> Close Preview
              </button>
            </div>
          </div>
          <iframe
            key={`${previewPath}-${previewKey}`}
            src={`${previewPath}?preview=1`}
            title="Website Draft Preview"
            className="admin-preview-iframe"
          />
        </div>
      )}
    </div>
  );
}

function ProductsEditor({
  products,
  onChange,
}: {
  products: Product[];
  onChange: (products: Product[]) => void;
}) {
  function addProduct() {
    const newProduct: Product = {
      id: `product-${Date.now()}`,
      name: "New A2 Gir Cow Ghee Pack",
      category: "Bilona Churned | Made From Curd",
      description: "Pure A2 Gir Cow Ghee from Rajasthan.",
      image: products[0]?.image || "",
      sizes: ["500 ml", "1 L"],
      priceBySize: { "500 ml": "", "1 L": "" },
    };
    onChange([...products, newProduct]);
  }

  function updateProduct(idx: number, patch: Partial<Product>) {
    const next = products.map((p, i) => (i === idx ? { ...p, ...patch } : p));
    onChange(next);
  }

  function removeProduct(idx: number) {
    if (!confirm("Delete this product?")) return;
    onChange(products.filter((_, i) => i !== idx));
  }

  return (
    <section className="admin-section">
      <div className="admin-section-header">
        <div>
          <h2>Manage Products</h2>
          <p className="admin-help">Add, edit, or remove products, upload photos, and set jar sizes &amp; prices.</p>
        </div>
        <button type="button" className="admin-btn admin-btn--primary" onClick={addProduct}>
          <Plus size={16} /> Add Product
        </button>
      </div>

      <div className="admin-cards-stack">
        {products.map((product, idx) => (
          <div className="admin-card" key={product.id}>
            <div className="admin-card-header">
              <strong>
                Product #{idx + 1}: {product.name}
              </strong>
              <button
                type="button"
                className="admin-btn admin-btn--danger"
                onClick={() => removeProduct(idx)}
              >
                <Trash2 size={15} /> Delete
              </button>
            </div>

            <div className="admin-grid-2">
              <div className="admin-field">
                <label className="admin-label">Product Name</label>
                <input
                  type="text"
                  className="admin-input"
                  value={product.name}
                  onChange={(e) => updateProduct(idx, { name: e.target.value })}
                />
              </div>
              <div className="admin-field">
                <label className="admin-label">Category / Subtitle</label>
                <input
                  type="text"
                  className="admin-input"
                  value={product.category}
                  onChange={(e) => updateProduct(idx, { category: e.target.value })}
                />
              </div>
            </div>

            <div className="admin-field">
              <label className="admin-label">Description</label>
              <textarea
                className="admin-textarea"
                rows={3}
                value={product.description}
                onChange={(e) => updateProduct(idx, { description: e.target.value })}
              />
            </div>

            <MediaUploadField
              label="Product Photo"
              value={product.image}
              onChange={(image) => updateProduct(idx, { image })}
            />

            <div className="admin-field">
              <div className="admin-inline-header">
                <label className="admin-label">Sizes &amp; Prices (leave price blank to show "Price shared on WhatsApp")</label>
                <button
                  type="button"
                  className="admin-btn admin-btn--secondary admin-btn--sm"
                  onClick={() => {
                    const newSize = "250 ml";
                    const sizes = [...product.sizes, newSize];
                    updateProduct(idx, {
                      sizes,
                      priceBySize: { ...product.priceBySize, [newSize]: "" },
                    });
                  }}
                >
                  <Plus size={14} /> Add Size
                </button>
              </div>
              <div className="admin-sizes-list">
                {product.sizes.map((size, sIdx) => (
                  <div className="admin-size-row" key={`${size}-${sIdx}`}>
                    <input
                      type="text"
                      className="admin-input"
                      placeholder="Size (e.g. 500 ml)"
                      value={size}
                      onChange={(e) => {
                        const oldSize = size;
                        const nextSize = e.target.value;
                        const nextSizes = product.sizes.map((s, i) => (i === sIdx ? nextSize : s));
                        const nextPrices = { ...product.priceBySize };
                        const prevPrice = nextPrices[oldSize] ?? "";
                        delete nextPrices[oldSize];
                        nextPrices[nextSize] = prevPrice;
                        updateProduct(idx, { sizes: nextSizes, priceBySize: nextPrices });
                      }}
                    />
                    <input
                      type="text"
                      className="admin-input"
                      placeholder="Price (e.g. ₹1,200)"
                      value={product.priceBySize[size] ?? ""}
                      onChange={(e) =>
                        updateProduct(idx, {
                          priceBySize: { ...product.priceBySize, [size]: e.target.value },
                        })
                      }
                    />
                    <button
                      type="button"
                      className="admin-btn admin-btn--ghost"
                      onClick={() => {
                        const nextSizes = product.sizes.filter((_, i) => i !== sIdx);
                        const nextPrices = { ...product.priceBySize };
                        delete nextPrices[size];
                        updateProduct(idx, { sizes: nextSizes, priceBySize: nextPrices });
                      }}
                      title="Remove size"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function HomeEditor({
  draft,
  onChange,
}: {
  draft: SiteContent;
  onChange: (next: SiteContent) => void;
}) {
  const { hero, homeSections } = draft;

  return (
    <section className="admin-section">
      <h2>Home Page Content &amp; Photos</h2>
      <p className="admin-help">Edit every headline, description, and image shown on the Home page.</p>

      <div className="admin-cards-stack">
        <div className="admin-card">
          <h3>Hero Section (Top Banner)</h3>
          <div className="admin-grid-2">
            <Field
              label="Main Title Line 1"
              value={hero.titleLine1}
              onChange={(v) => onChange({ ...draft, hero: { ...hero, titleLine1: v } })}
            />
            <Field
              label="Main Title Accent (Italic)"
              value={hero.titleAccent}
              onChange={(v) => onChange({ ...draft, hero: { ...hero, titleAccent: v } })}
            />
            <Field
              label="Subtitle Line 1"
              value={hero.descriptionLine1}
              onChange={(v) => onChange({ ...draft, hero: { ...hero, descriptionLine1: v } })}
            />
            <Field
              label="Subtitle Line 2"
              value={hero.descriptionLine2}
              onChange={(v) => onChange({ ...draft, hero: { ...hero, descriptionLine2: v } })}
            />
            <Field
              label="Main Button Text"
              value={hero.ctaLabel}
              onChange={(v) => onChange({ ...draft, hero: { ...hero, ctaLabel: v } })}
            />
            <Field
              label="Secondary Link Text"
              value={hero.secondaryLinkLabel}
              onChange={(v) => onChange({ ...draft, hero: { ...hero, secondaryLinkLabel: v } })}
            />
          </div>
          <Field
            label="Bottom Band Highlights (comma-separated)"
            value={hero.bandItems.join(", ")}
            onChange={(v) =>
              onChange({
                ...draft,
                hero: {
                  ...hero,
                  bandItems: v.split(",").map((s) => s.trim()).filter(Boolean),
                },
              })
            }
          />
          <MediaUploadField
            label="Hero Photo 1 (Main Jar)"
            value={hero.images.main}
            onChange={(v) =>
              onChange({ ...draft, hero: { ...hero, images: { ...hero.images, main: v } } })
            }
          />
          <MediaUploadField
            label="Hero Photo 2 (Secondary Jar)"
            value={hero.images.secondary}
            onChange={(v) =>
              onChange({ ...draft, hero: { ...hero, images: { ...hero.images, secondary: v } } })
            }
          />
          <MediaUploadField
            label="Hero Photo 3 (Certificate / Third Photo)"
            value={hero.images.tertiary}
            onChange={(v) =>
              onChange({ ...draft, hero: { ...hero, images: { ...hero.images, tertiary: v } } })
            }
          />
        </div>

        <div className="admin-card">
          <h3>Section Headings &amp; Photos</h3>
          <div className="admin-grid-2">
            <Field
              label="Bilona Eyebrow"
              value={homeSections.bilonaEyebrow}
              onChange={(v) =>
                onChange({ ...draft, homeSections: { ...homeSections, bilonaEyebrow: v } })
              }
            />
            <Field
              label="Bilona Title"
              value={homeSections.bilonaTitle}
              onChange={(v) =>
                onChange({ ...draft, homeSections: { ...homeSections, bilonaTitle: v } })
              }
            />
            <Field
              label="Bilona Title Accent"
              value={homeSections.bilonaTitleAccent}
              onChange={(v) =>
                onChange({ ...draft, homeSections: { ...homeSections, bilonaTitleAccent: v } })
              }
            />
            <Field
              label="Bilona Result Pill"
              value={homeSections.bilonaResult}
              onChange={(v) =>
                onChange({ ...draft, homeSections: { ...homeSections, bilonaResult: v } })
              }
            />
            <Field
              label="Farm Section Title"
              value={homeSections.farmTitle}
              onChange={(v) =>
                onChange({ ...draft, homeSections: { ...homeSections, farmTitle: v } })
              }
            />
            <Field
              label="Benefits Title"
              value={homeSections.benefitsTitle}
              onChange={(v) =>
                onChange({ ...draft, homeSections: { ...homeSections, benefitsTitle: v } })
              }
            />
            <Field
              label="Closing CTA Title"
              value={homeSections.closingTitle}
              onChange={(v) =>
                onChange({ ...draft, homeSections: { ...homeSections, closingTitle: v } })
              }
            />
            <Field
              label="Closing CTA Accent"
              value={homeSections.closingTitleAccent}
              onChange={(v) =>
                onChange({ ...draft, homeSections: { ...homeSections, closingTitleAccent: v } })
              }
            />
          </div>
          <div className="admin-field">
            <label className="admin-label">Farm Section Description</label>
            <textarea
              className="admin-textarea"
              rows={3}
              value={homeSections.farmDescription}
              onChange={(e) =>
                onChange({
                  ...draft,
                  homeSections: { ...homeSections, farmDescription: e.target.value },
                })
              }
            />
          </div>
          <MediaUploadField
            label="Farm Section Photo"
            value={homeSections.farmImage}
            onChange={(v) =>
              onChange({ ...draft, homeSections: { ...homeSections, farmImage: v } })
            }
          />
          <MediaUploadField
            label="Certification Section Photo"
            value={homeSections.certImage}
            onChange={(v) =>
              onChange({ ...draft, homeSections: { ...homeSections, certImage: v } })
            }
          />
        </div>
      </div>
    </section>
  );
}

function AboutFarmBilonaEditor({
  draft,
  onChange,
}: {
  draft: SiteContent;
  onChange: (next: SiteContent) => void;
}) {
  return (
    <section className="admin-section">
      <h2>About Us, Farm, Bilona Process &amp; Benefits</h2>
      <p className="admin-help">Manage your story, farm features, 5 Bilona steps, videos, benefits, and certifications.</p>

      <div className="admin-cards-stack">
        <div className="admin-card">
          <h3>About Page Intro &amp; Photos</h3>
          <div className="admin-grid-2">
            <Field
              label="Intro Eyebrow"
              value={draft.aboutPage.introEyebrow}
              onChange={(v) =>
                onChange({ ...draft, aboutPage: { ...draft.aboutPage, introEyebrow: v } })
              }
            />
            <Field
              label="Intro Title Accent"
              value={draft.aboutPage.introTitleAccent}
              onChange={(v) =>
                onChange({ ...draft, aboutPage: { ...draft.aboutPage, introTitleAccent: v } })
              }
            />
          </div>
          <div className="admin-field">
            <label className="admin-label">Intro Description</label>
            <textarea
              className="admin-textarea"
              rows={2}
              value={draft.aboutPage.introDescription}
              onChange={(e) =>
                onChange({
                  ...draft,
                  aboutPage: { ...draft.aboutPage, introDescription: e.target.value },
                })
              }
            />
          </div>
          <MediaUploadField
            label="About Story Main Photo"
            value={draft.aboutPage.storyImageMain}
            onChange={(v) =>
              onChange({ ...draft, aboutPage: { ...draft.aboutPage, storyImageMain: v } })
            }
          />
          <MediaUploadField
            label="About Story Inset Photo"
            value={draft.aboutPage.storyImageInset}
            onChange={(v) =>
              onChange({ ...draft, aboutPage: { ...draft.aboutPage, storyImageInset: v } })
            }
          />
        </div>

        <TitleDescListEditor
          title="About Pillars (Who We Are, Farm-to-Family, etc.)"
          items={draft.aboutPillars}
          onChange={(aboutPillars) => onChange({ ...draft, aboutPillars })}
        />

        <TitleDescListEditor
          title="Gir Cow Farm Features"
          items={draft.farmFeatures}
          onChange={(farmFeatures) => onChange({ ...draft, farmFeatures })}
        />

        <div className="admin-card">
          <div className="admin-inline-header">
            <h3>Bilona Method Steps</h3>
            <button
              type="button"
              className="admin-btn admin-btn--secondary admin-btn--sm"
              onClick={() =>
                onChange({
                  ...draft,
                  bilonaSteps: [
                    ...draft.bilonaSteps,
                    {
                      step: String(draft.bilonaSteps.length + 1).padStart(2, "0"),
                      title: "NEW STEP",
                      description: "Step description",
                    },
                  ],
                })
              }
            >
              <Plus size={14} /> Add Step
            </button>
          </div>
          {draft.bilonaSteps.map((item, idx) => (
            <div className="admin-subcard" key={idx}>
              <div className="admin-grid-3">
                <Field
                  label="Step #"
                  value={item.step}
                  onChange={(v) =>
                    onChange({
                      ...draft,
                      bilonaSteps: draft.bilonaSteps.map((s, i) =>
                        i === idx ? { ...s, step: v } : s
                      ),
                    })
                  }
                />
                <Field
                  label="Title"
                  value={item.title}
                  onChange={(v) =>
                    onChange({
                      ...draft,
                      bilonaSteps: draft.bilonaSteps.map((s, i) =>
                        i === idx ? { ...s, title: v } : s
                      ),
                    })
                  }
                />
                <Field
                  label="Description"
                  value={item.description}
                  onChange={(v) =>
                    onChange({
                      ...draft,
                      bilonaSteps: draft.bilonaSteps.map((s, i) =>
                        i === idx ? { ...s, description: v } : s
                      ),
                    })
                  }
                />
              </div>
            </div>
          ))}
        </div>

        <div className="admin-card">
          <div className="admin-inline-header">
            <h3>Bilona Process Videos</h3>
            <button
              type="button"
              className="admin-btn admin-btn--secondary admin-btn--sm"
              onClick={() =>
                onChange({
                  ...draft,
                  bilonaVideos: [
                    ...draft.bilonaVideos,
                    { src: "", step: "Step", title: "New Video", caption: "Video description" },
                  ],
                })
              }
            >
              <Plus size={14} /> Add Video
            </button>
          </div>
          {draft.bilonaVideos.map((vid, idx) => (
            <div className="admin-subcard" key={idx}>
              <div className="admin-grid-2">
                <Field
                  label="Step Badge"
                  value={vid.step}
                  onChange={(v) =>
                    onChange({
                      ...draft,
                      bilonaVideos: draft.bilonaVideos.map((x, i) =>
                        i === idx ? { ...x, step: v } : x
                      ),
                    })
                  }
                />
                <Field
                  label="Video Title"
                  value={vid.title}
                  onChange={(v) =>
                    onChange({
                      ...draft,
                      bilonaVideos: draft.bilonaVideos.map((x, i) =>
                        i === idx ? { ...x, title: v } : x
                      ),
                    })
                  }
                />
              </div>
              <Field
                label="Caption"
                value={vid.caption}
                onChange={(v) =>
                  onChange({
                    ...draft,
                    bilonaVideos: draft.bilonaVideos.map((x, i) =>
                      i === idx ? { ...x, caption: v } : x
                    ),
                  })
                }
              />
              <MediaUploadField
                label="Video File (MP4/WebM)"
                value={vid.src}
                accept="video/*"
                kind="video"
                onChange={(v) =>
                  onChange({
                    ...draft,
                    bilonaVideos: draft.bilonaVideos.map((x, i) =>
                      i === idx ? { ...x, src: v } : x
                    ),
                  })
                }
              />
              <button
                type="button"
                className="admin-btn admin-btn--danger admin-btn--sm"
                onClick={() =>
                  onChange({
                    ...draft,
                    bilonaVideos: draft.bilonaVideos.filter((_, i) => i !== idx),
                  })
                }
              >
                <Trash2 size={14} /> Remove Video
              </button>
            </div>
          ))}
        </div>

        <TitleDescListEditor
          title="Why Choose Our A2 Gir Cow Ghee (Benefits)"
          items={draft.gheeBenefits}
          onChange={(gheeBenefits) => onChange({ ...draft, gheeBenefits })}
        />

        <TitleDescListEditor
          title="Purity & Certifications"
          items={draft.certifications}
          onChange={(certifications) => onChange({ ...draft, certifications })}
        />
      </div>
    </section>
  );
}

function NutritionEditor({
  draft,
  onChange,
}: {
  draft: SiteContent;
  onChange: (next: SiteContent) => void;
}) {
  return (
    <section className="admin-section">
      <h2>Packaging, Product Label &amp; Nutrition Table</h2>
      <p className="admin-help">Update label banner image, packaging details, and nutritional values.</p>

      <div className="admin-cards-stack">
        <div className="admin-card">
          <MediaUploadField
            label="Product Label Banner Image"
            value={draft.homeSections.labelBannerImage}
            onChange={(v) =>
              onChange({
                ...draft,
                homeSections: { ...draft.homeSections, labelBannerImage: v },
              })
            }
          />
        </div>

        <div className="admin-card">
          <div className="admin-inline-header">
            <h3>Packaging &amp; Storage Details</h3>
            <button
              type="button"
              className="admin-btn admin-btn--secondary admin-btn--sm"
              onClick={() =>
                onChange({
                  ...draft,
                  packagingDetails: [...draft.packagingDetails, { label: "New Field", value: "" }],
                })
              }
            >
              <Plus size={14} /> Add Detail
            </button>
          </div>
          {draft.packagingDetails.map((row, idx) => (
            <div className="admin-size-row" key={idx}>
              <input
                type="text"
                className="admin-input"
                value={row.label}
                onChange={(e) =>
                  onChange({
                    ...draft,
                    packagingDetails: draft.packagingDetails.map((r, i) =>
                      i === idx ? { ...r, label: e.target.value } : r
                    ),
                  })
                }
              />
              <input
                type="text"
                className="admin-input"
                value={row.value}
                onChange={(e) =>
                  onChange({
                    ...draft,
                    packagingDetails: draft.packagingDetails.map((r, i) =>
                      i === idx ? { ...r, value: e.target.value } : r
                    ),
                  })
                }
              />
              <button
                type="button"
                className="admin-btn admin-btn--ghost"
                onClick={() =>
                  onChange({
                    ...draft,
                    packagingDetails: draft.packagingDetails.filter((_, i) => i !== idx),
                  })
                }
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}
        </div>

        <div className="admin-card">
          <div className="admin-inline-header">
            <h3>Nutritional Information (per 100g)</h3>
            <button
              type="button"
              className="admin-btn admin-btn--secondary admin-btn--sm"
              onClick={() =>
                onChange({
                  ...draft,
                  nutritionalInfo: [...draft.nutritionalInfo, { nutrient: "Nutrient", value: "0" }],
                })
              }
            >
              <Plus size={14} /> Add Row
            </button>
          </div>
          {draft.nutritionalInfo.map((row, idx) => (
            <div className="admin-size-row" key={idx}>
              <input
                type="text"
                className="admin-input"
                value={row.nutrient}
                onChange={(e) =>
                  onChange({
                    ...draft,
                    nutritionalInfo: draft.nutritionalInfo.map((r, i) =>
                      i === idx ? { ...r, nutrient: e.target.value } : r
                    ),
                  })
                }
              />
              <input
                type="text"
                className="admin-input"
                value={row.value}
                onChange={(e) =>
                  onChange({
                    ...draft,
                    nutritionalInfo: draft.nutritionalInfo.map((r, i) =>
                      i === idx ? { ...r, value: e.target.value } : r
                    ),
                  })
                }
              />
              <button
                type="button"
                className="admin-btn admin-btn--ghost"
                onClick={() =>
                  onChange({
                    ...draft,
                    nutritionalInfo: draft.nutritionalInfo.filter((_, i) => i !== idx),
                  })
                }
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StoreContactEditor({
  draft,
  onChange,
}: {
  draft: SiteContent;
  onChange: (next: SiteContent) => void;
}) {
  const { store, contactPage } = draft;
  const updateStore = (patch: Partial<typeof store>) =>
    onChange({ ...draft, store: { ...store, ...patch } });

  return (
    <section className="admin-section">
      <h2>Store Details, WhatsApp &amp; Contact Page</h2>
      <p className="admin-help">Manage your business name, WhatsApp number, email, addresses, and FSSAI number.</p>

      <div className="admin-cards-stack">
        <div className="admin-card">
          <h3>Business &amp; Contact Details</h3>
          <div className="admin-grid-2">
            <Field label="Brand Name" value={store.name} onChange={(v) => updateStore({ name: v })} />
            <Field
              label="Short Brand Seal"
              value={store.brandShort}
              onChange={(v) => updateStore({ brandShort: v })}
            />
            <Field
              label="Operator / Company"
              value={store.operator}
              onChange={(v) => updateStore({ operator: v })}
            />
            <Field
              label="Tagline"
              value={store.tagline}
              onChange={(v) => updateStore({ tagline: v })}
            />
            <Field
              label="Product Headline"
              value={store.productHeadline}
              onChange={(v) => updateStore({ productHeadline: v })}
            />
            <Field
              label="Product Subtitle"
              value={store.productSubtitle}
              onChange={(v) => updateStore({ productSubtitle: v })}
            />
            <Field
              label="WhatsApp Number (with country code, e.g. 919609632119)"
              value={store.whatsappNumber}
              onChange={(v) => updateStore({ whatsappNumber: v })}
            />
            <Field
              label="Phone Display"
              value={store.phoneDisplay}
              onChange={(v) => updateStore({ phoneDisplay: v })}
            />
            <Field label="Email" value={store.email} onChange={(v) => updateStore({ email: v })} />
            <Field
              label="FSSAI Licence Number"
              value={store.fssaiLicenseNumber}
              onChange={(v) => updateStore({ fssaiLicenseNumber: v })}
            />
            <Field
              label="Office & Dispatch Address"
              value={store.location}
              onChange={(v) => updateStore({ location: v })}
            />
            <Field
              label="Farm Location"
              value={store.farmLocation}
              onChange={(v) => updateStore({ farmLocation: v })}
            />
            <Field
              label="Delivery Text"
              value={store.delivery}
              onChange={(v) => updateStore({ delivery: v })}
            />
            <Field
              label="Top Announcement Badge"
              value={store.badge}
              onChange={(v) => updateStore({ badge: v })}
            />
            <Field
              label="Instagram URL (optional)"
              value={store.socials.instagram}
              onChange={(v) =>
                updateStore({ socials: { ...store.socials, instagram: v } })
              }
            />
            <Field
              label="Facebook URL (optional)"
              value={store.socials.facebook}
              onChange={(v) =>
                updateStore({ socials: { ...store.socials, facebook: v } })
              }
            />
          </div>
        </div>

        <div className="admin-card">
          <h3>Contact Page Copy</h3>
          <div className="admin-grid-2">
            <Field
              label="Intro Title"
              value={contactPage.introTitle}
              onChange={(v) =>
                onChange({ ...draft, contactPage: { ...contactPage, introTitle: v } })
              }
            />
            <Field
              label="Intro Title Accent"
              value={contactPage.introTitleAccent}
              onChange={(v) =>
                onChange({ ...draft, contactPage: { ...contactPage, introTitleAccent: v } })
              }
            />
            <Field
              label="Payment Method"
              value={contactPage.paymentValue}
              onChange={(v) =>
                onChange({ ...draft, contactPage: { ...contactPage, paymentValue: v } })
              }
            />
            <Field
              label="Payment Note"
              value={contactPage.paymentNote}
              onChange={(v) =>
                onChange({ ...draft, contactPage: { ...contactPage, paymentNote: v } })
              }
            />
          </div>
          <div className="admin-field">
            <label className="admin-label">Contact Card Description</label>
            <textarea
              className="admin-textarea"
              rows={2}
              value={contactPage.cardDescription}
              onChange={(e) =>
                onChange({
                  ...draft,
                  contactPage: { ...contactPage, cardDescription: e.target.value },
                })
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function TitleDescListEditor({
  title,
  items,
  onChange,
}: {
  title: string;
  items: { title: string; description: string }[];
  onChange: (items: { title: string; description: string }[]) => void;
}) {
  return (
    <div className="admin-card">
      <div className="admin-inline-header">
        <h3>{title}</h3>
        <button
          type="button"
          className="admin-btn admin-btn--secondary admin-btn--sm"
          onClick={() => onChange([...items, { title: "New Item", description: "" }])}
        >
          <Plus size={14} /> Add Item
        </button>
      </div>
      {items.map((item, idx) => (
        <div className="admin-size-row" key={idx}>
          <input
            type="text"
            className="admin-input"
            placeholder="Title"
            value={item.title}
            onChange={(e) =>
              onChange(items.map((x, i) => (i === idx ? { ...x, title: e.target.value } : x)))
            }
          />
          <input
            type="text"
            className="admin-input"
            placeholder="Description"
            value={item.description}
            onChange={(e) =>
              onChange(
                items.map((x, i) => (i === idx ? { ...x, description: e.target.value } : x))
              )
            }
          />
          <button
            type="button"
            className="admin-btn admin-btn--ghost"
            onClick={() => onChange(items.filter((_, i) => i !== idx))}
          >
            <Trash2 size={15} />
          </button>
        </div>
      ))}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="admin-field">
      <label className="admin-label">{label}</label>
      <input
        type="text"
        className="admin-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function PasswordInput({
  value,
  onChange,
  placeholder,
  required,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="admin-password-wrap">
      <input
        type={visible ? "text" : "password"}
        className="admin-input admin-input--password"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
      />
      <button
        type="button"
        className="admin-password-toggle"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? "Hide password" : "Show password"}
        title={visible ? "Hide password" : "Show password"}
      >
        {visible ? <EyeOff size={17} /> : <Eye size={17} />}
      </button>
    </div>
  );
}
