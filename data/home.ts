export type TrustIconKey = "shield-check" | "lock" | "flask";
export type FloatingIconKey = "bar-chart-3" | "activity" | "calendar-days";
export type TrackingIconKey = "gauge" | "flask" | "beaker" | "sparkles";
export type ToolVisualType = "projection" | "timeline" | "cost";

export const trustItems = [
  {
    icon: "shield-check" as const,
    title: "Evidence-Based",
    text: "Grounded in STEP & SURMOUNT trials",
  },
  {
    icon: "lock" as const,
    title: "Private & Secure",
    text: "Your data is encrypted and never shared",
  },
  {
    icon: "flask" as const,
    title: "Clinically Inspired",
    text: "Built by experts in obesity medicine & data science",
  },
] as const;

export const floatingCards = [
  {
    icon: "bar-chart-3" as const,
    label: "Projection Range",
    value: "−12.1 to −17.3 kg",
    helper: "at 12 Months",
  },
  {
    icon: "activity" as const,
    label: "Metabolic Phase",
    value: "Phase 2",
    helper: "Rapid Response",
  },
  {
    icon: "calendar-days" as const,
    label: "Estimated Timeline",
    value: "14 – 20",
    helper: "Months",
  },
] as const;

export const testimonialsIntro = "What users are saying" as const;

export const testimonials = [
  {
    name: "Sarah M.",
    role: "Semaglutide user",
    quote: "Hormoscale helped me understand my trajectory before progress slowed.",
  },
  {
    name: "David T.",
    role: "Wegovy® user",
    quote: "The projections gave me a clearer picture of long-term adherence—not promises, just structure.",
  },
  {
    name: "Emily R.",
    role: "Mounjaro® user",
    quote: "I finally saw how my nutrition and medication timing fit together, without the noise.",
  },
] as const;
