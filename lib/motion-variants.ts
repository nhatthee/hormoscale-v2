import type { Transition, Variants } from "framer-motion";

export const EASE_LUXURY = [0.22, 1, 0.36, 1] as [number, number, number, number];

export const VIEWPORT_ONCE = {
  once: true,
  margin: "-8% 0px -8% 0px" as const,
  amount: 0.2 as const,
};

export function fadeUpVariants(y = 18, duration = 0.65): Variants {
  return {
    hidden: { opacity: 0, y },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration, ease: EASE_LUXURY },
    },
  };
}

export function fadeUpReducedVariants(duration = 0.55): Variants {
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration, ease: EASE_LUXURY },
    },
  };
}

export function resolveFadeUpVariants(
  shouldReduceMotion: boolean | null,
  y = 18,
  duration = 0.65,
): Variants {
  return shouldReduceMotion ? fadeUpReducedVariants(duration) : fadeUpVariants(y, duration);
}

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

/** Subtle stagger for nested mini cards (metrics, list items). */
export const staggerContainerSubtle: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.12 },
  },
};

/** Product / report card entrance (y: 22 → 0). */
export function cardRevealVariants(
  shouldReduceMotion: boolean | null,
  duration = 0.65,
): Variants {
  return resolveFadeUpVariants(shouldReduceMotion, 22, duration);
}

export const cardHoverTransition: Transition = {
  duration: 0.45,
  ease: EASE_LUXURY,
};
