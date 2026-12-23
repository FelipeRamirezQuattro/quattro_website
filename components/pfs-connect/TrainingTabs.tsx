"use client";

import { useRef, useState } from "react";

interface Cat {
  id: string;
  label: string;
  answer: string;
  items: string[];
}

// Accessible tabs. EVERY panel is rendered in the HTML (inactive ones use the
// `hidden` attribute), so crawlers read all of the copy.
export default function TrainingTabs({ categories }: { categories: Cat[] }) {
  const [active, setActive] = useState(categories[0].id);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  function onKey(e: React.KeyboardEvent, idx: number) {
    let next = idx;
    if (e.key === "ArrowRight") next = (idx + 1) % categories.length;
    else if (e.key === "ArrowLeft") next = (idx - 1 + categories.length) % categories.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = categories.length - 1;
    else return;
    e.preventDefault();
    const id = categories[next].id;
    setActive(id);
    refs.current[id]?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Training categories"
        className="flex flex-wrap gap-2 mb-4"
      >
        {categories.map((c, idx) => (
          <button
            key={c.id}
            ref={(el) => {
              refs.current[c.id] = el;
            }}
            role="tab"
            id={`tab-${c.id}`}
            aria-selected={active === c.id}
            aria-controls={`panel-${c.id}`}
            tabIndex={active === c.id ? 0 : -1}
            onClick={() => setActive(c.id)}
            onKeyDown={(e) => onKey(e, idx)}
            className={`pc-motion px-4 py-2 rounded-full text-sm font-body font-medium border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-pfs-primary ${
              active === c.id
                ? "bg-pfs-primary text-white border-pfs-primary"
                : "bg-white text-pfs-text-dark border-pfs-border-light hover:border-pfs-primary/40"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>
      {categories.map((c) => (
        <div
          key={c.id}
          role="tabpanel"
          id={`panel-${c.id}`}
          aria-labelledby={`tab-${c.id}`}
          hidden={active !== c.id}
          className="rounded-2xl bg-white border border-pfs-border-light p-6"
        >
          <p className="font-body text-pfs-text-dark font-medium mb-3">{c.answer}</p>
          <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 list-disc pl-5 text-pfs-text-muted font-body">
            {c.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
