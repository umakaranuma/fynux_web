import type { Metadata } from "next";
import Link from "next/link";
import LegalLayout from "@/components/LegalLayout";
import styles from "@/components/legal.module.css";
import { getApps } from "@/lib/app-docs";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Legal",
  description: `Privacy policies and terms for the ${siteConfig.name} website and apps.`,
};

export default function LegalPage() {
  const apps = getApps();

  return (
    <LegalLayout
      title="Legal"
      contents={false}
      intro="Privacy policies and terms for our website and the apps we publish."
      crumbs={[{ label: "Legal" }]}
    >
      <div className={styles.cardGrid}>
        <section className={styles.card}>
          <h2>{siteConfig.name} website</h2>
          <ul>
            <li><Link href="/privacy-policy">Privacy Policy</Link></li>
            <li><Link href="/terms">Terms &amp; Conditions</Link></li>
          </ul>
        </section>

        {apps.map((app) => (
          <section key={app.slug} className={styles.card}>
            <h2>{app.name}</h2>
            {app.description && <p>{app.description}</p>}
            <ul>
              {app.docs.map((doc) => (
                // Plain anchor: HTML policy files are static documents, not app routes.
                <li key={doc.type}><a href={doc.href}>{doc.title}</a></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </LegalLayout>
  );
}
