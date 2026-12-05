import fs from "node:fs";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import LegalLayout from "@/components/LegalLayout";
import { getApp, getApps } from "@/lib/app-docs";

export const dynamicParams = false;

/** Only Markdown documents are rendered here; HTML files are served via rewrites. */
export function generateStaticParams() {
  return getApps().flatMap((app) =>
    app.docs.filter((doc) => doc.format === "md").map((doc) => ({ app: app.slug, doc: doc.type }))
  );
}

function findDoc(slug: string, type: string) {
  const app = getApp(slug);
  const doc = app?.docs.find((item) => item.type === type && item.format === "md");
  return app && doc ? { app, doc } : null;
}

export async function generateMetadata({ params }: PageProps<"/[app]/[doc]">): Promise<Metadata> {
  const { app, doc } = await params;
  const found = findDoc(app, doc);
  return found ? { title: `${found.doc.title} — ${found.app.name}` } : {};
}

export default async function AppDocPage({ params }: PageProps<"/[app]/[doc]">) {
  const { app, doc } = await params;
  const found = findDoc(app, doc);
  if (!found) notFound();

  // The layout already shows the page title, so drop a leading "# Heading" from the file.
  const source = fs.readFileSync(found.doc.filePath, "utf8").replace(/^﻿?\s*# .*(\r?\n|$)/, "");

  return (
    <LegalLayout
      title={`${found.app.name} ${found.doc.title}`}
      crumbs={[
        { label: "Legal", href: "/legal" },
        { label: found.app.name, href: `/${found.app.slug}` },
        { label: found.doc.title },
      ]}
    >
      <Markdown remarkPlugins={[remarkGfm]}>{source}</Markdown>
    </LegalLayout>
  );
}
