import Image from "next/image";
import Link from "next/link";
import PageShell, { Block } from "@/components/pfs-connect/PageShell";
import Stepper from "@/components/pfs-connect/Stepper";
import ResponsiveTable from "@/components/pfs-connect/ResponsiveTable";
import { fit, images, promise } from "@/data/pfsConnect";
import { infoMetadata } from "@/lib/pfsMeta";

const path = "/pfs-connect/how-it-works";
export const metadata = infoMetadata({
  title: "How Working With PFS Connect Goes: Discover to Optimize",
  description:
    "Every PFS Connect engagement follows seven steps: discover, assess, recommend, implement, train, support, and optimize. See what to expect at each stage.",
  path,
});

export default function HowItWorksPage() {
  return (
    <PageShell
      title="How working with us goes"
      path={path}
      intro="Every PFS Connect engagement follows the same seven steps, so you always know what happens next."
      ctaSource="pfs-connect-how-it-works-cta"
    >
      <Block title="The seven steps">
        <Stepper />
      </Block>

      <Block title="How we work with you">
        <p>{promise.approach}</p>
        <ul className="grid sm:grid-cols-2 gap-4 not-prose">
          {promise.differentiators.map((d) => (
            <li key={d.title} className="rounded-2xl bg-white border border-pfs-border-light p-5">
              <p className="font-display font-bold text-pfs-text-dark">{d.title}</p>
              <p className="text-sm mt-1">{d.body}</p>
            </li>
          ))}
        </ul>
        <p className="font-display font-semibold text-pfs-primary">{promise.signoff}</p>
        <Image
          src={images.approach.src}
          alt={images.approach.alt}
          width={images.approach.width}
          height={images.approach.height}
          loading="lazy"
          sizes="(min-width: 896px) 640px, 100vw"
          className="rounded-2xl border border-pfs-border-light w-full h-auto max-w-[640px]"
        />
      </Block>

      <Block title="How PFS Connect fits with Paige Financial Services">
        <p className="font-medium text-pfs-text-dark">{fit.answer}</p>
        <ResponsiveTable table={fit.table} />
        <p>{fit.note}</p>
        {/* TODO(PFS): link each row to its Paige Financial Services page once those URLs exist on this site. */}
        <p>
          Related on this site:{" "}
          <Link href="/services/quickbooks" className="text-pfs-primary underline">QuickBooks integration apps</Link> and{" "}
          <Link href="/services/software-solutions" className="text-pfs-primary underline">business software solutions and implementation</Link>.
        </p>
      </Block>
    </PageShell>
  );
}
