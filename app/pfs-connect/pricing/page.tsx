import PageShell, { Block } from "@/components/pfs-connect/PageShell";
import ResponsiveTable from "@/components/pfs-connect/ResponsiveTable";
import { pricing } from "@/data/pfsConnect";
import { infoMetadata } from "@/lib/pfsMeta";

const path = "/pfs-connect/pricing";
export const metadata = infoMetadata({
  title: "How PFS Connect Engagements Are Priced",
  description:
    "Software assessments and implementations are fixed-fee; ongoing help is a monthly plan or prepaid hours. Larger projects start with a paid discovery phase.",
  path,
});

export default function PricingPage() {
  return (
    <PageShell
      title="How engagements are priced"
      path={path}
      intro={pricing.answer}
      ctaSource="pfs-connect-pricing-cta"
    >
      <Block title="Three types of engagement">
        <ResponsiveTable table={pricing.table} />
      </Block>
      <Block title="Good to know">
        <ul className="space-y-3 list-disc pl-5">
          {pricing.notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </Block>
    </PageShell>
  );
}
