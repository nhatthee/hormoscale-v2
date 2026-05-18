type HeroBackgroundLayersProps = {
  className?: string;
  /** Grid line opacity — hero reads slightly stronger than inner panels */
  gridOpacity?: number;
};

/**
 * Reusable lavender/cyan atmosphere: soft glow orbs + clinical grid.
 * Layer inside a `relative` section; does not affect layout.
 */
export function HeroBackgroundLayers({
  className = "",
  gridOpacity = 0.035,
}: HeroBackgroundLayersProps) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      <div className="hi-animate-blob absolute -top-32 -right-28 h-[min(22rem,70vw)] w-[min(22rem,70vw)] rounded-full bg-gradient-to-br from-violet-300/45 to-transparent blur-3xl sm:-top-40 sm:-right-40 sm:h-96 sm:w-96" />
      <div
        className="hi-animate-blob absolute top-[18%] -left-28 h-72 w-72 rounded-full bg-gradient-to-br from-cyan-300/35 to-transparent blur-3xl sm:-left-40 sm:top-1/4 sm:h-80 sm:w-80"
        style={{ animationDelay: "5s" }}
      />
      <div className="absolute bottom-[8%] right-[18%] h-52 w-52 rounded-full bg-gradient-to-br from-violet-400/22 to-transparent blur-3xl sm:h-64 sm:w-64" />
      <div
        className="absolute inset-0"
        style={{
          opacity: gridOpacity,
          backgroundImage:
            "linear-gradient(rgba(139, 92, 246, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
    </div>
  );
}
