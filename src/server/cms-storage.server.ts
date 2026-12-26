import crypto from "node:crypto";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import { DEFAULT_SITE_CONTENT } from "@/data/store";
import type { CmsEnvelope, SiteContent } from "@/lib/cms-types";

const DATA_DIR = process.env["VERCEL"]
  ? path.join(os.tmpdir(), "dhenuraj-cms-data")
  : path.resolve(process.cwd(), "cms-data");
const CONTENT_FILE = path.join(DATA_DIR, "site-content.json");
const ADMIN_CONFIG_FILE = path.join(DATA_DIR, "admin-config.json");
const UPLOADS_DIR = path.join(DATA_DIR, "uploads");

export const ADMIN_COOKIE_NAME = "dhenuraj_admin_session";

type StoredContentFile = {
  draft: SiteContent;
  published: SiteContent;
  updatedAt: string;
  publishedAt: string;
};

type AdminConfig = {
  username: string;
  passwordHash: string;
  sessionSecret: string;
};

async function ensureDirs(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.mkdir(UPLOADS_DIR, { recursive: true });
}

function mergeWithDefaults(partial?: Partial<SiteContent> | null): SiteContent {
  if (!partial) return structuredClone(DEFAULT_SITE_CONTENT);
  return {
    ...DEFAULT_SITE_CONTENT,
    ...partial,
    store: {
      ...DEFAULT_SITE_CONTENT.store,
      ...(partial.store ?? {}),
      socials: {
        ...DEFAULT_SITE_CONTENT.store.socials,
        ...(partial.store?.socials ?? {}),
      },
    },
    hero: {
      ...DEFAULT_SITE_CONTENT.hero,
      ...(partial.hero ?? {}),
      images: {
        ...DEFAULT_SITE_CONTENT.hero.images,
        ...(partial.hero?.images ?? {}),
      },
      bandItems: partial.hero?.bandItems ?? DEFAULT_SITE_CONTENT.hero.bandItems,
    },
    homeSections: {
      ...DEFAULT_SITE_CONTENT.homeSections,
      ...(partial.homeSections ?? {}),
      howSteps: partial.homeSections?.howSteps ?? DEFAULT_SITE_CONTENT.homeSections.howSteps,
    },
    aboutPage: {
      ...DEFAULT_SITE_CONTENT.aboutPage,
      ...(partial.aboutPage ?? {}),
    },
    productsPage: {
      ...DEFAULT_SITE_CONTENT.productsPage,
      ...(partial.productsPage ?? {}),
    },
    contactPage: {
      ...DEFAULT_SITE_CONTENT.contactPage,
      ...(partial.contactPage ?? {}),
    },
    heroHighlights: partial.heroHighlights ?? DEFAULT_SITE_CONTENT.heroHighlights,
    aboutPillars: partial.aboutPillars ?? DEFAULT_SITE_CONTENT.aboutPillars,
    farmFeatures: partial.farmFeatures ?? DEFAULT_SITE_CONTENT.farmFeatures,
    bilonaSteps: partial.bilonaSteps ?? DEFAULT_SITE_CONTENT.bilonaSteps,
    bilonaVideos: partial.bilonaVideos ?? DEFAULT_SITE_CONTENT.bilonaVideos,
    gheeBenefits: partial.gheeBenefits ?? DEFAULT_SITE_CONTENT.gheeBenefits,
    packagingDetails: partial.packagingDetails ?? DEFAULT_SITE_CONTENT.packagingDetails,
    nutritionalInfo: partial.nutritionalInfo ?? DEFAULT_SITE_CONTENT.nutritionalInfo,
    certifications: partial.certifications ?? DEFAULT_SITE_CONTENT.certifications,
    products: partial.products ?? DEFAULT_SITE_CONTENT.products,
  };
}

function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password).digest("hex");
}

async function getAdminConfig(): Promise<AdminConfig> {
  await ensureDirs();
  try {
    const raw = await fs.readFile(ADMIN_CONFIG_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<AdminConfig>;
    if (parsed.username && parsed.passwordHash && parsed.sessionSecret) {
      return parsed as AdminConfig;
    }
  } catch {
    // First-time initialization below
  }

  const defaultUser = process.env["ADMIN_USERNAME"] || "admin";
  const defaultPass = process.env["ADMIN_PASSWORD"] || "dhenuraj123";
  const secret = process.env["ADMIN_SESSION_SECRET"] || crypto.randomBytes(32).toString("hex");

  const config: AdminConfig = {
    username: defaultUser,
    passwordHash: hashPassword(defaultPass),
    sessionSecret: secret,
  };
  await fs.writeFile(ADMIN_CONFIG_FILE, JSON.stringify(config, null, 2), "utf8");
  return config;
}

export async function verifyAdminCredentials(username: string, password: string): Promise<boolean> {
  const config = await getAdminConfig();
  return (
    username.trim() === config.username &&
    hashPassword(password) === config.passwordHash
  );
}

export async function updateAdminCredentials(username: string, password: string): Promise<void> {
  const config = await getAdminConfig();
  const next: AdminConfig = {
    ...config,
    username: username.trim() || config.username,
    passwordHash: password ? hashPassword(password) : config.passwordHash,
  };
  await fs.writeFile(ADMIN_CONFIG_FILE, JSON.stringify(next, null, 2), "utf8");
}

export async function createSessionToken(username: string): Promise<string> {
  const config = await getAdminConfig();
  const payload = Buffer.from(
    JSON.stringify({ u: username, exp: Date.now() + 1000 * 60 * 60 * 24 * 7 })
  ).toString("base64url");
  const sig = crypto
    .createHmac("sha256", config.sessionSecret)
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export async function verifySessionToken(
  token: string | undefined | null
): Promise<{ username: string } | null> {
  if (!token || !token.includes(".")) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;

  const config = await getAdminConfig();
  const expectedSig = crypto
    .createHmac("sha256", config.sessionSecret)
    .update(payload)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      u?: string;
      exp?: number;
    };
    if (!parsed.u || !parsed.exp || parsed.exp < Date.now()) return null;
    return { username: parsed.u };
  } catch {
    return null;
  }
}

export function parseCookie(cookieHeader: string | null, name: string): string | undefined {
  if (!cookieHeader) return undefined;
  const parts = cookieHeader.split(";");
  for (const part of parts) {
    const [k, ...rest] = part.trim().split("=");
    if (k === name) {
      return decodeURIComponent(rest.join("="));
    }
  }
  return undefined;
}

async function readStoredFile(): Promise<StoredContentFile> {
  await ensureDirs();
  try {
    const raw = await fs.readFile(CONTENT_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<StoredContentFile>;
    const now = new Date().toISOString();
    return {
      draft: mergeWithDefaults(parsed.draft),
      published: mergeWithDefaults(parsed.published),
      updatedAt: parsed.updatedAt || now,
      publishedAt: parsed.publishedAt || now,
    };
  } catch {
    const now = new Date().toISOString();
    const initial: StoredContentFile = {
      draft: mergeWithDefaults(DEFAULT_SITE_CONTENT),
      published: mergeWithDefaults(DEFAULT_SITE_CONTENT),
      updatedAt: now,
      publishedAt: now,
    };
    await fs.writeFile(CONTENT_FILE, JSON.stringify(initial, null, 2), "utf8");
    return initial;
  }
}

async function writeStoredFile(data: StoredContentFile): Promise<void> {
  await ensureDirs();
  await fs.writeFile(CONTENT_FILE, JSON.stringify(data, null, 2), "utf8");
}

function toEnvelope(data: StoredContentFile): CmsEnvelope {
  return {
    draft: data.draft,
    published: data.published,
    updatedAt: data.updatedAt,
    publishedAt: data.publishedAt,
    hasUnpublishedChanges: JSON.stringify(data.draft) !== JSON.stringify(data.published),
  };
}

export async function readCmsEnvelope(): Promise<CmsEnvelope> {
  const data = await readStoredFile();
  return toEnvelope(data);
}

export async function getPublishedContent(): Promise<SiteContent> {
  const data = await readStoredFile();
  return data.published;
}

export async function getDraftContent(): Promise<SiteContent> {
  const data = await readStoredFile();
  return data.draft;
}

export async function saveDraftContent(draft: SiteContent): Promise<CmsEnvelope> {
  const current = await readStoredFile();
  const next: StoredContentFile = {
    ...current,
    draft: mergeWithDefaults(draft),
    updatedAt: new Date().toISOString(),
  };
  await writeStoredFile(next);
  return toEnvelope(next);
}

function collectReferencedMedia(content: SiteContent): Set<string> {
  const serialized = JSON.stringify(content);
  const used = new Set<string>();
  const regex = /\/api\/media\/([^"\\/?#]+)/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(serialized)) !== null) {
    if (match[1]) {
      used.add(path.basename(match[1]));
    }
  }
  return used;
}

async function cleanupUnusedUploads(
  draft: SiteContent,
  published: SiteContent
): Promise<void> {
  await ensureDirs();
  const used = new Set<string>([
    ...collectReferencedMedia(draft),
    ...collectReferencedMedia(published),
  ]);
  const files = await fs.readdir(UPLOADS_DIR).catch(() => [] as string[]);
  await Promise.all(
    files
      .filter((file) => !used.has(file))
      .map((file) => fs.unlink(path.join(UPLOADS_DIR, file)).catch(() => undefined))
  );
}

export async function publishDraftContent(): Promise<CmsEnvelope> {
  const current = await readStoredFile();
  const now = new Date().toISOString();
  const next: StoredContentFile = {
    ...current,
    published: structuredClone(current.draft),
    updatedAt: now,
    publishedAt: now,
  };
  await writeStoredFile(next);
  await cleanupUnusedUploads(next.draft, next.published);
  return toEnvelope(next);
}

export async function discardDraftContent(): Promise<CmsEnvelope> {
  const current = await readStoredFile();
  const next: StoredContentFile = {
    ...current,
    draft: structuredClone(current.published),
    updatedAt: new Date().toISOString(),
  };
  await writeStoredFile(next);
  await cleanupUnusedUploads(next.draft, next.published);
  return toEnvelope(next);
}

export async function saveUploadedMedia(originalName: string, buffer: Buffer): Promise<string> {
  await ensureDirs();
  const ext = path.extname(originalName).toLowerCase().replace(/[^a-z0-9.]/g, "") || ".bin";
  const base = path
    .basename(originalName, path.extname(originalName))
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, "-")
    .slice(0, 40) || "media";
  const uniqueName = `${Date.now()}-${crypto.randomBytes(4).toString("hex")}-${base}${ext}`;
  const target = path.join(UPLOADS_DIR, uniqueName);
  await fs.writeFile(target, buffer);
  return `/api/media/${uniqueName}`;
}

const MIME_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mov": "video/quicktime",
};

export async function readUploadedMedia(
  filename: string
): Promise<{ buffer: Buffer; contentType: string } | null> {
  const safeName = path.basename(filename);
  const filePath = path.join(UPLOADS_DIR, safeName);
  try {
    const buffer = await fs.readFile(filePath);
    const ext = path.extname(safeName).toLowerCase();
    return {
      buffer,
      contentType: MIME_TYPES[ext] || "application/octet-stream",
    };
  } catch {
    return null;
  }
}
