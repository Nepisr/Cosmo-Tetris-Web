interface GlassPanelProps {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
}

export default function GlassPanel({ children, className = "", glow = false }: GlassPanelProps) {
  return (
    <div
      className={`relative rounded-md border border-white/10 ${className}`}
      style={{
        background: "rgba(10, 6, 30, 0.65)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        boxShadow: glow
          ? "0 0 20px rgba(130, 100, 255, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.05)"
          : "inset 0 1px 0 rgba(255, 255, 255, 0.05)",
      }}
    >
      {children}
    </div>
  );
}
