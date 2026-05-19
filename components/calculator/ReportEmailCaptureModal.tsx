"use client";

import { hubInput, hubPrimaryBtn } from "@/components/calculator/hub-styles";
import { cn } from "@/lib/utils";
import { Mail, X } from "lucide-react";
import { type FormEvent, useEffect, useState } from "react";

const SESSION_KEY = "hormoscale-report-email-captured";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function wasReportEmailCaptured(): boolean {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem(SESSION_KEY) === "1";
}

export default function ReportEmailCaptureModal({ open, onClose }: Props) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    setSubmitted(wasReportEmailCaptured());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    sessionStorage.setItem(SESSION_KEY, "1");
    sessionStorage.setItem("hormoscale-report-email", email.trim());
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-email-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-[#0F172A]/40 backdrop-blur-[2px]"
        aria-label="Close"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-[#C7D2FE] bg-white shadow-[0_24px_48px_rgba(15,23,42,0.18)]">
        <div className="flex items-center justify-between border-b border-[#EEF2FF] bg-gradient-to-r from-[#F5F3FF] to-white px-5 py-4">
          <div className="flex items-center gap-2">
            <div className="grid size-9 place-items-center rounded-lg bg-[#EEF2FF] text-[#6366F1]">
              <Mail className="size-4" strokeWidth={2} aria-hidden />
            </div>
            <h2 id="report-email-title" className="text-[16px] font-bold text-[#0F172A]">
              Get your free report
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-8 place-items-center rounded-lg text-[#64748B] hover:bg-[#F8FAFC]"
            aria-label="Close dialog"
          >
            <X className="size-4" aria-hidden />
          </button>
        </div>

        <div className="px-5 py-5">
          {submitted ? (
            <div className="space-y-3 text-center">
              <p className="text-[14px] font-semibold text-[#4338CA]">
                You&apos;re on the list.
              </p>
              <p className="text-[13px] leading-relaxed text-[#64748B]">
                Your report preview has been saved locally for this session. PDF export and email
                delivery will be available in a future update.
              </p>
              <button type="button" onClick={onClose} className={cn(hubPrimaryBtn, "mt-2")}>
                Back to results
              </button>
            </div>
          ) : (
            <>
              <p className="text-[13px] leading-relaxed text-[#64748B]">
                Enter your email to receive your projection report when PDF export becomes
                available. No messages will be sent yet.
              </p>
              <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                <label htmlFor="report-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="report-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  className={hubInput}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit" className={hubPrimaryBtn}>
                  Send My Report
                </button>
              </form>
              <p className="mt-3 text-[11px] leading-relaxed text-[#94A3B8]">
                No spam. Your report details are used only to prepare your educational projection
                summary.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
