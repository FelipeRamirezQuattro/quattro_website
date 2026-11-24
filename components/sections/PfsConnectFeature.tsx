import Link from "next/link";
import { ArrowRight } from "lucide-react";
import HubDiagram from "@/components/pfs-connect/HubDiagram";
import { hero, services, PFS_PATH } from "@/data/pfsConnect";

// Featured block on the home page. Server component, no client JS.
export default function PfsConnectFeature() {
  return (
    <section className="py-16 sm:py-20 bg-pfs-surface-dark relative overflow-hidden">
      <div className="absolute inset-0 grid-overlay opacity-15 pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <p className="font-body font-semibold text-pfs-accent text-sm mb-3">
            Featured service
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white">
            PFS Connect
          </h2>
          <p className="font-display font-semibold text-xl sm:text-2xl text-pfs-accent mt-2">
            {hero.tagline}
          </p>
          <p className="font-body text-pfs-text-secondary text-lg mt-5 leading-relaxed">
            {hero.definition}
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`${PFS_PATH}/${s.slug}`}
                  className="inline-block px-3 py-1 rounded-full border border-pfs-border-dark text-sm text-pfs-text-primary hover:border-pfs-accent transition-colors"
                >
                  {s.short}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={PFS_PATH}
            className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-pfs-primary text-white font-body font-semibold hover:bg-pfs-primary-light transition-colors"
          >
            Explore PFS Connect <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <HubDiagram className="w-full max-w-md justify-self-center" />
      </div>
    </section>
  );
}
