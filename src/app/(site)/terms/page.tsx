import type { Metadata } from "next";
import { PageIntro } from "@/components/site-shell";

export const metadata: Metadata = { title: "Terms of Use", description: "Terms for using nexagen.ng, Nexagen Learn courses and resources, operated by Nexagen Platforms Ltd, Lagos, Nigeria.", alternates: { canonical: "/terms/" }, openGraph: { title: "Terms of Use | Nexagen", description: "Terms for using nexagen.ng and Nexagen Learn.", url: "/terms/" } };

export default function Page() {
  return <>
    <PageIntro eyebrow="Legal" title="Terms of" accent="Use." lead="The terms that apply when you use nexagen.ng and buy or access Nexagen Learn courses and resources." />
    <section className="section"><div className="wrap legal">
      <p><b>Last updated: 1 January 2027.</b> This website is operated by Nexagen Platforms Ltd (“Nexagen”, “we”), a company registered in Nigeria and operating from Lagos. By using nexagen.ng you agree to these terms. Questions: <a href="mailto:hello@nexagen.ng">hello@nexagen.ng</a>.</p>
      <h2>Content on this site</h2>
      <p>Guides, videos and articles on nexagen.ng are general information for Nigerian businesses, not professional advice for your specific situation. Prices and examples are indicative and may change. You may share links to our content; you may not republish it as your own without written permission.</p>
      <h2>Accounts</h2>
      <p>Some Learn courses and resources require an account, accessed by a sign-in link sent to your email. Keep access to your email secure; activity under your account is your responsibility. Tell us promptly if you believe your account has been used without permission.</p>
      <h2>Courses, resources and payments</h2>
      <ul>
        <li>Prices are shown in Nigerian naira (NGN) unless stated otherwise. Payment is processed securely by Paystack; we do not store card details.</li>
        <li>Paid access is for you personally, on a lifetime-of-the-product basis unless a course page states otherwise. Do not share, resell or redistribute course materials, downloads or your access.</li>
        <li>Free resources may require an email address so we can deliver them and, with your consent, send related guidance.</li>
        <li>If a payment succeeds but access is not granted, contact <a href="mailto:hello@nexagen.ng">hello@nexagen.ng</a> and we will fix access or refund the payment.</li>
        <li>Because digital content is delivered immediately, refunds are considered case by case where content is materially not as described or inaccessible due to our fault.</li>
      </ul>
      <h2>Services</h2>
      <p>Website, platform and growth services are provided under separate written proposals/agreements. Nothing on this site is a binding quote; a project starts only when scope, price and timeline are agreed in writing.</p>
      <h2>Acceptable use</h2>
      <p>Do not misuse the site: no attempts to break security, scrape content at scale, impersonate others, or use forms to send spam. We may suspend accounts that abuse access.</p>
      <h2>Liability</h2>
      <p>We work to keep the site accurate and available, but we do not guarantee it will always be error-free or uninterrupted. To the extent permitted by Nigerian law, Nexagen is not liable for indirect losses arising from use of free content on this site. Nothing in these terms limits liability that cannot be limited by law.</p>
      <h2>Privacy</h2>
      <p>Our <a href="/privacy/">Privacy Policy</a> explains how we handle personal data, in line with the Nigeria Data Protection Act.</p>
      <h2>Governing law and changes</h2>
      <p>These terms are governed by the laws of the Federal Republic of Nigeria. We may update them; the version on this page applies from its “last updated” date.</p>
    </div></section>
  </>;
}
