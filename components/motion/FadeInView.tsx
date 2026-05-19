"use client";

import { motion, useReducedMotion, type HTMLMotionProps, type Transition } from "framer-motion";
import { useMemo } from "react";
import { resolveFadeUpVariants, VIEWPORT_ONCE } from "@/lib/motion-variants";

type FadeInViewProps = HTMLMotionProps<"div"> & {
  y?: number;
  delay?: number;
  duration?: number;
};

export function FadeInView({
  y = 18,
  delay = 0,
  duration = 0.65,
  children,
  ...props
}: FadeInViewProps) {
  const shouldReduceMotion = useReducedMotion();

  const variants = useMemo(() => {
    const base = resolveFadeUpVariants(shouldReduceMotion, y, duration);
    if (!delay) return base;
    const visible = base.visible;
    const baseTransition =
      typeof visible === "object" && visible !== null && "transition" in visible
        ? (visible.transition as Transition)
        : undefined;
    return {
      hidden: base.hidden,
      visible: { ...visible, transition: { ...baseTransition, delay } },
    };
  }, [shouldReduceMotion, y, duration, delay]);

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={variants}
      {...props}
    >
      {children}
    </motion.div>
  );
}
