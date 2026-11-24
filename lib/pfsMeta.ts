import type { Metadata } from "next";

export function infoMetadata(o: { title: string; description: string; path: string }): Metadata {
  return {
    title: o.title,
    description: o.description,
    alternates: { canonical: o.path },
    openGraph: { type: "website", title: `${o.title} | PFS Connect`, description: o.description, url: o.path, siteName: "PFS Connect" },
    twitter: { card: "summary_large_image", title: `${o.title} | PFS Connect`, description: o.description },
  };
}
