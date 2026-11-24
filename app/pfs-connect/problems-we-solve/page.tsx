import PageShell, { Block } from "@/components/pfs-connect/PageShell";
import ResponsiveTable from "@/components/pfs-connect/ResponsiveTable";
import { problemAreas, problemSolution } from "@/data/pfsConnect";
import { infoMetadata } from "@/lib/pfsMeta";

const path = "/pfs-connect/problems-we-solve";
export const metadata = infoMetadata({
  title: "Business Software Problems We Solve: QuickBooks Integrations & Automation",
  description:
    "Online sales that don't reconcile to QuickBooks, manual invoice entry, mismatched inventory records, duplicated customer data: see how PFS Connect approaches common problems.",
  path,
});

export default function ProblemsPage() {
  return (
    <PageShell
      title="Problems we solve"
      path={path}
      intro="Most of the problems we see are information stuck in one system that needs to be in another. Here is how we typically approach them."
      ctaSource="pfs-connect-problems-cta"
    >
      <Block title="Common problems and how we approach them">
        <ResponsiveTable table={problemSolution} />
      </Block>
      <Block title="Areas we cover">
        <ul className="flex flex-wrap gap-3">
          {problemAreas.map((a) => (
            <li key={a} className="px-4 py-2 rounded-full bg-white border border-pfs-border-light text-sm text-pfs-text-dark">
              {a}
            </li>
          ))}
        </ul>
      </Block>
    </PageShell>
  );
}
