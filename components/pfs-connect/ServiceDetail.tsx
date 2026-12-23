import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import ResponsiveTable from "./ResponsiveTable";
import TrainingTabs from "./TrainingTabs";
import {
  PFS_PATH,
  migrationPhases,
  problemSolution,
  trainingCategories,
  trainingFormats,
  type ServiceDetailData,
} from "@/data/pfsConnect";

type H = "h2" | "h3" | "h4";

interface Props {
  service: ServiceDetailData;
  /** Hub: service title is h3 and sub-headings h4. Service page: title lives in the hero h1, sub-headings are h2. */
  mode: "hub" | "page";
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="grid sm:grid-cols-2 gap-3">
      {items.map((i) => (
        <li key={i} className="flex items-start gap-3 font-body text-pfs-text-muted">
          <CheckCircle2 size={18} className="text-pfs-primary shrink-0 mt-0.5" aria-hidden="true" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ServiceDetail({ service: s, mode }: Props) {
  const Title: H = "h3";
  const Sub: H = mode === "hub" ? "h4" : "h2";
  const subCls = "font-display font-bold text-xl text-pfs-text-dark mb-4";

  return (
    <article
      id={mode === "hub" ? s.anchor : undefined}
      className={mode === "hub" ? "pc-anchor rounded-3xl bg-pfs-surface-light border border-pfs-border-light p-6 sm:p-10" : ""}
    >
      <header className="mb-6">
        {mode === "hub" && (
          <>
            <p className="font-body font-semibold text-pfs-primary text-sm mb-2">
              Connect {s.num}
            </p>
            <Title className="font-display font-bold text-2xl sm:text-3xl text-pfs-text-dark">
              {s.title}
            </Title>
          </>
        )}
        <p className="font-display font-semibold text-lg sm:text-xl text-pfs-primary mt-2">
          &ldquo;{s.quote}&rdquo;
        </p>
        <p className="font-body text-pfs-text-dark text-base sm:text-lg mt-4 leading-relaxed font-medium">
          {s.answer}
        </p>
      </header>

      <div className="space-y-4 font-body text-pfs-text-muted leading-relaxed mb-8 max-w-3xl">
        {s.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      {/* Included / list block */}
      {s.slug === "training" ? (
        <div className="mb-8">
          <Sub className={subCls}>{s.includedHeading}</Sub>
          <TrainingTabs categories={trainingCategories} />
        </div>
      ) : s.slug === "integration-automation" ? null : (
        <div className="mb-8">
          <Sub className={subCls}>{s.includedHeading}</Sub>
          <CheckList items={s.included} />
        </div>
      )}

      {/* Service-specific blocks */}
      {s.slug === "migration" && (
        <div className="mb-8">
          <Sub className={subCls}>{s.exampleTitle}</Sub>
          <p className="font-body text-pfs-text-muted mb-4">{s.example.paragraphs[0]}</p>
          <ResponsiveTable table={migrationPhases} />
        </div>
      )}

      {s.slug === "training" && (
        <div className="mb-8">
          <Sub className={subCls}>{s.exampleTitle}</Sub>
          <ResponsiveTable table={trainingFormats} />
        </div>
      )}

      {s.slug === "integration-automation" && (
        <>
          <div className="mb-8">
            <Sub className={subCls}>{s.exampleTitle}</Sub>
            <ResponsiveTable table={problemSolution} />
          </div>
          <div className="mb-8">
            <Sub className={subCls}>{s.includedHeading}</Sub>
            <ol className="list-decimal pl-6 space-y-2 font-body text-pfs-text-muted marker:font-semibold marker:text-pfs-primary">
              {s.included.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ol>
          </div>
        </>
      )}

      {/* Worked example (services 1, 2) / packaging (6) */}
      {["software-solutions", "setup-implementation", "ongoing-support"].includes(s.slug) && (
        <div className="mb-8 rounded-2xl bg-white border border-pfs-border-light p-6">
          <Sub className={subCls}>{s.exampleTitle}</Sub>
          <div className="space-y-3 font-body text-pfs-text-muted">
            {s.example.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {s.example.listIntro && <p>{s.example.listIntro}</p>}
            {s.example.orderedList && (
              <ol className="list-decimal pl-6 space-y-1 marker:font-semibold marker:text-pfs-primary">
                {s.example.orderedList.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ol>
            )}
            {s.example.closing && <p className="font-medium text-pfs-text-dark">{s.example.closing}</p>}
          </div>
        </div>
      )}

      {s.caveat && (
        <p className="font-body text-sm text-pfs-text-muted border-l-4 border-pfs-primary/40 pl-4 py-1 mb-6">
          {s.caveat}
        </p>
      )}

      {mode === "hub" ? (
        <Link
          href={`${PFS_PATH}/${s.slug}`}
          className="inline-flex items-center gap-1.5 font-body font-medium text-pfs-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-pfs-primary"
        >
          More about {s.title.toLowerCase()} &rarr;
        </Link>
      ) : (
        <Link
          href={PFS_PATH}
          className="inline-flex items-center gap-1.5 font-body font-medium text-pfs-primary hover:underline"
        >
          &larr; Back to all PFS Connect services
        </Link>
      )}
    </article>
  );
}
