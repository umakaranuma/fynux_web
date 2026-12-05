import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import styles from "./components.module.css";
import { mailtoUrl, siteConfig, telUrl } from "@/config/site";
import { getApps } from "@/lib/app-docs";

const socialLabels = { facebook: "Facebook", instagram: "Instagram", linkedin: "LinkedIn" } as const;

const serviceLinks = [
  "Mobile Applications",
  "Backend & Cloud Architecture",
  "Digital Commerce",
  "Custom Workflows",
];

export default function Footer() {
  const apps = getApps();
  const socials = (Object.keys(socialLabels) as (keyof typeof socialLabels)[]).filter(
    (key) => siteConfig.social[key]
  );

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContent}`}>
        <div className={styles.footerGrid}>
          <div className={styles.footerCol}>
            <Link href="/" className={styles.logo}>
              <Image src="/app_icon.png" alt="" width={36} height={36} />
              <span>{siteConfig.name}<span className={styles.logoDot}>.</span></span>
            </Link>
            <p className={styles.footerAbout}>{siteConfig.description}</p>
            <div className={styles.socialIcons}>
              <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Chat on WhatsApp">
                <MessageCircle size={20} />
              </a>
              <a href={mailtoUrl} className={styles.socialIcon} aria-label="Send us an email">
                <Mail size={20} />
              </a>
              {socials.map((key) => (
                <a key={key} href={siteConfig.social[key]} target="_blank" rel="noopener noreferrer" className={styles.socialTextLink}>
                  {socialLabels[key]}
                </a>
              ))}
            </div>
          </div>

          <div className={styles.footerCol}>
            <h4>Services</h4>
            <ul className={styles.footerLinks}>
              {serviceLinks.map((label) => (
                <li key={label}><Link href="/#services" className={styles.footerLink}>{label}</Link></li>
              ))}
            </ul>
          </div>

          <div className={styles.footerCol}>
            <h4>Legal</h4>
            <ul className={styles.footerLinks}>
              <li><Link href="/privacy-policy" className={styles.footerLink}>Privacy Policy</Link></li>
              <li><Link href="/terms" className={styles.footerLink}>Terms &amp; Conditions</Link></li>
              {apps.length > 0 && (
                <li><Link href="/legal" className={styles.footerLink}>App Policies</Link></li>
              )}
            </ul>
          </div>

          <div className={styles.footerCol}>
            <h4>Contact</h4>
            <ul className={styles.footerLinks}>
              <li className={styles.contactInfoItem}>
                <Mail /><a href={mailtoUrl}>{siteConfig.email}</a>
              </li>
              <li className={styles.contactInfoItem}>
                <Phone /><a href={telUrl}>{siteConfig.phone.display}</a>
              </li>
              <li className={styles.contactInfoItem}>
                <MapPin /><span>{siteConfig.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <nav aria-label="Legal" className={styles.footerLegal}>
            <Link href="/privacy-policy" className={styles.footerLink}>Privacy Policy</Link>
            <Link href="/terms" className={styles.footerLink}>Terms &amp; Conditions</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
