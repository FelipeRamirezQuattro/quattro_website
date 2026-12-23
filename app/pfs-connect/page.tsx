import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CTABanner from "@/components/sections/CTABanner";
import SectionNav from "@/components/pfs-connect/SectionNav";
import Faq from "@/components/pfs-connect/Faq";
import JsonLd from "@/components/pfs-connect/JsonLd";
import {
  PFS_PATH,
  closing,
  hero,
  hubFaq,
  images,
  pricing,
  promise,
  sectionNav,
  serviceBlurbs,
  services,
  steps,
  whatWeDo,
} from "@/data/pfsConnect";
import { breadcrumbSchema, faqSchema, hubServiceSchema } from "@/lib/pfsSchema";

const description =
  "PFS Connect helps you choose, implement, connect and migrate your business software, including QuickBooks Online and QuickBooks Desktop, and trains your team to use it.";

export const metadata: Metadata = {
  title: { absolute: "PFS Connect: QuickBooks Migration, Integration & Software Implementation" },
  description,
  alternates: { canonical: PFS_PATH },
  openGraph: {
    type: "website",
    title: "PFS Connect: The Right Tools. Connected. Supported.",
    description,
    url: PFS_PATH,
    siteName: "PFS Connect",
  },
  twitter: {
    card: "summary_large_image",
    title: "PFS Connect: The Right Tools. Connected. Supported.",
    description,
  },
};

const h2 = "font-display font-bold text-3xl sm:text-4xl text-pfs-text-dark";
const lead = "font-body text-lg text-pfs-text-muted max-w-2xl mt-3 leading-relaxed";
const wrap = "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8";
const more =
  "inline-flex items-center gap-1.5 font-body font-semibold text-pfs-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-pfs-primary";

export default function PfsConnectPage() {
  return (
    <>
      <JsonLd data={hubServiceSchema()} />
      <JsonLd data={faqSchema(hubFaq)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "PFS Connect", path: PFS_PATH },
        ])}
      />

      {/* Hero */}
      <section className="relative bg-pfs-surface-dark overflow-hidden py-16 sm:py-24">
        <div className="absolute inset-0 gradient-mesh opacity-30 pointer-events-none" />
        <div className="absolute inset-0 grid-overlay opacity-15 pointer-events-none" />
        <div className={`${wrap} relative grid lg:grid-cols-2 gap-10 lg:gap-14 items-center`}>
          <div>
            <p className="font-body font-semibold text-pfs-accent mb-4">
              A service of Paige Financial Services
            </p>
            <h1 className="font-display font-bold text-5xl sm:text-6xl text-white leading-tight">
              {hero.name}
            </h1>
            <p className="font-display font-semibold text-2xl sm:text-3xl text-pfs-accent mt-3">
              {hero.tagline}
            </p>
            <p className="font-body text-lg text-pfs-text-primary mt-6 leading-relaxed">
              {hero.definition}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-pfs-primary text-white font-body font-semibold hover:bg-pfs-primary-dark transition-colors pc-motion focus-visible:outline focus-visible:outline-2 focus-visible:outline-pfs-accent focus-visible:outline-offset-2"
              >
                {hero.cta} <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a
                href="#services"
                className="inline-flex items-center px-6 py-3 rounded-xl border border-pfs-border-dark text-pfs-text-primary font-body font-semibold hover:border-pfs-accent transition-colors pc-motion focus-visible:outline focus-visible:outline-2 focus-visible:outline-pfs-accent"
              >
                {hero.secondaryCta}
              </a>
            </div>
          </div>
          <div className="max-w-[640px] w-full justify-self-center lg:justify-self-end">
            <Image
              src={images.hero.src}
              alt={images.hero.alt}
              width={images.hero.width}
              height={images.hero.height}
              priority
              fetchPriority="high"
              sizes="(min-width: 1024px) 560px, (min-width: 640px) 640px, 100vw"
              className="rounded-2xl border border-pfs-border-dark w-full h-auto"
            />
          </div>
        </div>
      </section>

      <SectionNav items={sectionNav} />

      {/* What we do */}
      <section id="promise" className="pc-anchor py-16 sm:py-20 bg-pfs-surface-light">
        <div className={wrap}>
          <h2 className={h2}>{promise.title}</h2>
          <p className={lead}>{promise.answer}</p>
          <ul className="mt-8 grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {whatWeDo.map((w) => (
              <li key={w.title} className="rounded-2xl bg-white border border-pfs-border-light p-5">
                <p className="font-display font-bold text-pfs-text-dark">{w.title}</p>
                <p className="font-body text-pfs-text-muted text-sm mt-2 leading-relaxed">{w.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Six services -> one page each */}
      <section id="services" className="pc-anchor py-16 sm:py-20 bg-pfs-surface-dark">
        <div className={wrap}>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            Six ways we can help
          </h2>
          <p className="font-body text-lg text-pfs-text-secondary max-w-2xl mt-3">
            Pick what you need today. Each service has its own page with the full detail.
          </p>
          <ul className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s) => (
              <li key={s.slug} id={s.anchor} className="pc-anchor">
                <Link
                  href={`${PFS_PATH}/${s.slug}`}
                  className="pc-motion group flex h-full flex-col rounded-2xl bg-pfs-surface-mid border border-pfs-border-dark p-6 hover:border-pfs-accent/60 hover:-translate-y-0.5 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-pfs-accent"
                >
                  <span className="font-display font-bold text-pfs-accent">{s.num}</span>
                  <h3 className="font-display font-bold text-xl text-white mt-1">{s.title}</h3>
                  <p className="font-body text-pfs-text-secondary mt-2 flex-1 leading-relaxed">
                    {serviceBlurbs[s.slug]}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-pfs-accent font-semibold">
                    Learn more{" "}
                    <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8">
            <Link href={`${PFS_PATH}/problems-we-solve`} className="font-body font-semibold text-pfs-accent hover:underline">
              Not sure which one you need? See the problems we solve &rarr;
            </Link>
          </p>
        </div>
      </section>

      {/* How it works (summary) */}
      <section id="how-it-works" className="pc-anchor py-16 sm:py-20 bg-white">
        <div className={wrap}>
          <h2 className={h2}>How working with us goes</h2>
          <p className={lead}>Seven steps, from first conversation to ongoing improvement.</p>
          <ol className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((s) => (
              <li key={s.n} className="rounded-2xl bg-pfs-surface-light border border-pfs-border-light p-5">
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-pfs-primary text-white font-display font-bold text-sm"
                >
                  {s.n}
                </span>
                <p className="font-display font-bold text-pfs-text-dark mt-3">
                  <span className="sr-only">Step {s.n}: </span>
                  {s.title}
                </p>
                <p className="font-body text-pfs-text-muted text-sm mt-1">{s.summary}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8">
            <Link href={`${PFS_PATH}/how-it-works`} className={more}>
              See each step in detail &rarr;
            </Link>
          </p>
        </div>
      </section>

      {/* Pricing (summary) */}
      <section id="pricing" className="pc-anchor py-16 sm:py-20 bg-pfs-surface-light">
        <div className={wrap}>
          <h2 className={h2}>Simple pricing, agreed before we start</h2>
          <p className={lead}>{pricing.answer}</p>
          <ul className="mt-8 grid sm:grid-cols-3 gap-4">
            {pricing.table.rows.map(([engagement, approach]) => (
              <li key={engagement} className="rounded-2xl bg-white border border-pfs-border-light p-5">
                <p className="font-display font-bold text-pfs-text-dark">{engagement}</p>
                <p className="font-body text-pfs-primary font-semibold text-sm mt-1">{approach}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8">
            <Link href={`${PFS_PATH}/pricing`} className={more}>
              How pricing works &rarr;
            </Link>
          </p>
        </div>
      </section>

      {/* FAQ (top questions) */}
      <section id="faq" className="pc-anchor py-16 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={h2}>Common questions</h2>
          <div className="mt-8">
            <Faq items={hubFaq} />
          </div>
          <p className="mt-8">
            <Link href={`${PFS_PATH}/faq`} className={more}>
              See all questions &rarr;
            </Link>
          </p>
        </div>
      </section>

      <CTABanner source="pfs-connect-cta" eyebrow="" title={closing.title} body={closing.body} />
    </>
  );
}
