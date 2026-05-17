"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Activity, Dna, Fingerprint, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

/** Custom cubic-bezier — luxury-style ease-out */
const easeLux: [number, number, number, number] = [0.22, 1, 0.36, 1];

const TRAIL_LENGTH = 11; /* 1 lead + 10 trailing dots */

function LuxuryCursorTrail({ active }: { active: boolean }) {
  const dotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mouseRef = useRef({ x: -100, y: -100 });
  const posRef = useRef(
    Array.from({ length: TRAIL_LENGTH }, () => ({ x: -100, y: -100 })),
  );
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!active) return;

    const onMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    const tick = () => {
      const m = mouseRef.current;
      const p = posRef.current;
      const lead = 0.38;
      p[0].x += (m.x - p[0].x) * lead;
      p[0].y += (m.y - p[0].y) * lead;
      for (let i = 1; i < p.length; i++) {
        const t = 0.14 + i * 0.018;
        p[i].x += (p[i - 1].x - p[i].x) * t;
        p[i].y += (p[i - 1].y - p[i].y) * t;
      }
      const refs = dotRefs.current;
      for (let i = 0; i < p.length; i++) {
        const el = refs[i];
        if (el) {
          el.style.transform = `translate3d(${p[i].x}px, ${p[i].y}px, 0) translate(-50%, -50%)`;
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[400]"
      aria-hidden
    >
      {Array.from({ length: TRAIL_LENGTH }, (_, i) => (
        <div
          key={i}
          ref={(el) => {
            dotRefs.current[i] = el;
          }}
          className="absolute left-0 top-0 rounded-full will-change-transform"
          style={{
            width: i === 0 ? 6 : 4,
            height: i === 0 ? 6 : 4,
            opacity: i === 0 ? 0.55 : Math.max(0.08, 0.42 - i * 0.035),
            backgroundColor: i === 0 ? "rgba(109, 40, 217, 0.55)" : "rgba(124, 58, 237, 0.38)",
          }}
        />
      ))}
    </div>
  );
}
const editorialIndex = [
  { n: "01", title: "The quiet science of steady metabolism", tag: "Long read" },
  { n: "02", title: "Why adherence matters more than headlines", tag: "Perspective" },
  { n: "03", title: "From trial data to individualized trajectories", tag: "Research note" },
  { n: "04", title: "Nutrition signals that pair with GLP-1 therapy", tag: "Protocol" },
] as const;

const capabilities = [
  {
    title: "Clinical scaffolding",
    body: "Models grounded in published outcomes — transparent, cited, and measured.",
    Icon: Dna,
  },
  {
    title: "Precision projections",
    body: "Scenario thinking for weight trajectory, plateaus, and timeline clarity.",
    Icon: Activity,
  },
  {
    title: "Privacy by design",
    body: "Minimal retention, clear boundaries — your path stays yours.",
    Icon: Fingerprint,
  },
  {
    title: "Evidence review",
    body: "We privilege primary literature and label-consistent mechanistic thinking.",
    Icon: ShieldCheck,
  },
] as const;

export default function EditorialLandingPage() {
  const reduceMotion = useReducedMotion();
  const [showReveal, setShowReveal] = useState(true);
  const [desktopFinePointer, setDesktopFinePointer] = useState(false);

  useLayoutEffect(() => {
    if (reduceMotion) setShowReveal(false);
  }, [reduceMotion]);

  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setTimeout(() => setShowReveal(false), 1750);
    return () => window.clearTimeout(id);
  }, [reduceMotion]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const sync = () => setDesktopFinePointer(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const cursorTrailOn = Boolean(
    desktopFinePointer && !reduceMotion && !showReveal,
  );

  const contentTransition = reduceMotion
    ? { duration: 0.01 }
    : { duration: 1.05, ease: easeLux, delay: showReveal ? 0 : 0.12 };

  return (
    <div
      className={`relative min-h-screen overflow-x-hidden bg-[#F7F7F5] text-[#0B1026] selection:bg-violet-200/40 ${
        cursorTrailOn ? "cursor-none" : ""
      }`}
    >
      <LuxuryCursorTrail active={cursorTrailOn} />

      <AnimatePresence>
        {showReveal ? (
          <motion.div
            key="editorial-reveal"
            className="fixed inset-0 z-[300] flex items-center justify-center bg-[#F8F5FF]"
            initial={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={reduceMotion ? { duration: 0.05 } : { duration: 0.95, ease: easeLux }}
          >
            <motion.p
              className="text-[11px] font-semibold uppercase tracking-[0.55em] text-[#2a1f4a] sm:text-[12px]"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={reduceMotion ? {} : { opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: easeLux }}
            >
              HORMOSCALE
            </motion.p>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.main
        initial={false}
        animate={
          showReveal
            ? { opacity: 0, y: 22 }
            : { opacity: 1, y: 0 }
        }
        transition={contentTransition}
        style={{ pointerEvents: showReveal ? "none" : "auto" }}
        aria-busy={showReveal}
        className="relative"
      >        {/* Ambient */}
        <div
          className="pointer-events-none fixed inset-0 -z-10 opacity-90"
          aria-hidden
        >
          <div className="absolute left-1/2 top-[-20%] h-[min(80vh,620px)] w-[min(140%,920px)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_50%_35%,rgba(139,92,246,0.07),transparent_68%)]" />
          <div className="absolute bottom-[-10%] right-[-5%] h-[min(60vh,480px)] w-[min(90vw,560px)] rounded-full bg-[radial-gradient(ellipse_at_60%_50%,rgba(148,163,184,0.06),transparent_65%)]" />
        </div>

        {/* Header */}
        <header className="sticky top-0 z-40 border-b border-black/[0.04] bg-[#F7F7F5]/80 backdrop-blur-xl">
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:h-16 sm:px-8">
            <Link
              href="/"
              className="flex items-center gap-2.5 text-[#121044] transition hover:opacity-80"
            >
              <span className="text-[15px] text-violet-600">✦</span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.35em] sm:text-[11px]">
                Hormoscale
              </span>
            </Link>
            <span className="rounded-full border border-black/[0.06] bg-white/50 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#5F6980]">
              Experimental
            </span>
          </div>
        </header>

        {/* Hero */}
        <section className="relative mx-auto max-w-6xl px-5 pb-20 pt-14 sm:px-8 sm:pb-28 sm:pt-20 lg:pb-36 lg:pt-28">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.9, ease: easeLux }}
            className="max-w-3xl"
          >
            <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.32em] text-violet-600/90 sm:text-[11px]">
              Editorial lab
            </p>
            <h1
              className="text-[clamp(2rem,6.5vw,3.75rem)] font-normal leading-[1.06] tracking-[-0.03em] text-[#0B1026] [font-family:var(--font-instrument-serif),serif]"
            >
              Metabolic clarity,
              <span className="block text-[#3d2a5f]">composed with restraint.</span>
            </h1>
            <p className="mt-8 max-w-xl text-[15px] font-medium leading-[1.65] text-[#5F6980] sm:text-[17px]">
              A cinematic, minimal canvas for GLP-1 intelligence — where clinical rigor meets
              human tempo, and every pixel earns its place.
            </p>
            <div className="mt-12 h-px w-16 bg-gradient-to-r from-violet-400/50 to-transparent sm:mt-14" />
          </motion.div>
        </section>

        {/* Editorial index */}
        <section className="relative border-t border-black/[0.05] bg-white/40 py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: easeLux }}
              className="mb-12 flex flex-col gap-2 sm:mb-16 sm:flex-row sm:items-end sm:justify-between"
            >
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5F6980]">
                Index
              </h2>
              <p className="max-w-md text-[14px] leading-relaxed text-[#5F6980] sm:text-[15px]">
                Selected notes from our editorial desk — short, referenced, and quietly ambitious.
              </p>
            </motion.div>

            <ul className="divide-y divide-black/[0.06] border-y border-black/[0.06]">
              {editorialIndex.map((item, i) => (
                <motion.li
                  key={item.n}
                  initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                  whileInView={reduceMotion ? {} : { opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-20px" }}
                  transition={{ duration: 0.55, delay: reduceMotion ? 0 : i * 0.06, ease: easeLux }}
                >
                  <button
                    type="button"
                    className="group flex w-full items-start gap-5 py-6 text-left transition-colors hover:bg-violet-50/[0.35] sm:grid sm:grid-cols-[3.5rem_1fr_auto] sm:items-center sm:gap-8 sm:py-7 sm:pl-4 sm:pr-4"
                  >
                    <span className="shrink-0 pt-0.5 text-[11px] font-semibold tabular-nums tracking-widest text-violet-500/80 sm:pt-0">
                      {item.n}
                    </span>
                    <span className="min-w-0 text-[16px] font-medium leading-snug tracking-[-0.02em] text-[#0B1026] transition group-hover:text-[#3d2a5f] sm:text-[17px]">
                      {item.title}
                    </span>
                    <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8B8FA3] sm:text-right">
                      {item.tag}
                    </span>
                  </button>
                </motion.li>
              ))}
            </ul>
          </div>
        </section>

        {/* Capabilities */}
        <section className="relative py-16 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <motion.p
              initial={reduceMotion ? false : { opacity: 0 }}
              whileInView={reduceMotion ? {} : { opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-violet-600/85"
            >
              Capabilities
            </motion.p>
            <motion.h2
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, ease: easeLux }}
              className="max-w-2xl text-[clamp(1.5rem,4vw,2.25rem)] font-normal leading-tight tracking-[-0.02em] text-[#0B1026] [font-family:var(--font-instrument-serif),serif]"
            >
              What Hormoscale holds at center.
            </motion.h2>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:gap-8">
              {capabilities.map((c, i) => {
                const Icon = c.Icon;
                return (
                  <motion.article
                    key={c.title}
                    initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{
                      duration: 0.65,
                      delay: reduceMotion ? 0 : i * 0.08,
                      ease: easeLux,
                    }}
                    className="rounded-2xl border border-black/[0.06] bg-white/60 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-sm sm:p-8"
                  >
                    <div
                      className="mb-5 flex size-11 items-center justify-center rounded-xl border border-violet-200/45 bg-violet-50/60 text-violet-700"
                      aria-hidden
                    >
                      <Icon className="size-5" strokeWidth={1.65} />
                    </div>
                    <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-[#0B1026] sm:text-[17px]">
                      {c.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-[1.62] text-[#5F6980]">{c.body}</p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative border-t border-black/[0.05] bg-gradient-to-b from-white/45 to-[#F7F7F5] pb-20 pt-16 sm:pb-28 sm:pt-20 lg:pb-32">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={reduceMotion ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.85, ease: easeLux }}
              className="relative overflow-hidden rounded-[28px] border border-white/80 bg-[linear-gradient(155deg,#FFFFFF_0%,#F8F5FF_45%,#EFE9FB_100%)] p-8 shadow-[0_24px_80px_rgba(76,29,149,0.1)] sm:p-12 lg:p-14"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.5]"
                aria-hidden
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(100, 116, 139, 0.045) 0.55px, transparent 0.6px)",
                  backgroundSize: "4px 4px",
                }}
              />
              <div className="relative max-w-2xl">
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-violet-600/90 sm:text-[11px]">
                  Return to product
                </p>
                <h2 className="mt-4 text-[clamp(1.65rem,4.2vw,2.5rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#0B1026] [font-family:var(--font-instrument-serif),serif]">
                  Ready for tools grounded in evidence?
                </h2>
                <p className="mt-5 text-[15px] leading-[1.65] text-[#5F6980] sm:text-[16px]">
                  The flagship Hormoscale experience lives on the main site — projections,
                  planners, and reporting designed for real-world adherence.
                </p>
                <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                  <Link
                    href="/"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-[#2F0A90] px-7 text-[14px] font-bold text-white transition hover:bg-[#260875] sm:h-14 sm:px-8 sm:text-[15px]"
                  >
                    Open Hormoscale
                    <ArrowRight className="size-4 shrink-0" strokeWidth={2} aria-hidden />
                  </Link>
                  <Link
                    href="/#tools"
                    className="inline-flex h-12 items-center justify-center rounded-2xl border border-black/[0.08] bg-white/70 px-6 text-[14px] font-semibold text-[#3d2a5f] backdrop-blur-sm transition hover:border-violet-300/60 hover:bg-white sm:h-14"
                  >
                    Jump to tools
                  </Link>
                </div>
              </div>
            </motion.div>

            <p className="mt-10 text-center text-[11px] font-medium tracking-wide text-[#8B8FA3] sm:mt-12">
              Experimental editorial surface · Not affiliated with medical advice
            </p>
          </div>
        </section>
      </motion.main>
    </div>
  );
}