import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { nav } from "@/lib/site";
import { MobileMenu } from "./mobile-menu";

export function Logo() { return <Link className="logo" href="/" aria-label="Nexagen home"><Image src="/nexagen-logo.png" alt="Nexagen" width={694} height={232} priority /></Link>; }
export function Arrow({ diagonal = false }: { diagonal?: boolean }) { return <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>; }

/** One header for every page (the live site had two variants). */
export function Header() {
  return <header className="nav"><div className="wrap navin">
    <Logo />
    <MobileMenu>{nav.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}<Link className="button dark" href="/contact/">Start a project ↗</Link></MobileMenu>
  </div></header>;
}

export function Footer() {
  return <footer className="footer"><div className="wrap">
    <div className="footGrid">
      <div className="footCol"><Logo /><p className="footBlurb">Software, websites and platforms for Nigerian businesses — built and operated by {siteConfig.legalName}, Lagos.</p></div>
      <nav className="footCol" aria-label="Services"><h3>Services</h3><Link href="/services/website-design/">Website design</Link><Link href="/services/custom-platforms/">Custom platforms</Link><Link href="/services/e-commerce/">E-commerce</Link><Link href="/services/seo-growth/">SEO &amp; growth</Link><Link href="/services/automation/">Automation</Link><Link href="/web-design-company-lagos/">Web design in Lagos</Link></nav>
      <nav className="footCol" aria-label="Company"><h3>Company</h3><Link href="/work/">Work</Link><Link href="/about/">About</Link><Link href="/contact/" data-analytics="contact_click">Contact</Link><Link href="/learn/resources/website-project-brief/" data-analytics="brief_click">Free brief template</Link></nav>
      <nav className="footCol" aria-label="Content"><h3>Content</h3><Link href="/insights/">Insights</Link><Link href="/videos/">Videos</Link><Link href="/learn/">Learn</Link></nav>
      <div className="footCol"><h3>Talk to us</h3><a href={`tel:${siteConfig.phone}`}>Call {siteConfig.phoneDisplay}</a><a href={`mailto:${siteConfig.email.hello}`}>{siteConfig.email.hello}</a><a href={siteConfig.whatsapp} target="_blank" rel="noopener" data-analytics="whatsapp_click">WhatsApp</a><a href={siteConfig.socials.facebook} target="_blank" rel="me noopener">Facebook</a><a href={siteConfig.socials.instagram} target="_blank" rel="me noopener">Instagram</a></div>
    </div>
    <div className="footBase"><small>© {new Date().getFullYear()} {siteConfig.legalName} · Lagos, Nigeria. Built in Nigeria.</small><span className="footLegal"><Link href="/privacy/">Privacy</Link><Link href="/terms/">Terms</Link></span></div>
  </div></footer>;
}

/** Inner-page hero, matching the live site's .hero / .crumb / .accent pattern. */
export function PageIntro({ eyebrow, title, accent, lead }: { eyebrow: string; title: string; accent?: string; lead: string }) {
  return <section className="hero"><div className="wrap"><span className="crumb">{eyebrow}</span><h1>{title}{accent && <> <span className="accent">{accent}</span></>}</h1><p>{lead}</p></div></section>;
}

/** The live site's closing call to action. */
export function CtaBand({ title = "What should your next build solve?", lead = "Share the business goal and we will help shape the right approach." }: { title?: string; lead?: string }) {
  return <section className="cta"><div className="wrap ctaBox"><div><h2>{title}</h2><p>{lead}</p></div><Link className="button lime" href="/contact/" data-analytics="contact_click">Start the conversation ↗</Link></div></section>;
}

/** Floating WhatsApp CTA — Nigerian buyers convert on WhatsApp. */
export function WhatsAppFloat() {
  return <a className="waFloat" href={`${siteConfig.whatsapp}?text=${encodeURIComponent("Hello Nexagen, I would like to discuss a project.")}`} target="_blank" rel="noopener" aria-label="Chat with Nexagen on WhatsApp" data-analytics="whatsapp_click"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.1Z"/></svg><span>WhatsApp us</span></a>;
}
