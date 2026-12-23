"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Code2,
  Monitor,
  BarChart3,
  Bot,
  Settings2,
  Layers,
  Users,
  ArrowRight,
  Network,
} from "lucide-react";
import TiltCard from "@/components/ui/TiltCard";
import AnimatedSection, { AnimatedItem } from "@/components/ui/AnimatedSection";

const cards = [
  {
    Icon: Network,
    title: "PFS Connect",
    body: "The right tools, connected and supported: software selection, setup, migration, integration, training, and ongoing support for your business systems.",
    cta: "Explore PFS Connect",
    href: "/pfs-connect",
    glow: "color-mix(in srgb, var(--color-primary) 30%, transparent)",
  },
  {
    Icon: Bot,
    title: "AI Solutions & Automation",
    body: "Deploy practical AI across your operations with agents, workflow automation, real-time data pipelines, and consulting that maps opportunity to execution.",
    cta: "Explore AI Services",
    href: "/services/ai-solutions",
    glow: "color-mix(in srgb, var(--color-accent) 24%, transparent)",
  },
  {
    Icon: Code2,
    title: "Application Development",
    body: "Technology is amazing, but sometimes you need help getting everything to work together. That's where we come in to design an app built to solve your specific challenges.",
    cta: "View Solutions",
    href: "/services/custom-applications",
    glow: "color-mix(in srgb, var(--color-primary) 30%, transparent)",
  },
  {
    Icon: Monitor,
    title: "Modern Website Design",
    body: "Nowadays, more and more people are on the internet. Let's work together to share your company's story in a website that stands apart.",
    cta: "See Designs",
    href: "/services/website-development",
    glow: "color-mix(in srgb, var(--color-orange-dark) 18%, transparent)",
  },
  {
    Icon: BarChart3,
    title: "QuickBooks Integrations",
    body: "Using QuickBooks but need an extra function? Let us create the app and integrate straight into QuickBooks for you to improve your business' success.",
    cta: "View Specifics",
    href: "/services/quickbooks",
    glow: "color-mix(in srgb, var(--color-primary) 24%, transparent)",
  },
  {
    Icon: Settings2,
    title: "Business Software Solutions",
    body: "We help you choose, set up, and connect the right software for your business, from assessment and data migration to training and ongoing support.",
    cta: "See How We Help",
    href: "/services/software-solutions",
    glow: "color-mix(in srgb, var(--color-accent) 20%, transparent)",
  },
  {
    Icon: Layers,
    title: "Microsoft Power Apps",
    body: "Extend your Microsoft 365 ecosystem with low-code apps and automated flows that connect seamlessly with SharePoint, Teams, and the tools you already use.",
    cta: "Explore Power Apps",
    href: "/microsoft-power-apps",
    glow: "color-mix(in srgb, var(--color-orange-dark) 16%, transparent)",
  },
  {
    Icon: Users,
    title: "Staffing Solutions",
    body: "Augment your team with vetted developers, QA analysts, and IT specialists who fit into your workflows quickly and stay supported along the way.",
    cta: "Find Talent",
    href: "/it-technical-support",
    glow: "color-mix(in srgb, var(--color-primary) 32%, transparent)",
  },
];

export default function ServicesGrid() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-pfs-surface-light">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-10 sm:mb-14">
          <p className="font-mono text-pfs-primary text-sm tracking-widest uppercase mb-3">
            What We Do
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-4xl lg:text-5xl text-pfs-text-dark mb-3 sm:mb-4">
            Our Custom Technology Solutions
          </h2>
          <p className="font-body text-base sm:text-lg text-pfs-text-muted max-w-2xl mx-auto">
            From custom apps to QuickBooks integrations — we build what your
            business actually needs.
          </p>
        </AnimatedSection>

        <AnimatedSection
          stagger
          className="flex flex-wrap justify-center gap-5 sm:gap-6"
        >
          {cards.map(({ Icon, title, body, cta, href, glow }) => (
            <AnimatedItem
              key={title}
              className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)]"
            >
              <TiltCard className="h-full">
                <div
                  className="h-full flex flex-col p-8 bg-pfs-surface-mid rounded-2xl border border-pfs-border-dark card-glow transition-all duration-300 group"
                  style={{ boxShadow: `0 4px 30px rgba(0,0,0,0.3)` }}
                >
                  {/* Icon */}
                  <div
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center mb-5 sm:mb-6 transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: `linear-gradient(135deg, ${glow}, var(--color-surface-mid))`,
                      border: `1px solid ${glow}`,
                    }}
                  >
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Icon size={24} color="var(--color-accent)" />
                    </motion.div>
                  </div>

                  <h3 className="font-display font-bold text-lg sm:text-xl text-white mb-3">
                    {title}
                  </h3>
                  <p className="font-body text-pfs-text-secondary text-sm leading-relaxed flex-1 mb-6">
                    {body}
                  </p>

                  <Link
                    href={href}
                    className="inline-flex items-center gap-1.5 text-pfs-accent text-sm font-body font-medium hover:gap-3 transition-all duration-200 group/link"
                  >
                    {cta}{" "}
                    <ArrowRight
                      size={14}
                      className="transition-transform group-hover/link:translate-x-1"
                    />
                  </Link>
                </div>
              </TiltCard>
            </AnimatedItem>
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
}
