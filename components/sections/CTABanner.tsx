import AnimatedSection from "@/components/ui/AnimatedSection";
import LeadCaptureForm from "@/components/sections/LeadCaptureForm";

interface CTABannerProps {
  source?: string;
  eyebrow?: string;
  title?: string;
  body?: string;
}

export default function CTABanner({
  source = "cta",
  eyebrow = "Let's Build Together",
  title = "Have a project you'd like to talk about?",
  body = "Tell us about it — free consultation, no commitment.",
}: CTABannerProps) {
  return (
    <section className="py-16 sm:py-20 relative overflow-hidden">
      {/* Gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, var(--color-primary-dark) 0%, var(--color-primary) 58%, var(--color-surface-mid) 100%)",
          backgroundSize: "300% 300%",
        }}
      />

      {/* Animated border glow */}
      <div className="absolute inset-x-0 top-0 h-px shimmer-border" />
      <div className="absolute inset-x-0 bottom-0 h-px shimmer-border" />

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-overlay opacity-20 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <AnimatedSection>
          {eyebrow && (
            <p className="font-mono text-pfs-accent text-sm tracking-widest uppercase mb-3">
              {eyebrow}
            </p>
          )}
          <h2 className="font-display font-bold text-2xl sm:text-4xl lg:text-5xl text-white mb-3 sm:mb-4">
            {title}
          </h2>
          <p className="font-body text-base sm:text-lg text-white/70 mb-8 sm:mb-10 max-w-xl mx-auto">
            {body}
          </p>

          <div
            className="max-w-2xl mx-auto p-6 sm:p-8 rounded-2xl"
            style={{
              background: "color-mix(in srgb, var(--color-surface-dark) 50%, transparent)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <LeadCaptureForm source={source} dark />
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
