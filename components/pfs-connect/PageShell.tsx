import Link from "next/link";
import CTABanner from "@/components/sections/CTABanner";
import JsonLd from "@/components/pfs-connect/JsonLd";
import { PFS_PATH } from "@/data/pfsConnect";
import { breadcrumbSchema } from "@/lib/pfsSchema";

interface Props {
  title: string;
  path: string;
  /** One or two plain-language sentences that answer the page's question. */
  intro: string;
  ctaSource: string;
  children: React.ReactNode;
}

// Shared frame for the PFS Connect detail pages: breadcrumb, one h1, a
// short answer-first intro, a readable single column, and the lead form.
export default function PageShell({ title, path, intro, ctaSource, children }: Props) {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "PFS Connect", path: PFS_PATH },
          { name: title, path },
        ])}
      />
      <section className="relative bg-pfs-surface-dark overflow-hidden py-14 sm:py-20">
        <div className="absolute inset-0 gradient-mesh opacity-30 pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="font-body text-sm text-pfs-text-secondary mb-6">
            <ol className="flex flex-wrap gap-2">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href={PFS_PATH} className="hover:text-white">PFS Connect</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">{title}</li>
            </ol>
          </nav>
          <h1 className="font-display font-bold text-3xl sm:text-5xl text-white leading-tight">{title}</h1>
          <p className="font-body text-lg sm:text-xl text-pfs-text-primary mt-5 max-w-2xl leading-relaxed">
            {intro}
          </p>
        </div>
      </section>
      <section className="py-14 sm:py-20 bg-pfs-surface-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">{children}</div>
      </section>
      <CTABanner
        source={ctaSource}
        eyebrow=""
        title="Let's make your systems work better for you."
        body="Tell us what isn't working and we'll help you find the right next step."
      />
    </>
  );
}

export function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display font-bold text-2xl sm:text-3xl text-pfs-text-dark mb-5">{title}</h2>
      <div className="space-y-4 font-body text-pfs-text-muted leading-relaxed text-[17px]">{children}</div>
    </div>
  );
}
