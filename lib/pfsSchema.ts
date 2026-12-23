import { ORG_NAME, SITE_URL } from "@/lib/site";
import { pfs, primaryPhone } from "@/data/contact";
import { PFS_PATH, faq, hero, services, type ServiceDetailData } from "@/data/pfsConnect";

const provider = {
  "@type": "Organization",
  name: ORG_NAME,
  url: pfs.site,
  email: pfs.email,
  telephone: primaryPhone.tel,
  address: pfs.addresses.map((a) => ({
    "@type": "PostalAddress",
    streetAddress: a.street,
    addressLocality: a.city,
    addressRegion: a.region,
    postalCode: a.postalCode,
    addressCountry: "US",
  })),
};
const abs = (path: string) => `${SITE_URL}${path}`;

const offering = (s: ServiceDetailData) => ({
  "@type": "Service",
  name: `PFS Connect: ${s.title}`,
  description: s.answer,
  url: abs(`${PFS_PATH}/${s.slug}`),
  provider,
});

export function hubServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "PFS Connect",
    serviceType:
      "Business software selection, implementation, migration, integration, training and support",
    description: hero.definition,
    url: abs(PFS_PATH),
    provider,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "PFS Connect services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: offering(s),
      })),
    },
  };
}

export function serviceSchema(s: ServiceDetailData) {
  return {
    "@context": "https://schema.org",
    ...offering(s),
    serviceType: s.title,
    isPartOf: { "@type": "Service", name: "PFS Connect", url: abs(PFS_PATH) },
  };
}

// Built from the exact same array that renders the visible FAQ.
export function faqSchema(items: { q: string; a: string }[] = faq) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}
