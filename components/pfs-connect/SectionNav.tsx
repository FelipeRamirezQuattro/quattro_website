"use client";

import { useEffect, useState } from "react";

interface Item {
  id: string;
  label: string;
}

// Sticky in-page navigation. Plain anchor links work without JS; the
// observer only highlights the section currently in view.
export default function SectionNav({ items }: { items: Item[] }) {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const els = items
      .map((i) => document.getElementById(i.id))
      .filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav
      aria-label="On this page"
      className="sticky top-16 z-30 bg-pfs-surface-dark/95 backdrop-blur border-b border-pfs-border-dark"
    >
      <ul className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-1 overflow-x-auto py-2 text-sm font-body">
        {items.map((i) => (
          <li key={i.id} className="shrink-0">
            <a
              href={`#${i.id}`}
              aria-current={active === i.id ? "true" : undefined}
              className={`pc-motion block px-3 py-1.5 rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-pfs-accent ${
                active === i.id
                  ? "bg-pfs-primary/30 text-white"
                  : "text-pfs-text-secondary hover:text-white"
              }`}
            >
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
