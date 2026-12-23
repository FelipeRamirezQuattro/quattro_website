"use client";

import Link from "next/link";
import { useState } from "react";
import type { FormEvent } from "react";
import {
  Phone,
  Globe,
  MessageCircle,
  PlayCircle,
  Users,
  ArrowRight,
  Building2,
  Camera,
  Mail,
} from "lucide-react";
import { navItems } from "@/data/nav";
import { pfs, quattro } from "@/data/contact";
import BrandLogo from "@/components/layout/BrandLogo";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setMessage(data.message || "Subscribed! Welcome aboard.");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.error || "Something went wrong.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  };

  const quickLinks = navItems.filter((n) => !n.children);
  const serviceLinks =
    navItems.find((n) => n.label === "Services")?.children ?? [];

  return (
    <footer className="bg-pfs-surface-mid border-t border-pfs-border-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Col 1 — Brand */}
          <div>
            <Link href="/" className="inline-flex mb-4" aria-label="PFS Connect home">
              <BrandLogo />
            </Link>
            <p className="text-pfs-text-secondary text-sm leading-relaxed mb-6">
              Turning your ideas into powerful custom software solutions that
              drive your business forward.
            </p>
            <div className="flex items-center gap-3">
              {[
                {
                  href: quattro.facebook,
                  Icon: MessageCircle,
                  label: "Quattro Software on Facebook",
                },
                {
                  href: quattro.youtube,
                  Icon: PlayCircle,
                  label: "Quattro Software on YouTube",
                },
                {
                  href: quattro.linkedin,
                  Icon: Users,
                  label: "Quattro Software on LinkedIn",
                },
                {
                  href: pfs.linkedin,
                  Icon: Building2,
                  label: "Paige Financial Services on LinkedIn",
                },
                {
                  href: pfs.instagram,
                  Icon: Camera,
                  label: "Paige Financial Services on Instagram",
                },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-8 h-8 rounded-lg bg-pfs-surface-dark border border-pfs-border-dark flex items-center justify-center text-pfs-text-secondary hover:text-pfs-accent hover:border-pfs-accent/50 transition-all"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
            <p className="text-pfs-text-secondary text-xs mt-6 opacity-80">
              © {new Date().getFullYear()} PFS Connect. All rights
              reserved.
            </p>
          </div>

          {/* Col 2 — Links */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="font-display font-semibold text-white text-sm mb-4 uppercase tracking-wider">
                Pages
              </h4>
              <ul className="space-y-2">
                {quickLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-pfs-text-secondary text-sm hover:text-pfs-accent transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/work-with-us"
                    className="text-pfs-text-secondary text-sm hover:text-pfs-accent transition-colors"
                  >
                    Work With Us
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-display font-semibold text-white text-sm mb-4 uppercase tracking-wider">
                Services
              </h4>
              <ul className="space-y-2">
                {serviceLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-pfs-text-secondary text-sm hover:text-pfs-accent transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Col 3 — Contact + Newsletter */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm mb-4 uppercase tracking-wider">
              Contact
            </h4>
            <div className="space-y-3 mb-8">
              {pfs.phones.slice(0, 2).map((ph) => (
                <a
                  key={ph.tel}
                  href={`tel:${ph.tel}`}
                  className="flex items-center gap-2 text-pfs-text-secondary text-sm hover:text-pfs-accent transition-colors"
                >
                  <Phone size={14} /> {ph.display}
                  <span className="opacity-80">· {ph.label}</span>
                </a>
              ))}
              <a
                href={`tel:${quattro.phone.tel}`}
                className="flex items-center gap-2 text-pfs-text-secondary text-sm hover:text-pfs-accent transition-colors"
              >
                <Phone size={14} /> {quattro.phone.display}
                <span className="opacity-80">· {quattro.phone.label}</span>
              </a>
              <a
                href={`mailto:${pfs.email}`}
                className="flex items-center gap-2 text-pfs-text-secondary text-sm hover:text-pfs-accent transition-colors"
              >
                <Mail size={14} /> {pfs.email}
              </a>
              <a
                href={quattro.support}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-pfs-text-secondary text-sm hover:text-pfs-accent transition-colors"
              >
                <Globe size={14} /> support.quattroapps.app
              </a>
            </div>

            <h4 className="font-display font-semibold text-white text-sm mb-3 uppercase tracking-wider">
              Newsletter
            </h4>
            <p className="text-pfs-text-secondary text-xs mb-3">
              Stay ahead of the tech curve. No spam, ever.
            </p>
            {status === "success" ? (
              <p className="text-pfs-success-dark text-sm">{message}</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="flex-1 min-w-0 px-3 py-2 text-sm bg-pfs-surface-dark border border-pfs-border-dark rounded-lg text-white placeholder-pfs-text-secondary/50 focus:outline-none focus:border-pfs-primary transition-colors"
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  aria-label="Subscribe"
                  className="px-3 py-2 bg-pfs-primary hover:bg-pfs-primary-dark text-white rounded-lg transition-colors disabled:opacity-60 shrink-0"
                >
                  <ArrowRight size={16} />
                </button>
              </form>
            )}
            {status === "error" && (
              <p className="text-pfs-error-dark text-xs mt-2">{message}</p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-pfs-border-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-pfs-text-secondary/80">
          <span>
            © {new Date().getFullYear()} PFS Connect. All rights reserved.
          </span>
          <div className="flex gap-4">
            <Link
              href="/privacy"
              className="hover:text-pfs-accent transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-pfs-accent transition-colors"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
