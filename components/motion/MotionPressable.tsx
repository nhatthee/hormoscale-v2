"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import { EASE_LUXURY } from "@/lib/motion-variants";

type MotionPressableProps = HTMLMotionProps<"a">;

export function MotionPressable({ children, ...props }: MotionPressableProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.a
      whileHover={shouldReduceMotion ? undefined : { scale: 1.015 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
      transition={{ duration: 0.2, ease: EASE_LUXURY }}
      {...props}
    >
      {children}
    </motion.a>
  );
}
