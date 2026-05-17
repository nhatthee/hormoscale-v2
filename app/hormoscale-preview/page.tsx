import { HormoscaleLanding } from "@/components/landing/HormoscaleLanding";

export default function HormoscalePreviewPage() {
  return (
    <div
      className="relative min-h-screen overflow-x-hidden text-[#E8F4F2] antialiased"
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
    >
      <div className="relative z-10">
        <HormoscaleLanding />
      </div>
    </div>
  );
}
