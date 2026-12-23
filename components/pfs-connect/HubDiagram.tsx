// Inline SVG "connected systems" hub in the site's brand tokens.
// Decorative: sharp at any size, animation stops under prefers-reduced-motion.
const NODES = [
  { x: 200, y: 36, label: "Software" },
  { x: 340, y: 100, label: "Setup" },
  { x: 340, y: 220, label: "Migration" },
  { x: 200, y: 284, label: "Training" },
  { x: 60, y: 220, label: "Integration" },
  { x: 60, y: 100, label: "Support" },
];

export default function HubDiagram({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 -20 400 360"
      className={className}
      role="img"
      aria-label="Diagram: PFS Connect at the center, connected to software, setup, migration, training, integration and support."
    >
      <defs>
        <radialGradient id="pc-hub-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.28" />
          <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="160" r="120" fill="url(#pc-hub-glow)" />
      {NODES.map((n) => (
        <line
          key={`l-${n.label}`}
          x1="200"
          y1="160"
          x2={n.x}
          y2={n.y}
          stroke="var(--color-accent)"
          strokeOpacity="0.6"
          strokeWidth="1.5"
          className="pc-link"
        />
      ))}
      {NODES.map((n, i) => (
        <g key={n.label}>
          <circle
            cx={n.x}
            cy={n.y}
            r="22"
            fill="var(--color-surface-mid)"
            stroke="var(--color-accent)"
            strokeWidth="1.5"
            className="pc-node"
            style={{ animationDelay: `${i * 0.5}s` }}
          />
          <text
            x={n.x}
            y={n.y + 40 * (n.y > 160 ? 1 : -1) + (n.y > 160 ? 0 : 8)}
            textAnchor="middle"
            fontSize="11"
            fill="var(--color-text-secondary)"
            fontFamily="var(--font-dm-sans), sans-serif"
          >
            {n.label}
          </text>
        </g>
      ))}
      <circle cx="200" cy="160" r="38" fill="var(--color-primary)" stroke="var(--color-orange-dark)" strokeWidth="2" />
      <text x="200" y="157" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--color-text-primary)" fontFamily="var(--font-syne), sans-serif">
        PFS
      </text>
      <text x="200" y="172" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--color-text-primary)" fontFamily="var(--font-syne), sans-serif">
        Connect
      </text>
    </svg>
  );
}
