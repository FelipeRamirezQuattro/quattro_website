import { faq as allFaq } from "@/data/pfsConnect";

// Native <details>/<summary>: collapsed answers are still in the HTML.
export default function Faq({ items = allFaq }: { items?: { q: string; a: string }[] }) {
  return (
    <div className="space-y-3">
      {items.map(({ q, a }) => (
        <details
          key={q}
          className="group rounded-xl bg-white border border-pfs-border-light open:shadow-md"
        >
          <summary className="cursor-pointer list-none flex items-start justify-between gap-4 p-5 font-display font-semibold text-pfs-text-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-pfs-primary rounded-xl [&::-webkit-details-marker]:hidden">
            <span>{q}</span>
            <span
              aria-hidden="true"
              className="pc-motion mt-1 text-pfs-primary transition-transform group-open:rotate-45 text-xl leading-none"
            >
              +
            </span>
          </summary>
          <p className="px-5 pb-5 font-body text-pfs-text-muted leading-relaxed">{a}</p>
        </details>
      ))}
    </div>
  );
}
