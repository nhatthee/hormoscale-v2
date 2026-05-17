export type TrustIconKey = "shield-check" | "lock" | "flask";
export type FloatingIconKey = "bar-chart-3" | "activity" | "calendar-days";
export type TrackingIconKey = "gauge" | "flask" | "beaker" | "sparkles";
export type ToolVisualType = "projection" | "timeline" | "cost";

/** Multi-line hero headline — matches reference line breaks. */
export const heroHeadlineLines = ["Intelligent", "projections.", "Real results.", "Better you."] as const;

export const heroContent = {
  eyebrow: "Luxury GLP-1 Intelligence Platform",
  subtitle:
    "Hormoscale transforms published clinical data into personalized GLP-1 projections, timelines, and planning tools, so you can navigate your journey with clarity, confidence, and control.",
  primaryCta: { href: "#tools" as const, label: "Explore the Tools" },
  secondaryCta: { href: "#report" as const, label: "See Sample Report" },
  heroImageSrc: "/images/hormoscale-hero-woman.png",
  heroImageAlt: "Elegant GLP-1 intelligence visual",
} as const;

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

export const tools = [
  {
    badge: "CORE ENGINE",
    eyebrow: "01",
    title: "GLP-1 Projection Engine",
    description: "Personalized weight loss projections built from real clinical data.",
    cta: "Start Projection",
    type: "projection" as const,
  },
  {
    badge: "NEW",
    eyebrow: "02",
    title: "Metabolic Adaptation Timeline™",
    description: "Understand how your body adapts over time and what to expect at every stage.",
    cta: "Explore Timeline",
    type: "timeline" as const,
  },
  {
    badge: "NEW",
    eyebrow: "03",
    title: "GLP-1 Cost & Outcome Planner™",
    description: "Plan your investment with clarity. See costs, outcomes, and value over time.",
    cta: "Plan Your Investment",
    type: "cost" as const,
  },
] as const;

export const featuredToolsIntro = {
  eyebrow: "Our Core Tools",
  title: "Everything you need for a smarter GLP-1 journey",
  subtitle: "Three powerful tools. One intelligent platform.",
} as const;

export const trackingBenefits = [
  {
    icon: "gauge" as const,
    title: "Stay Ahead of Plateaus",
    text: "Understand why progress slows and what to do.",
  },
  {
    icon: "flask" as const,
    title: "Optimize Your Protocol",
    text: "Make informed adjustments with data-backed insights.",
  },
  {
    icon: "beaker" as const,
    title: "Increase Adherence",
    text: "Clear milestones keep you motivated and on track.",
  },
  {
    icon: "sparkles" as const,
    title: "Achieve Lasting Results",
    text: "Build habits that support long-term success.",
  },
] as const;

export const trackingSectionContent = {
  eyebrow: "Why Intelligent Tracking Matters",
  title: "Data-driven decisions. Better long-term results.",
} as const;

export const researchMethodologyLabel = "Research & Methodology" as const;

export const researchMethodologyHeadline =
  "Built on published GLP-1 clinical research" as const;

export const researchPillars = [
  {
    title: "STEP Trial Data",
    description: "Built using published semaglutide clinical outcomes.",
    icon: "flask" as const,
  },
  {
    title: "SURMOUNT Intelligence",
    description: "Adaptive projection logic informed by tirzepatide studies.",
    icon: "layers" as const,
  },
  {
    title: "Metabolic Adherence Modeling",
    description: "Trajectory systems designed around long-term behavioral consistency.",
    icon: "activity" as const,
  },
  {
    title: "Adaptive Nutrition Logic",
    description: "Protein and macro guidance aligned to metabolic phase progression.",
    icon: "leaf" as const,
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

export const finalCtaContent = {
  title: "Ready to take control of your journey?",
  subtitle: "Start with our intelligent tools, built for clarity, designed for results.",
  ctaHref: "#tools" as const,
  ctaLabel: "Launch Calculator",
} as const;
