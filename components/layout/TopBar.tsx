import Link from "next/link";
import {
  Phone,
  MessageCircle,
  PlayCircle,
  Users,
  ExternalLink,
  Building2,
  Camera,
} from "lucide-react";
import { pfs, primaryPhone, quattro } from "@/data/contact";

export default function TopBar() {
  return (
    <div
      className="hidden md:flex items-center justify-between px-6 py-2 text-xs tracking-widest uppercase bg-pfs-surface-mid border-b border-pfs-border-dark"
      style={{ fontFamily: "var(--font-dm-sans)" }}
    >
      {/* Left — contact + socials */}
      <div className="flex items-center gap-4 text-pfs-text-secondary">
        <a
          href={`tel:${primaryPhone.tel}`}
          className="flex items-center gap-1.5 hover:text-pfs-accent transition-colors"
        >
          <Phone size={12} />
          <span>{primaryPhone.display}</span>
        </a>

        <span className="opacity-30" aria-hidden="true">|</span>

        <div className="flex items-center gap-2">
          <a
            href={quattro.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="hover:text-pfs-accent transition-colors"
          >
            <MessageCircle size={13} />
          </a>
          <a
            href={quattro.youtube}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="hover:text-pfs-accent transition-colors"
          >
            <PlayCircle size={13} />
          </a>
          <a
            href={quattro.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Quattro Software on LinkedIn"
            className="hover:text-pfs-accent transition-colors"
          >
            <Users size={13} />
          </a>
          <a
            href={pfs.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Paige Financial Services on LinkedIn"
            className="hover:text-pfs-accent transition-colors"
          >
            <Building2 size={13} />
          </a>
          <a
            href={pfs.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Paige Financial Services on Instagram"
            className="hover:text-pfs-accent transition-colors"
          >
            <Camera size={13} />
          </a>
        </div>
      </div>

      {/* Right — CTAs */}
      <div className="flex items-center gap-3">
        <a
          href={quattro.support}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 px-3 py-1 rounded-full border border-pfs-border-dark text-pfs-text-secondary hover:border-pfs-accent hover:text-pfs-accent transition-all"
        >
          Support <ExternalLink size={10} />
        </a>
        <Link
          href="/contact"
          className="flex items-center gap-1 px-3 py-1 rounded-full bg-pfs-primary text-white hover:bg-pfs-primary-dark transition-colors"
        >
          Free Consultation →
        </Link>
      </div>
    </div>
  );
}
