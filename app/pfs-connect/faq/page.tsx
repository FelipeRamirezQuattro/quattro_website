import PageShell from "@/components/pfs-connect/PageShell";
import Faq from "@/components/pfs-connect/Faq";
import JsonLd from "@/components/pfs-connect/JsonLd";
import { faq } from "@/data/pfsConnect";
import { faqSchema } from "@/lib/pfsSchema";
import { infoMetadata } from "@/lib/pfsMeta";

const path = "/pfs-connect/faq";
export const metadata = infoMetadata({
  title: "PFS Connect FAQ: QuickBooks Upgrades, Migration, Training & Pricing",
  description:
    "Answers to common questions: do I need to upgrade QuickBooks Online Plus, how migration works, whether we train your staff, how projects are priced, and more.",
  path,
});

export default function FaqPage() {
  return (
    <PageShell
      title="Frequently asked questions"
      path={path}
      intro={`Straight answers to the ${faq.length} questions we hear most.`}
      ctaSource="pfs-connect-faq-cta"
    >
      <JsonLd data={faqSchema()} />
      <Faq />
    </PageShell>
  );
}
