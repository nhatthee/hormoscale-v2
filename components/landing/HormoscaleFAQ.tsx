"use client";

import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    q: "How accurate are the projections?",
    a: "Projections are modeled from published clinical trial data and your inputs. They represent estimated ranges—not guarantees—and are designed to support informed planning.",
  },
  {
    q: "Is my data safe and private?",
    a: "Your assessment data is handled with privacy in mind. We do not sell personal health information, and you control what you choose to save or share.",
  },
  {
    q: "Do I need to be on GLP-1 medication?",
    a: "The tools are built for GLP-1 journeys, but you can explore projections and education even if you are still planning or discussing treatment with your clinician.",
  },
  {
    q: "How is this different from other calculators?",
    a: "Hormoscale focuses on clinical intelligence—projection modeling, metabolic adaptation, and response insights—rather than one-off dose math alone.",
  },
  {
    q: "What's included in the free assessment?",
    a: "A personalized intelligence summary, projection preview, and a downloadable clinical-style report outline based on your inputs.",
  },
  {
    q: "Can I update my assessment later?",
    a: "Yes. As your weight, medication, or goals change, you can revisit your assessment to refresh projections and insights.",
  },
] as const;

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative overflow-hidden py-12 sm:py-14 lg:py-16">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 50% 80%, rgba(237,233,254,0.45) 0%, transparent 60%), radial-gradient(ellipse 40% 35% at 30% 20%, rgba(196,181,253,0.25) 0%, transparent 55%)",
        }}
      />
      <div className="relative mx-auto max-w-[760px] px-5 sm:px-6 lg:px-8">
        <ScrollReveal>
          <h2 className="text-center text-[28px] font-normal tracking-[-0.04em] text-[#111827] sm:text-[32px]">
            Frequently Asked Questions
          </h2>
        </ScrollReveal>

        <div className="mt-8 divide-y divide-[#EDE9FE]/80 overflow-hidden rounded-[24px] border border-[#DDD6FE]/60 bg-[linear-gradient(165deg,rgba(255,255,255,0.9),rgba(250,245,255,0.6))] shadow-[0_16px_48px_rgba(124,58,237,0.06)] backdrop-blur-sm">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6 sm:py-6"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span className="text-[15px] font-semibold text-[#172033] sm:text-[16px]">{faq.q}</span>
                  <ChevronDown
                    className={cn(
                      "size-5 shrink-0 text-[#7C3AED] transition-transform duration-500 ease-out",
                      isOpen && "rotate-180",
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-[14px] leading-[1.7] text-[#64748B] sm:px-6 sm:pb-6 sm:text-[15px]">
                        {faq.a}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function HormoscaleFAQ() {
  return <FAQ />;
}
