import Image from "next/image";
import AnimatedSection, { AnimatedItem } from "@/components/ui/AnimatedSection";
import CTABanner from "@/components/sections/CTABanner";
import { CheckCircle2 } from "lucide-react";
import type { Service } from "@/types";
import type React from "react";

const miniProcess = [
  {
    step: "01",
    title: "Discovery",
    desc: "We map your requirements, constraints, and goals in a focused kick-off session.",
  },
  {
    step: "02",
    title: "Delivery",
    desc: "Our team builds, tests, and iterates with you at every checkpoint.",
  },
  {
    step: "03",
    title: "Partnership",
    desc: "We provide ongoing support and enhancements as your business evolves.",
  },
];

interface Props {
  service: Service;
  Icon: React.ElementType;
  source: string;
  /** Optional cross-link shown under the hero description. */
  callout?: { text: string; href: string; label: string };
}

export default function ServicePageContent({ service, Icon, source, callout }: Props) {
  return (
    <>
      {/* ── Hero ───────────────────────────────────────────────────── */}
      <section className="relative py-28 lg:py-36 bg-pfs-surface-dark overflow-hidden">
        <div className="absolute inset-0 gradient-mesh opacity-30 pointer-events-none" />
        <div className="absolute inset-0 grid-overlay opacity-15 pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div
            className={`grid grid-cols-1 ${service.heroImage ? "lg:grid-cols-2 lg:gap-12" : ""} items-center`}
          >
            <AnimatedSection>
              <AnimatedItem>
                {/* Icon */}
                <div
                  className="w-16 h-16 rounded-2xl bg-pfs-primary/20 flex items-center justify-center mb-8
                                border border-pfs-primary/40"
                >
                  <Icon size={30} className="text-pfs-accent" />
                </div>
              </AnimatedItem>
              <AnimatedItem>
                <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-6">
                  {service.title}
                </h1>
              </AnimatedItem>
              <AnimatedItem>
                <p className="font-body text-pfs-text-secondary text-lg sm:text-xl max-w-2xl">
                  {service.description}
                </p>
              </AnimatedItem>
              {callout && (
                <AnimatedItem>
                  <p className="font-body text-pfs-text-secondary mt-6">
                    {callout.text}{" "}
                    <a href={callout.href} className="text-pfs-accent underline">
                      {callout.label}
                    </a>
                  </p>
                </AnimatedItem>
              )}
            </AnimatedSection>

            {service.heroImage && (
              <AnimatedSection direction="right" className="mt-10 lg:mt-0">
                <AnimatedItem direction="right">
                  <div
                    className={`relative h-64 sm:h-80 lg:h-96 rounded-2xl border border-pfs-border-dark overflow-hidden ${
                      service.heroImageFit === "contain"
                        ? "bg-pfs-surface-dark p-8"
                        : ""
                    }`}
                  >
                    <Image
                      src={service.heroImage}
                      alt={service.title}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className={
                        service.heroImageFit === "contain"
                          ? "object-contain"
                          : "object-cover"
                      }
                      priority
                    />
                    {service.heroImageFit !== "contain" && (
                      <div className="absolute inset-0 bg-gradient-to-t from-pfs-surface-dark/40 to-transparent" />
                    )}
                  </div>
                </AnimatedItem>
              </AnimatedSection>
            )}
          </div>
        </div>
      </section>

      {/* ── Features ───────────────────────────────────────────────── */}
      <section className="py-24 bg-pfs-surface-mid">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-12">
            <AnimatedItem>
              <p className="font-mono text-pfs-accent text-sm tracking-widest uppercase mb-3">
                What&#39;s Included
              </p>
            </AnimatedItem>
            <AnimatedItem>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
                Everything You Need to Succeed
              </h2>
            </AnimatedItem>
          </AnimatedSection>

          <AnimatedSection
            stagger
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {service.features.map((feature) => (
              <AnimatedItem key={feature}>
                <div
                  className="flex items-start gap-4 p-5 rounded-xl bg-pfs-surface-dark border border-pfs-border-dark
                                hover:border-pfs-primary/40 transition-colors"
                >
                  <CheckCircle2
                    size={20}
                    className="text-pfs-accent shrink-0 mt-0.5"
                  />
                  <span className="font-body text-pfs-text-secondary leading-relaxed">
                    {feature}
                  </span>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* ── Mini-process ───────────────────────────────────────────── */}
      <section className="py-24 bg-pfs-surface-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-14">
            <AnimatedItem>
              <p className="font-mono text-pfs-primary text-sm tracking-widest uppercase mb-3">
                How It Works
              </p>
            </AnimatedItem>
            <AnimatedItem>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-pfs-text-dark">
                Our 3-Step Engagement
              </h2>
            </AnimatedItem>
          </AnimatedSection>

          <AnimatedSection
            stagger
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {miniProcess.map((step, i) => (
              <AnimatedItem key={step.step}>
                <div className="relative p-7 rounded-2xl bg-white border border-pfs-border-light hover:shadow-lg transition-all">
                  {/* Connector line */}
                  {i < miniProcess.length - 1 && (
                    <div
                      className="hidden md:block absolute top-7 left-[calc(100%+1px)] w-8 h-0.5
                                    bg-gradient-to-r from-pfs-primary/40 to-transparent z-10"
                    />
                  )}
                  <span className="font-mono font-bold text-4xl text-pfs-primary/70 block mb-4">
                    {step.step}
                  </span>
                  <h3 className="font-display font-bold text-xl text-pfs-text-dark mb-3">
                    {step.title}
                  </h3>
                  <p className="font-body text-pfs-text-muted leading-relaxed text-sm">
                    {step.desc}
                  </p>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────────── */}
      <CTABanner source={source} />
    </>
  );
}
