import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { PFS_PATH, infoPages, services } from "@/data/pfsConnect";

// TODO(PFS): blog posts come from MySQL and are not listed here yet.
const staticPaths = [
  "/",
  "/about",
  "/contact",
  "/how-we-work",
  "/services/ai-solutions",
  "/services/custom-applications",
  "/services/website-development",
  "/services/quickbooks",
  "/services/software-solutions",
  "/microsoft-power-apps",
  "/it-technical-support",
  "/showcase",
  "/blog",
  "/work-with-us",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const pfs = [
    PFS_PATH,
    ...services.map((s) => `${PFS_PATH}/${s.slug}`),
    ...infoPages.map((p) => `${PFS_PATH}/${p.slug}`),
  ];
  return [...pfs, ...staticPaths].map((p) => ({
    url: `${SITE_URL}${p}`,
    changeFrequency: "monthly" as const,
    priority: p === PFS_PATH ? 0.9 : p === "/" ? 1 : 0.6,
  }));
}
