interface GlassPanelProps {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
}

export default function GlassPanel({ children, className = "", glow = false }: GlassPanelProps) {
  return (
    <div
      className={`relative rounded-md ${className}`}
      style={{
        background: "rgba(10, 6, 30, 0.6)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        boxShadow: glow
          ? "0 0 30px rgba(130, 100, 255, 0.12), 0 0 60px rgba(80, 60, 200, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.07), inset 0 -1px 0 rgba(255, 255, 255, 0.02)"
          : "inset 0 1px 0 rgba(255, 255, 255, 0.07), inset 0 -1px 0 rgba(255, 255, 255, 0.02)",
      }}
    >
      {children}
    </div>
  );
}
