import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CtaBand } from "@/components/site-shell";

export const metadata: Metadata = {
  title: { absolute: "Selected Digital Projects | Nexagen Nigeria" },
  description:
    "Explore websites and digital platforms built by Nexagen Platforms Ltd for education, commerce, recruitment, travel, publishing and business operations.",
  alternates: { canonical: "/work/" },
  openGraph: {
    title: "Selected Digital Projects | Nexagen Nigeria",
    description:
      "Explore websites and digital platforms built by Nexagen Platforms Ltd for education, commerce, recruitment, travel, publishing and business operations.",
    url: "/work/",
  },
};

type Project = {
  sector: string;
  kind: "Own product" | "Client work";
  name: string;
  summary: string;
  href: string;
  image: string;
  alt: string;
  width: number;
  height: number;
};

const projects: Project[] = [
  {
    sector: "Education technology",
    kind: "Own product",
    name: "SchoolKit",
    summary:
      "A multi-tenant school-management platform connecting fees, attendance, results, admissions and parent communication.",
    href: "https://schoolkit.ng",
    image: "/assets/projects/schoolkit-homepage.jpg",
    alt: "SchoolKit homepage showing its school management dashboard",
    width: 1348,
    height: 926,
  },
  {
    sector: "Revenue operations",
    kind: "Own product",
    name: "MomentumDesk",
    summary:
      "An AI revenue-operations platform connecting leads, pipeline, quotes, invoices, payments and collections — from first enquiry to collected cash.",
    href: "https://momentumdesk.app",
    image: "/assets/projects/momentumdesk-homepage.jpg",
    alt: "MomentumDesk homepage showing its revenue operations workspace",
    width: 1348,
    height: 673,
  },
  {
    sector: "Construction e-commerce",
    kind: "Client work",
    name: "Sailglobe Resource Ltd",
    summary:
      "An online house-plan store for an Enugu construction company: browse plans, pay online and receive drawings instantly, with quote requests for building projects.",
    href: "https://sailgloberesourceltd.com",
    image: "/assets/projects/sailglobe-homepage.jpg",
    alt: "Sailglobe Resource Ltd house plans and construction homepage",
    width: 1348,
    height: 673,
  },
  {
    sector: "Recruitment platform",
    kind: "Client work",
    name: "Qleap Recruiting",
    summary:
      "Job listings, candidate accounts and HR services for a Lagos recruitment firm connecting Nigerian talent with employers.",
    href: "https://www.qleaprecruitment.com.ng",
    image: "/assets/projects/qleap-homepage.jpg",
    alt: "Qleap Recruiting homepage for hiring and job search in Nigeria",
    width: 1348,
    height: 673,
  },
  {
    sector: "Personal finance",
    kind: "Own product",
    name: "EverydayNaira",
    summary:
      "A practical Nigerian financial publishing experience designed around useful, relatable money guidance.",
    href: "https://everydaynaira.com",
    image: "/assets/projects/everydaynaira-homepage.jpg",
    alt: "EverydayNaira Nigerian personal finance homepage",
    width: 1348,
    height: 926,
  },
  {
    sector: "Travel and logistics",
    kind: "Client work",
    name: "Light Travels",
    summary:
      "Flights, visas, tours and pilgrimages on a site the Light Travels team manages itself, built around clear services and enquiries.",
    href: "https://www.lighttravels.ng",
    image: "/assets/projects/lighttravels-homepage.jpg",
    alt: "Light Travels homepage for flights, visas and tours",
    width: 1348,
    height: 673,
  },
  {
    sector: "Sports publishing",
    kind: "Own product",
    name: "BetGenius",
    summary:
      "A football analysis and predictions platform with data pipelines, scheduled generation and content-rich discovery pages.",
    href: "https://betgenius.ng",
    image: "/assets/projects/betgenius-homepage.jpg",
    alt: "BetGenius football predictions homepage",
    width: 1348,
    height: 926,
  },
  {
    sector: "Faith publishing",
    kind: "Own product",
    name: "CredoCatholica",
    summary:
      "A structured Catholic reference and daily liturgical platform, rebuilt on a fast modern stack without losing its search foundations.",
    href: "https://credocatholica.com",
    image: "/assets/projects/credocatholica-homepage.jpg",
    alt: "CredoCatholica daily liturgical companion homepage",
    width: 1348,
    height: 673,
  },
  {
    sector: "Education registration",
    kind: "Client work",
    name: "IJMB.ng",
    summary:
      "An A-level registration platform with search-led content architecture and a clear registration journey into 200 level.",
    href: "https://ijmb.ng",
    image: "/assets/projects/ijmb-homepage.jpg",
    alt: "IJMB.ng A-level registration homepage",
    width: 1348,
    height: 673,
  },
  {
    sector: "Agro-allied and export",
    kind: "Client work",
    name: "OYENWEN Services",
    summary:
      "A food-processing and agro-export company site presenting products, facilities and logistics from Nigerian farms to global markets.",
    href: "https://www.oyservices.com.ng",
    image: "/assets/projects/oyservices-homepage.jpg",
    alt: "OYENWEN Services agro-allied and export homepage",
    width: 1348,
    height: 673,
  },
  {
    sector: "Education consultancy",
    kind: "Client work",
    name: "MT 6V33 Educational Hub",
    summary:
      "An admissions, scholarships and study-abroad consultancy site guiding students toward universities at home and abroad.",
    href: "https://www.matthew633edu.com.ng",
    image: "/assets/projects/mt6v33-homepage.jpg",
    alt: "MT 6V33 Educational Hub admissions and study-abroad homepage",
    width: 1348,
    height: 673,
  },
];

export default function Page() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <span className="crumb">Selected work</span>
          <h1>
            Products designed around <span className="accent">real problems.</span>
          </h1>
          <p>
            Platforms we built and operate, alongside client websites and stores — product
            strategy, interface design, development and operational thinking across education,
            commerce, recruitment, travel and publishing.
          </p>
        </div>
      </section>
      <section className="section soft">
        <div className="wrap grid2">
          {projects.map((project) => (
            <article className="case" key={project.name}>
              <Image
                className="caseShot"
                src={project.image}
                alt={project.alt}
                width={project.width}
                height={project.height}
                sizes="(max-width: 900px) 100vw, 50vw"
              />
              <div className="caseBody">
                <small>
                  {project.sector.toUpperCase()} · {project.kind.toUpperCase()}
                </small>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
                <a href={project.href} target="_blank" rel="noopener">
                  Visit project ↗
                </a>
              </div>
            </article>
          ))}
          <article className="case pending">
            <div className="pendingArt">Next.</div>
            <div className="caseBody">
              <small>YOUR PROJECT</small>
              <h3>Built around your problem</h3>
              <p>
                A website, store or platform designed for how your customers actually behave —
                and how your team actually works.
              </p>
              <Link href="/contact/">Start a project ↗</Link>
            </div>
          </article>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
