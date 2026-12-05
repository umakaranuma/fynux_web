import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import LegalTabs from "./LegalTabs";
import TableOfContents from "./TableOfContents";
import { mailtoUrl, siteConfig } from "@/config/site";
import styles from "./legal.module.css";

interface Crumb {
  label: string;
  href?: string;
}

interface LegalLayoutProps {
  title: string;
  intro?: string;
  updated?: string;
  /** Show the "On this page" sidebar. Turn off for index screens. */
  contents?: boolean;
  crumbs: Crumb[];
  children: React.ReactNode;
}

export default function LegalLayout({ title, intro, updated, contents = true, crumbs, children }: LegalLayoutProps) {
  return (
    <>
      <Navbar />
      <main className={styles.page}>
        <header className={styles.hero}>
          <div className="container">
            <nav aria-label="Breadcrumb" className={styles.crumbs}>
              <Link href="/">Home</Link>
              {crumbs.map((crumb) => (
                <span key={crumb.label}>
                  <span aria-hidden="true">/</span>
                  {crumb.href ? <Link href={crumb.href}>{crumb.label}</Link> : crumb.label}
                </span>
              ))}
            </nav>
            <h1>{title}</h1>
            {intro && <p>{intro}</p>}
            {updated && <span className={styles.updated}>Last updated: {updated}</span>}
            <LegalTabs />
          </div>
        </header>

        <div className={`container ${styles.body} ${contents ? "" : styles.single}`}>
          {contents && <TableOfContents targetId="legal-content" />}
          <div className={styles.column}>
            <article id="legal-content" className={styles.content}>{children}</article>

            <div className={styles.help}>
              <div>
                <h2>Questions about this page?</h2>
                <p>We are happy to explain anything here.</p>
              </div>
              <div className={styles.helpActions}>
                <a href={mailtoUrl} className="btn btn-primary"><Mail size={18} /> Email us</a>
                <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                  <MessageCircle size={18} /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
