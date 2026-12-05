import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalLayout from "@/components/LegalLayout";
import styles from "@/components/legal.module.css";
import { getApp, getApps } from "@/lib/app-docs";

export const dynamicParams = false;

export function generateStaticParams() {
  return getApps().map((app) => ({ app: app.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[app]">): Promise<Metadata> {
  const app = getApp((await params).app);
  return app ? { title: app.name, description: app.description } : {};
}

export default async function AppPage({ params }: PageProps<"/[app]">) {
  const app = getApp((await params).app);
  if (!app) notFound();

  return (
    <LegalLayout
      title={app.name}
      contents={false}
      intro={app.description}
      crumbs={[{ label: "Legal", href: "/legal" }, { label: app.name }]}
    >
      <div className={styles.cardGrid}>
        {app.docs.map((doc) => (
          <section key={doc.type} className={styles.card}>
            <h2><a href={doc.href}>{doc.title}</a></h2>
          </section>
        ))}
      </div>
    </LegalLayout>
  );
}
