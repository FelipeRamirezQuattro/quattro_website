interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent" | "success" | "outline";
  className?: string;
}

const variants = {
  default:
    "bg-pfs-primary/10 text-pfs-text-secondary border border-pfs-primary/30",
  accent:
    "bg-pfs-orange/15 text-pfs-orange-dark border border-pfs-orange/30",
  success: "bg-pfs-success/15 text-pfs-success-dark border border-pfs-success-dark/30",
  outline:
    "bg-transparent text-pfs-text-secondary border border-pfs-border-dark",
};

export default function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium tracking-wider uppercase ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
