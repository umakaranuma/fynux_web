"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { FileText, LayoutGrid, ShieldCheck } from "lucide-react";
import styles from "./legal.module.css";

const tabs = [
  { href: "/privacy-policy", label: "Privacy Policy", short: "Privacy", Icon: ShieldCheck },
  { href: "/terms", label: "Terms & Conditions", short: "Terms", Icon: FileText },
  { href: "/legal", label: "All Policies", short: "All", Icon: LayoutGrid },
];

/** Switches between the legal screens. */
export default function LegalTabs() {
  const pathname = usePathname();

  return (
    <nav aria-label="Legal documents" className={styles.tabs}>
      {tabs.map(({ href, label, short, Icon }) => {
        const active = pathname === href;
        return (
          <Link key={href} href={href} className={`${styles.tab} ${active ? styles.tabActive : ""}`} aria-current={active ? "page" : undefined}>
            {active && <motion.span layoutId="legal-tab" className={styles.tabPill} />}
            <Icon size={16} aria-hidden="true" />
            <span className={styles.tabLabel}>{label}</span>
            <span className={styles.tabShort}>{short}</span>
          </Link>
        );
      })}
    </nav>
  );
}
