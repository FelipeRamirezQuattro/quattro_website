import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CTABanner from "@/components/sections/CTABanner";
import ServiceDetail from "@/components/pfs-connect/ServiceDetail";
import JsonLd from "@/components/pfs-connect/JsonLd";
import { PFS_PATH, services } from "@/data/pfsConnect";
import { breadcrumbSchema, serviceSchema } from "@/lib/pfsSchema";

type Params = { slug: string };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  const path = `${PFS_PATH}/${s.slug}`;
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: path },
    openGraph: { type: "website", title: `${s.metaTitle} | PFS Connect`, description: s.metaDescription, url: path, siteName: "PFS Connect" },
    twitter: { card: "summary_large_image", title: `${s.metaTitle} | PFS Connect`, description: s.metaDescription },
  };
}

export default async function PfsConnectServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== s.slug);

  return (
    <>
      <JsonLd data={serviceSchema(s)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "PFS Connect", path: PFS_PATH },
          { name: s.title, path: `${PFS_PATH}/${s.slug}` },
        ])}
      />

      <section className="relative bg-pfs-surface-dark overflow-hidden py-16 sm:py-24">
        <div className="absolute inset-0 gradient-mesh opacity-30 pointer-events-none" />
        <div className="absolute inset-0 grid-overlay opacity-15 pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="font-body text-sm text-pfs-text-secondary mb-6">
            <ol className="flex flex-wrap gap-2">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href={PFS_PATH} className="hover:text-white">PFS Connect</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">{s.title}</li>
            </ol>
          </nav>
          <p className="font-body font-semibold text-pfs-accent text-sm mb-3">
            PFS Connect {s.num}
          </p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-white leading-tight">
            {s.title}
          </h1>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-pfs-surface-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ServiceDetail service={s} mode="page" />

          <h2 className="font-display font-bold text-2xl text-pfs-text-dark mt-16 mb-4">
            Other PFS Connect services
          </h2>
          <ul className="grid sm:grid-cols-2 gap-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`${PFS_PATH}/${o.slug}`}
                  className="block rounded-xl bg-white border border-pfs-border-light p-4 hover:border-pfs-primary/50 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-pfs-primary"
                >
                  <span className="font-display font-bold text-pfs-text-dark">{o.title}</span>
                  <span className="block font-body text-sm text-pfs-text-muted mt-1">&ldquo;{o.quote}&rdquo;</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTABanner
        source={`pfs-connect-${s.slug}-cta`}
        eyebrow="PFS Connect"
        title="Let's make your systems work better for you."
        body="Tell us what isn't working and we'll help you find the right next step."
      />
    </>
  );
}
