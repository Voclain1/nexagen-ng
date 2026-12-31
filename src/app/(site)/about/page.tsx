import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/site-shell";

export const metadata: Metadata = {
  title: { absolute: "About Nexagen Platforms Ltd" },
  description: "Nexagen Platforms Ltd is a Lagos-based software and digital platforms company. We build websites, stores and custom platforms for Nigerian businesses — and operate SchoolKit, MomentumDesk, BetGenius and EverydayNaira ourselves.",
  alternates: { canonical: "/about/" },
  openGraph: { title: "About Nexagen Platforms Ltd", description: "A Lagos software and platforms company that builds for clients and operates its own live products.", url: "/about/" },
};

const products = [
  { name: "SchoolKit", href: "https://schoolkit.ng", domain: "schoolkit.ng", img: "/assets/projects/schoolkit-homepage.jpg", text: "School management for Nigerian private schools: fees, results, attendance, admissions and parent communication." },
  { name: "MomentumDesk", href: "https://momentumdesk.app", domain: "momentumdesk.app", img: "/assets/projects/momentumdesk-homepage.jpg", text: "Revenue operations: leads, pipeline, invoices and money tools in one workspace." },
  { name: "BetGenius", href: "https://www.betgenius.ng", domain: "betgenius.ng", img: "/assets/projects/betgenius-homepage.jpg", text: "Football insights platform with daily analysis, booking codes and paid membership tiers." },
  { name: "EverydayNaira", href: "https://everydaynaira.com", domain: "everydaynaira.com", img: "/assets/projects/everydaynaira-homepage.jpg", text: "Personal-finance publishing and money tools for everyday Nigerians." },
];

export default function Page() {
  return <>
<section className="hero"><div className="wrap heroGrid"><div><span className="crumb">About Nexagen Platforms Ltd</span><h1>A platforms company, <span className="accent">not just a vendor.</span></h1><p>Nexagen Platforms Ltd is a registered Nigerian software company based in Lagos. We design and build websites, online stores and custom platforms for businesses — and we operate live products of our own, so our advice comes from running real systems, not only delivering them.</p><div className="heroActions"><Link className="button dark" href="/work/">See our work ↗</Link><Link className="button" href="/contact/">Start a project</Link></div></div><aside className="proofBox"><div><small>THE COMPANY</small><strong>Make it useful<span className="limePeriod" aria-hidden="true"></span></strong><p>Good design should clarify value, reduce friction and help the business move.</p></div><div className="miniGrid"><span className="mini">Registered in Nigeria</span><span className="mini">Based in Lagos</span><span className="mini">4 platforms operated</span><span className="mini">40+ websites delivered</span></div></aside></div></section>

<section className="section soft"><div className="wrap"><div className="head"><div><span className="crumb">What we operate</span><h2>Our own products keep us honest.</h2></div><p>Billing, uptime, support tickets, growth — we live with the same problems our clients bring us. That is the Platforms Ltd difference.</p></div><div className="grid2">{products.map((p) => <a key={p.name} className="aboutProduct" href={p.href} target="_blank" rel="noopener" aria-label={`Visit ${p.name} (opens in new tab)`}><span className="aboutProductShot"><Image src={p.img} alt={`${p.name} homepage`} width={1348} height={673} sizes="(max-width: 900px) 100vw, 50vw" /></span><span className="aboutProductBody"><small>OWN PRODUCT · {p.domain.toUpperCase()}</small><h3>{p.name} ↗</h3><p>{p.text}</p></span></a>)}</div></div></section>

<section className="section"><div className="wrap"><div className="head"><div><span className="crumb">Who leads it</span><h2>Founder-led, direct by design.</h2></div><p>You speak with the people who scope, build and support the work — no account-manager telephone game.</p></div><div className="grid3"><article className="card"><small>FOUNDER</small><h3>Ben Arinze</h3><p>Product engineer and founder of Nexagen Platforms Ltd and SchoolKit. Builds and operates business platforms for Nigerian and African companies — SaaS, payments, portals, automation and SEO growth.</p><a href="https://www.buildwithben.ng" target="_blank" rel="noopener">buildwithben.ng ↗</a></article><article className="card"><small>HOW WE WORK</small><h3>Small team, senior hands</h3><p>Strategy, design, full-stack development and growth under one roof in Lagos, working remotely with clients across Nigeria and internationally.</p><Link href="/services/">Our services →</Link></article><article className="card"><small>HOW WE TEACH</small><h3>Learn before you buy</h3><p>Insights, videos and courses explain the decisions behind websites and platforms in plain Nigerian context — before any proposal.</p><Link href="/insights/">Read Insights →</Link></article></div></div></section>

<section className="section soft"><div className="wrap"><div className="head"><div><span className="crumb">How we think</span><h2>Technology follows the business problem.</h2></div><p>We do not force every client into one stack, template or oversized solution.</p></div><div className="grid3"><article className="card"><small>01</small><h3>Start with clarity</h3><p>Understand the user, commercial goal and operational reality before choosing features.</p></article><article className="card"><small>02</small><h3>Build for the context</h3><p>Design for real devices, connections, payment behaviour and customer expectations.</p></article><article className="card"><small>03</small><h3>Improve with evidence</h3><p>Launch a complete foundation, measure meaningful actions and prioritise what matters next.</p></article></div></div></section>

<CtaBand />
  </>;
}
