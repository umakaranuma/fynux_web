"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import styles from "./components.module.css";
import { Mail, Phone, MapPin, MessageCircle, Send, CheckCircle2, ChevronDown } from "lucide-react";
import { mailtoUrl, siteConfig, telUrl } from "@/config/site";
import { CONTACT_SUBJECTS } from "@/config/contact";

const channels = [
  { label: "Email", value: siteConfig.email, href: mailtoUrl, Icon: Mail },
  { label: "Phone", value: siteConfig.phone.display, href: telUrl, Icon: Phone },
  { label: "WhatsApp", value: "Chat with us", href: siteConfig.whatsappUrl, Icon: MessageCircle },
  { label: "Location", value: siteConfig.location, href: null, Icon: MapPin },
];

export default function ContactSection() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    setError("");

    const data = Object.fromEntries(new FormData(e.currentTarget).entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (response.ok) {
        setStatus("sent");
        return;
      }
      const result = await response.json().catch(() => null);
      setError(result?.message ?? "Something went wrong.");
    } catch {
      setError("Network error.");
    }
    setStatus("idle");
  };

  return (
    <section id="contact" className={styles.contactSection}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={styles.sectionTitle}
          >
            Get in Touch
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className={styles.sectionSubtitle}
          >
            Tell us about your project, or reach us directly by email, phone or WhatsApp.
          </motion.p>
        </div>

        <div className={styles.contactContainer}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={styles.contactInfoCard}
          >
            <h3>Contact Information</h3>
            <p className={styles.contactDesc}>{siteConfig.responseTime}.</p>

            <ul className={styles.infoItems}>
              {channels.map(({ label, value, href, Icon }) => {
                const body = (
                  <>
                    <span className={styles.infoIcon}><Icon size={20} /></span>
                    <span className={styles.infoText}>
                      <span className={styles.infoLabel}>{label}</span>
                      <span className={styles.infoValue}>{value}</span>
                    </span>
                  </>
                );
                const external = href?.startsWith("http");
                return (
                  <li key={label}>
                    {href ? (
                      <a href={href} className={`${styles.infoItem} ${styles.infoLink}`} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
                        {body}
                      </a>
                    ) : (
                      <div className={styles.infoItem}>{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {status === "sent" ? (
              <div className={styles.successMessage} role="status">
                <CheckCircle2 size={48} className={styles.successIcon} />
                <h3>Message sent</h3>
                <p>Thank you for reaching out. {siteConfig.responseTime}.</p>
                <button type="button" onClick={() => setStatus("idle")} className="btn btn-secondary" style={{ marginTop: "1.5rem" }}>
                  Send another message
                </button>
              </div>
            ) : (
              <form className={styles.contactForm} onSubmit={handleSubmit}>
                <div className={styles.formHeader}>
                  <h3>Let&apos;s Connect</h3>
                  <p>Fields marked * are required.</p>
                </div>

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="name">First Name *</label>
                    <input type="text" id="name" name="name" autoComplete="given-name" maxLength={80} placeholder="Your first name" required />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="lastName">Last Name</label>
                    <input type="text" id="lastName" name="lastName" autoComplete="family-name" maxLength={80} placeholder="Your last name" />
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="email">Email *</label>
                    <input type="email" id="email" name="email" autoComplete="email" maxLength={160} placeholder="you@company.com" required />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="phone">Contact Number</label>
                    <input type="tel" id="phone" name="phone" autoComplete="tel" maxLength={30} placeholder="Include country code" />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="subject">Subject *</label>
                  <div className={styles.selectWrap}>
                    <select id="subject" name="subject" defaultValue="" required>
                      <option value="" disabled>Choose a subject</option>
                      {CONTACT_SUBJECTS.map((subject) => (
                        <option key={subject} value={subject}>{subject}</option>
                      ))}
                    </select>
                    <ChevronDown size={18} aria-hidden="true" />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message">Message *</label>
                  <textarea id="message" name="message" rows={5} maxLength={5000} placeholder="Tell us what you want to build" required />
                </div>

                {/* Spam trap: hidden from people, tempting to bots */}
                <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className={styles.honeypot} />

                {error && (
                  <p className={styles.formError} role="alert">
                    {error} You can also email us at <a href={mailtoUrl}>{siteConfig.email}</a>.
                  </p>
                )}

                <p className={styles.formConsent}>
                  By sending this form you agree to our <Link href="/privacy-policy">Privacy Policy</Link>.
                </p>

                <button type="submit" className={`btn btn-primary ${styles.submitBtn}`} disabled={status === "sending"}>
                  {status === "sending" ? "Sending..." : <>Send Message <Send size={18} /></>}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
