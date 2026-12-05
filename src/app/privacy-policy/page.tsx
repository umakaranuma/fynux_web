import type { Metadata } from "next";
import Link from "next/link";
import LegalLayout from "@/components/LegalLayout";
import { mailtoUrl, siteConfig, telUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses and protects information submitted through this website.`,
};

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      intro={`This policy explains what information ${siteConfig.name} collects through this website, why we collect it, and the choices you have.`}
      updated="5 December 2026"
      crumbs={[{ label: "Legal", href: "/legal" }, { label: "Privacy Policy" }]}
    >
      <h2>1. Scope</h2>
      <p>
        This policy applies to the {siteConfig.name} company website and to enquiries you send us.
        Applications we publish may have their own privacy policies, listed on our{" "}
        <Link href="/legal">Legal page</Link>. Where an app has its own policy, that policy applies to
        your use of the app.
      </p>

      <h2>2. Information we collect</h2>
      <h3>Information you give us</h3>
      <p>When you use the contact form, email us, call us or message us, we may receive:</p>
      <ul>
        <li>Your first and last name</li>
        <li>Your email address</li>
        <li>Your contact number, if you choose to provide it</li>
        <li>The subject and content of your message, including any project details you share</li>
      </ul>
      <h3>Technical information</h3>
      <p>
        Like most websites, the servers that host this site may automatically record basic technical
        data such as your IP address, browser type, requested pages and the time of the request. This
        is used to keep the site secure and working.
      </p>

      <h2>3. Cookies and tracking</h2>
      <p>
        This website does not use advertising cookies or third-party analytics trackers. If that
        changes, we will update this policy and ask for consent where the law requires it.
      </p>

      <h2>4. How we use your information</h2>
      <ul>
        <li>To reply to your enquiry and discuss your project</li>
        <li>To prepare proposals, quotations and agreements you ask for</li>
        <li>To deliver and support services you engage us for</li>
        <li>To protect the website against spam, abuse and security threats</li>
        <li>To meet legal, accounting and regulatory obligations</li>
      </ul>
      <p>
        We rely on your consent, the steps needed to enter into or perform a contract with you, our
        legitimate interest in running and securing our business, and our legal obligations.
      </p>

      <h2>5. Sharing of information</h2>
      <p>
        We do not sell or rent your personal information. We share it only with service providers
        that help us operate, such as our website hosting provider and our email provider (contact
        form messages are delivered through Google&apos;s Gmail service), or where we are required to
        by law or to protect our legal rights.
      </p>

      <h2>6. International processing</h2>
      <p>
        We work with clients in several countries, and our service providers may process information
        outside the country where you live. Their handling of data is also governed by their own
        privacy terms.
      </p>

      <h2>7. Data retention</h2>
      <p>
        We keep enquiries only for as long as needed to respond, to manage our relationship with you,
        and to meet legal or accounting requirements. After that we delete them. You can ask us to
        delete your information sooner.
      </p>

      <h2>8. Security</h2>
      <p>
        We take reasonable technical and organisational measures to protect your information. No
        method of transmission or storage is completely secure, so we cannot guarantee absolute
        security. Please do not send passwords or payment card details through the contact form.
      </p>

      <h2>9. Your rights</h2>
      <p>Depending on where you live, you may have the right to:</p>
      <ul>
        <li>Ask for a copy of the personal information we hold about you</li>
        <li>Ask us to correct or delete it</li>
        <li>Object to or restrict how we use it</li>
        <li>Withdraw consent at any time</li>
        <li>Complain to your local data protection authority</li>
      </ul>
      <p>To exercise any of these rights, contact us using the details below.</p>

      <h2>10. Children</h2>
      <p>
        This website is intended for businesses and adults. We do not knowingly collect personal
        information from children through it. If you believe a child has sent us information, contact
        us and we will delete it.
      </p>

      <h2>11. External links</h2>
      <p>
        This site may link to other websites or services. We are not responsible for their content or
        privacy practices.
      </p>

      <h2>12. Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The date at the top of the page shows when it
        was last revised.
      </p>

      <h2>13. Contact us</h2>
      <p>For any privacy question or request:</p>
      <ul>
        <li>Email: <a href={mailtoUrl}>{siteConfig.email}</a></li>
        <li>Phone: <a href={telUrl}>{siteConfig.phone.display}</a></li>
      </ul>
    </LegalLayout>
  );
}
