import { steps } from "@/data/pfsConnect";

// Seven-step sequence as an ordered list (semantic, works without JS/CSS).
export default function Stepper() {
  return (
    <ol className="relative space-y-6 before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-px before:bg-pfs-primary/25 lg:before:hidden lg:grid lg:grid-cols-2 lg:gap-6 lg:space-y-0">
      {steps.map((s) => (
        <li key={s.n} className="relative pl-14 lg:pl-0">
          <div className="lg:flex lg:gap-4 lg:h-full lg:rounded-2xl lg:bg-white lg:border lg:border-pfs-border-light lg:p-6">
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 lg:static lg:shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-pfs-primary text-white font-display font-bold text-sm"
            >
              {s.n}
            </span>
            <div>
              <h3 className="font-display font-bold text-xl text-pfs-text-dark">
                <span className="sr-only">Step {s.n}: </span>
                {s.title}
              </h3>
              <p className="font-body font-medium text-pfs-primary mt-1">{s.summary}</p>
              <p className="font-body text-pfs-text-muted mt-2">{s.body}</p>
              {s.list.length > 0 && (
                <ul className="mt-2 list-disc pl-5 text-pfs-text-muted font-body space-y-1">
                  {s.list.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
