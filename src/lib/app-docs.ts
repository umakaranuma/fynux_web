/**
 * Discovers the legal documents of our apps inside `public/<app-slug>/`.
 * Runs on the server only (build time and `next.config.ts`).
 * See docs/app-policies.md for the folder convention.
 */
import fs from "node:fs";
import path from "node:path";

const PUBLIC_DIR = path.join(process.cwd(), "public");

/** URL segment -> title and accepted file names (without extension), in priority order. */
export const DOC_TYPES = {
  "privacy-policy": { title: "Privacy Policy", files: ["privacy-policy", "privacy", "index"] },
  terms: { title: "Terms of Use", files: ["terms", "terms-of-service", "terms-and-conditions"] },
  "delete-account": { title: "Account & Data Deletion", files: ["delete-account", "data-deletion"] },
} as const;

export type DocType = keyof typeof DOC_TYPES;

export interface AppDoc {
  type: DocType;
  title: string;
  format: "md" | "html";
  /** Clean URL, e.g. /sakina-swipe/privacy-policy */
  href: string;
  /** Path of the file as served from public/, e.g. /sakina-swipe/privacy-policy.html */
  publicPath: string;
  filePath: string;
}

export interface AppInfo {
  slug: string;
  name: string;
  description?: string;
  docs: AppDoc[];
}

/** Folder names that would collide with the website's own routes. */
const RESERVED = new Set(["api", "legal", "privacy-policy", "terms", "_next"]);
const VALID_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function titleFromSlug(slug: string) {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function readMeta(dir: string): { name?: string; description?: string } {
  const file = path.join(dir, "app.json");
  if (!fs.existsSync(file)) return {};
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (error) {
    throw new Error(`Invalid JSON in ${file}: ${(error as Error).message}`);
  }
}

function findDocs(slug: string, dir: string): AppDoc[] {
  const present = new Set(fs.readdirSync(dir));
  const docs: AppDoc[] = [];

  for (const type of Object.keys(DOC_TYPES) as DocType[]) {
    const { title, files } = DOC_TYPES[type];
    const match = files
      .flatMap((base) => [`${base}.md`, `${base}.html`])
      .find((file) => present.has(file));
    if (!match) continue;

    docs.push({
      type,
      title,
      format: match.endsWith(".md") ? "md" : "html",
      href: `/${slug}/${type}`,
      publicPath: `/${slug}/${match}`,
      filePath: path.join(dir, match),
    });
  }
  return docs;
}

export function getApps(): AppInfo[] {
  if (!fs.existsSync(PUBLIC_DIR)) return [];

  const apps: AppInfo[] = [];
  for (const entry of fs.readdirSync(PUBLIC_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory() || RESERVED.has(entry.name)) continue;

    const dir = path.join(PUBLIC_DIR, entry.name);
    const docs = findDocs(entry.name, dir);
    if (docs.length === 0) continue;

    if (!VALID_SLUG.test(entry.name)) {
      throw new Error(
        `public/${entry.name}: app folder names must be lowercase words joined by hyphens (e.g. sakina-swipe).`
      );
    }

    const meta = readMeta(dir);
    apps.push({
      slug: entry.name,
      name: meta.name ?? titleFromSlug(entry.name),
      description: meta.description,
      docs,
    });
  }
  return apps.sort((a, b) => a.name.localeCompare(b.name));
}

export function getApp(slug: string) {
  return getApps().find((app) => app.slug === slug);
}
