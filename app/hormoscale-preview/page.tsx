import { HormoscaleLanding } from "@/components/landing/HormoscaleLanding";

export default function HormoscalePreviewPage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden text-[#E8F4F2] antialiased">
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            background: `
    linear-gradient(
      180deg,
      #02070A 0%,
      #031012 22%,
      #041A18 48%,
      #062A25 72%,
      #083A34 100%
    )
  `,
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.65]"
          style={{
            background:
              "radial-gradient(ellipse 120% 70% at 50% -15%, rgba(237,233,254,0.14), transparent 52%), radial-gradient(ellipse 90% 55% at 92% 18%, rgba(129,140,248,0.11), transparent 48%), radial-gradient(ellipse 85% 50% at 8% 35%, rgba(196,181,253,0.09), transparent 50%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-[55%] opacity-80 blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse 100% 55% at 50% 100%, rgba(20,227,214,0.1), rgba(191,255,239,0.06) 45%, transparent 68%)",
          }}
        />
        <div
          className="hi-animate-blob absolute -left-[22%] top-[22%] h-[min(70vw,620px)] w-[min(70vw,620px)] rounded-full opacity-45 blur-[110px]"
          style={{
            background:
              "radial-gradient(circle, rgba(167,139,250,0.22) 0%, rgba(99,102,241,0.1) 40%, transparent 70%)",
          }}
        />
        <div
          className="hi-animate-blob absolute -right-[15%] bottom-[12%] h-[min(55vw,480px)] w-[min(55vw,480px)] rounded-full opacity-40 blur-[100px] [animation-delay:-12s]"
          style={{
            background:
              "radial-gradient(circle, rgba(45,212,191,0.12) 0%, rgba(20,227,214,0.08) 42%, transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 0%, transparent 42%, rgba(0,0,0,0.2) 100%)",
          }}
        />
      </div>

      <div className="relative z-10">
        <HormoscaleLanding />
      </div>
    </div>
  );
}
