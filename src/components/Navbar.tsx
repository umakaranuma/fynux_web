"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import styles from "./components.module.css";
import { siteConfig } from "@/config/site";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/#solutions", label: "Solutions" },
  { href: "/#standards", label: "Standards" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      // The active section is the lowest one that has passed 40% of the screen
      let current = "";
      let closest = -Infinity;
      for (const { href } of links) {
        const top = document.getElementById(href.slice(2))?.getBoundingClientRect().top;
        if (top !== undefined && top < window.innerHeight * 0.4 && top > closest) {
          closest = top;
          current = href;
        }
      }
      setSection(current);
    };
    const handleKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <nav className={`${styles.navbar} ${scrolled || open ? styles.navbarScrolled : ""}`}>
      <div className={`container ${styles.navInner}`}>
        <Link href="/" className={styles.logo} onClick={() => setOpen(false)}>
          <Image src="/app_icon.png" alt="" width={36} height={36} priority />
          <span>{siteConfig.name}<span className={styles.logoDot}>.</span></span>
        </Link>

        <ul id="primary-menu" className={`${styles.navLinks} ${open ? styles.navLinksOpen : ""}`}>
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`${styles.navLink} ${pathname === "/" && section === link.href ? styles.navLinkActive : ""}`}
                onClick={() => setOpen(false)}
              >
                {link.label}
                {pathname === "/" && section === link.href && (
                  <motion.span layoutId="nav-indicator" className={styles.navIndicator} />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className={styles.navActions}>
          <Link href="/#contact" className={`btn btn-primary ${styles.navCta}`} onClick={() => setOpen(false)}>
            Get Started
          </Link>
          <button
            type="button"
            className={styles.menuToggle}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="primary-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </nav>
  );
}
