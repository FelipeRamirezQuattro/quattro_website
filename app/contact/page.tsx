import type { Metadata } from "next";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Users,
  PlayCircle,
  Building2,
  Camera,
} from "lucide-react";
import { mapsUrl, pfs, quattro } from "@/data/contact";
import ContactForm from "@/components/sections/ContactForm";
import AnimatedSection, { AnimatedItem } from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with PFS Connect for AI solutions, custom software development, website design, QuickBooks integrations, Microsoft Power Apps, and staffing solutions.",
};

const contactItems = [
  ...pfs.phones.map((p) => ({
    icon: Phone,
    label: `Phone · ${p.label}`,
    value: p.display,
    href: `tel:${p.tel}`,
  })),
  {
    icon: Phone,
    label: `Phone · ${quattro.phone.label}`,
    value: quattro.phone.display,
    href: `tel:${quattro.phone.tel}`,
  },
  {
    icon: Mail,
    label: "Email · Paige Financial Services",
    value: pfs.email,
    href: `mailto:${pfs.email}`,
  },
  {
    icon: Mail,
    label: "Email · Software & technical",
    value: quattro.email,
    href: `mailto:${quattro.email}`,
  },
  ...pfs.addresses.map((a) => ({
    icon: MapPin,
    label: `${a.label} office`,
    value: `${a.street}, ${a.city}, ${a.region} ${a.postalCode}`,
    href: mapsUrl(a),
  })),
];

const socialLinks = [
  {
    icon: MessageCircle,
    label: "Quattro Software on Facebook",
    href: quattro.facebook,
  },
  {
    icon: Users,
    label: "Quattro Software on LinkedIn",
    href: quattro.linkedin,
  },
  {
    icon: Building2,
    label: "Paige Financial Services on LinkedIn",
    href: pfs.linkedin,
  },
  {
    icon: Camera,
    label: "Paige Financial Services on Instagram",
    href: pfs.instagram,
  },
  {
    icon: PlayCircle,
    label: "Quattro Software on YouTube",
    href: quattro.youtube,
  },
];

export default function ContactPage() {
  return (
    <section className="py-16 sm:py-20 bg-pfs-surface-light">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-3xl border border-pfs-border-light shadow-xl bg-white">
          {/* Left panel */}
          <div className="relative p-6 sm:p-10 lg:p-12 bg-pfs-surface-dark text-white">
            <div className="absolute inset-0 gradient-mesh opacity-20 pointer-events-none" />
            <div className="absolute inset-0 grid-overlay opacity-10 pointer-events-none" />

            <div className="relative">
              <AnimatedSection>
                <AnimatedItem>
                  <p className="font-mono text-pfs-accent text-sm tracking-widest uppercase mb-3">
                    Contact
                  </p>
                </AnimatedItem>
                <AnimatedItem>
                  <h1 className="font-display font-bold text-2xl sm:text-4xl mb-3 sm:mb-4">
                    Let&#39;s Build Something Great
                  </h1>
                </AnimatedItem>
                <AnimatedItem>
                  <p className="font-body text-sm sm:text-base text-pfs-text-secondary mb-8 sm:mb-10 max-w-md">
                    Share your goals and challenges with us. We will help you
                    map a practical path from concept to launch.
                  </p>
                </AnimatedItem>
              </AnimatedSection>

              <div className="space-y-5 mb-10">
                {contactItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex items-start gap-4 group"
                  >
                    <div
                      className="w-10 h-10 rounded-xl bg-pfs-primary/20 border border-pfs-primary/30
                                    flex items-center justify-center group-hover:bg-pfs-primary/30 transition-colors"
                    >
                      <item.icon size={18} className="text-pfs-accent" />
                    </div>
                    <div>
                      <p className="font-mono text-xs uppercase tracking-wide text-pfs-text-secondary">
                        {item.label}
                      </p>
                      <p className="font-body text-white">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full border border-pfs-border-dark bg-pfs-surface-mid
                               hover:border-pfs-accent hover:text-pfs-accent flex items-center justify-center transition-colors"
                  >
                    <social.icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right panel */}
          <div className="p-6 sm:p-10 lg:p-12 bg-pfs-surface-light">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
