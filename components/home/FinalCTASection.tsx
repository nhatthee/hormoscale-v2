import { ArrowRight } from "lucide-react";

export default function FinalCTASection() {
  return (
    <section className="relative overflow-hidden bg-[#13055b] py-20 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_80%,rgba(158,125,255,0.45),transparent_28%),radial-gradient(circle_at_18%_20%,rgba(91,47,232,0.25),transparent_26%)]" />

      <div className="absolute bottom-[-120px] right-[-80px] h-[280px] w-[720px] rounded-[50%] border border-white/10 bg-white/5 blur-sm" />

      <div className="absolute right-[-40px] bottom-[-30px] opacity-10">
        <img
          src="/images/grid-wave.png"
          alt=""
          className="w-[620px]"
        />
      </div>

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <h2 className="font-serif text-[42px] font-semibold tracking-[-0.04em] text-white">
          Ready to take control of your journey?
        </h2>

        <p className="mt-5 text-[15px] font-medium leading-[1.65] text-white/82 sm:text-[16px]">
          Start with our intelligent tools, built for clarity, designed for
          results.
        </p>

        <a
          href="#tools"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-[13px] font-bold tracking-[-0.01em] text-[#24105f] shadow-[0_20px_60px_rgba(255,255,255,0.16)] transition hover:-translate-y-0.5 hover:bg-[#f8f6ff]"
        >
          Launch Calculator
          <ArrowRight className="size-4" />
        </a>
      </div>
    </section>
  );
}