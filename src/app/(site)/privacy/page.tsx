import type { Metadata } from "next";
import { PageIntro } from "@/components/site-shell";

export const metadata: Metadata = { title: "Privacy Policy", description: "How Nexagen Platforms Ltd collects, uses and protects your personal data on nexagen.ng, in line with the Nigeria Data Protection Act.", alternates: { canonical: "/privacy/" }, openGraph: { title: "Privacy Policy | Nexagen", description: "How Nexagen Platforms Ltd collects, uses and protects your personal data.", url: "/privacy/" } };

export default function Page() {
  return <>
    <PageIntro eyebrow="Legal" title="Privacy" accent="Policy." lead="How Nexagen Platforms Ltd handles your personal data when you use nexagen.ng." />
    <section className="section"><div className="wrap legal">
      <p><b>Last updated: 1 January 2027.</b> Nexagen Platforms Ltd (“Nexagen”, “we”) is a company registered in Nigeria, operating from Lagos. This policy explains what personal data we collect on nexagen.ng, why, and the rights you have under the Nigeria Data Protection Act 2023 (NDPA). Questions: <a href="mailto:hello@nexagen.ng">hello@nexagen.ng</a>.</p>
      <h2>What we collect</h2>
      <ul>
        <li><b>Enquiries:</b> your name, email, company, phone/WhatsApp number and project details when you use the contact form or message us.</li>
        <li><b>Newsletter:</b> your email address when you subscribe to Nexagen insights.</li>
        <li><b>Accounts:</b> your email address when you create an account to access Learn courses or resources. Sign-in is by email link; we do not store passwords.</li>
        <li><b>Payments:</b> when you buy a course or resource, payment is processed by Paystack. We receive confirmation of payment and the email used; we never see or store your card details.</li>
        <li><b>Technical data:</b> standard server logs and, where enabled, privacy-respecting analytics about pages visited.</li>
      </ul>
      <h2>Why we use it</h2>
      <ul>
        <li>To reply to enquiries and deliver services you ask for.</li>
        <li>To send the newsletter you subscribed to (roughly twice a month; unsubscribe anytime via the link in every email).</li>
        <li>To give you access to courses/resources you bought or requested, and to send receipts and sign-in links.</li>
        <li>To keep the site secure and understand which content helps visitors.</li>
      </ul>
      <p>Our lawful bases under the NDPA are your consent (newsletter, enquiries), performance of a contract (paid courses/resources) and our legitimate interest in operating and securing the site.</p>
      <h2>Who we share it with</h2>
      <p>We do not sell personal data. We share only what is needed with service providers who process data for us: Paystack (payments), Resend (email delivery and newsletter), and our hosting/database providers. Each is bound to protect your data and use it only for our instructions.</p>
      <h2>How long we keep it</h2>
      <p>Enquiries are kept while we work with you and for a reasonable period after. Newsletter emails are kept until you unsubscribe. Account and purchase records are kept while your access is active and as required for tax and accounting records.</p>
      <h2>Your rights</h2>
      <p>Under the NDPA you may request access to your personal data, correction of inaccurate data, deletion, restriction of processing, and you may object to marketing at any time. Email <a href="mailto:hello@nexagen.ng">hello@nexagen.ng</a> and we will respond within a reasonable time. You may also complain to the Nigeria Data Protection Commission.</p>
      <h2>Cookies</h2>
      <p>We use only cookies needed for sign-in and site function, plus analytics cookies where enabled. We do not use advertising trackers on nexagen.ng.</p>
      <h2>Changes</h2>
      <p>If this policy changes materially we will update this page and the date above.</p>
    </div></section>
  </>;
}
