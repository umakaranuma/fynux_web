import type { Metadata } from "next";
import Link from "next/link";
import LegalLayout from "@/components/LegalLayout";
import { mailtoUrl, siteConfig, telUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `The terms that apply when you use the ${siteConfig.name} website.`,
};

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms & Conditions"
      intro={`These terms apply to your use of the ${siteConfig.name} website. By using the site, you agree to them.`}
      updated="5 December 2026"
      crumbs={[{ label: "Legal", href: "/legal" }, { label: "Terms & Conditions" }]}
    >
      <h2>1. Use of this website</h2>
      <p>
        You may use this website for lawful purposes only. You must not attempt to disrupt it, gain
        unauthorised access to it, or use the contact form to send spam or harmful content.
      </p>

      <h2>2. Information on this website</h2>
      <p>
        The content here is general information about our services. It is not a binding offer, and we
        may change it at any time.
      </p>

      <h2>3. Project engagements</h2>
      <p>
        Sending an enquiry does not create a contract. Scope, fees, timelines, ownership of
        deliverables, warranties and support for any project are set out in a separate written
        agreement, which takes priority over these terms.
      </p>

      <h2>4. Intellectual property</h2>
      <p>
        The website&apos;s design, text, logos and other content belong to {siteConfig.name} or its
        licensors. Do not copy or reuse them without our written permission. Third-party names and
        trademarks belong to their respective owners.
      </p>

      <h2>5. External links</h2>
      <p>Links to third-party sites are provided for convenience. We do not control or endorse them.</p>

      <h2>6. Disclaimer and liability</h2>
      <p>
        The website is provided &quot;as is&quot; without warranties of any kind. To the extent
        permitted by law, we are not liable for indirect or consequential loss arising from your use
        of it. Nothing here limits rights that cannot legally be limited.
      </p>

      <h2>7. Privacy</h2>
      <p>
        Our <Link href="/privacy-policy">Privacy Policy</Link> explains how we handle your
        information.
      </p>

      <h2>8. Changes</h2>
      <p>We may revise these terms. Continued use of the website means you accept the current version.</p>

      <h2>9. Contact</h2>
      <ul>
        <li>Email: <a href={mailtoUrl}>{siteConfig.email}</a></li>
        <li>Phone: <a href={telUrl}>{siteConfig.phone.display}</a></li>
      </ul>
    </LegalLayout>
  );
}
