import { HeroBackgroundLayers } from "@/components/landing/HeroBackgroundLayers";
import { HormoscaleFloatingParticles } from "@/components/landing/HormoscaleFloatingParticles";

/**
 * Continuous page-wide lavender/mint volumetric haze.
 * Sections stay visually connected — no isolated white blocks.
 */
export function CinematicEnvironment() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-[1] min-h-full overflow-hidden" aria-hidden>
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #FFFFFF 0%, #FBF7FF 18%, #F5F0FF 42%, #F0FAF9 68%, #FAF8FF 88%, #FFFFFF 100%)",
        }}
      />

      <HeroBackgroundLayers gridOpacity={0.025} />

      <div
        className="hi-animate-blob absolute -right-[20%] top-[-5%] h-[min(85vh,720px)] w-[min(75vw,900px)] rounded-full opacity-95 blur-[100px] sm:blur-[120px]"
        style={{
          background:
            "radial-gradient(ellipse 70% 65% at 55% 45%, rgba(237,233,254,0.95) 0%, rgba(196,181,253,0.55) 35%, rgba(167,139,250,0.2) 55%, transparent 72%)",
        }}
      />
      <div
        className="hi-animate-blob absolute -left-[15%] top-[2%] h-[55vh] w-[65vw] rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(250,245,255,0.9) 0%, rgba(221,214,254,0.45) 45%, transparent 70%)",
          animationDelay: "4s",
        }}
      />
      <div
        className="absolute right-[5%] top-[12%] h-[50vh] w-[45vw] max-w-[520px] rounded-full blur-[90px]"
        style={{
          background:
            "radial-gradient(circle, rgba(191,255,239,0.55) 0%, rgba(20,227,214,0.15) 50%, transparent 72%)",
        }}
      />

      <div
        className="absolute left-[-10%] top-[28%] h-[40vh] w-[70vw] rounded-full blur-[100px]"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 40% 50%, rgba(237,233,254,0.7), rgba(191,255,239,0.25) 50%, transparent 75%)",
        }}
      />
      <div
        className="absolute -right-[8%] top-[38%] h-[38vh] w-[55vw] rounded-full blur-[95px]"
        style={{
          background: "radial-gradient(circle, rgba(196,181,253,0.4), transparent 68%)",
        }}
      />

      <div
        className="absolute left-[10%] top-[52%] h-[42vh] w-[60vw] rounded-full blur-[105px]"
        style={{
          background:
            "radial-gradient(ellipse 75% 65% at 50% 50%, rgba(243,232,255,0.75), rgba(191,255,239,0.2) 55%, transparent 78%)",
        }}
      />

      <div
        className="absolute -left-[5%] top-[68%] h-[45vh] w-[55vw] rounded-full blur-[100px]"
        style={{
          background: "radial-gradient(circle, rgba(237,233,254,0.65), transparent 70%)",
        }}
      />
      <div
        className="absolute -right-[10%] top-[72%] h-[50vh] w-[65vw] rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 60% 50%, rgba(167,139,250,0.35), rgba(91,33,182,0.12) 45%, transparent 72%)",
        }}
      />

      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          background:
            "radial-gradient(ellipse 120% 80% at 50% 40%, transparent 35%, rgba(237,233,254,0.15) 100%)",
        }}
      />

      <HormoscaleFloatingParticles count={10} className="opacity-60" />
    </div>
  );
}
