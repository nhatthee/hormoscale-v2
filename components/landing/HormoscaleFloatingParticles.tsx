"use client";

import { motion } from "framer-motion";

/** Deterministic layout — avoids hydration mismatch from Math.random() */
const PARTICLE_LAYOUT = [
  { left: 12, top: 18, size: 3, delay: 0 },
  { left: 28, top: 42, size: 2, delay: 0.4 },
  { left: 45, top: 22, size: 4, delay: 0.8 },
  { left: 62, top: 55, size: 2, delay: 1.1 },
  { left: 78, top: 30, size: 3, delay: 0.2 },
  { left: 88, top: 68, size: 2, delay: 1.6 },
  { left: 22, top: 72, size: 3, delay: 0.9 },
  { left: 55, top: 82, size: 2, delay: 1.3 },
  { left: 70, top: 12, size: 2, delay: 0.6 },
  { left: 38, top: 58, size: 3, delay: 1.8 },
  { left: 92, top: 48, size: 2, delay: 0.3 },
  { left: 8, top: 38, size: 2, delay: 1.4 },
] as const;

type HormoscaleFloatingParticlesProps = {
  count?: number;
  className?: string;
};

export function HormoscaleFloatingParticles({
  count = 8,
  className = "",
}: HormoscaleFloatingParticlesProps) {
  const particles = PARTICLE_LAYOUT.slice(0, count);

  return (
    <motion.div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden>
      {particles.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-cyan-400/55 shadow-[0_0_12px_rgba(20,227,214,0.45)]"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size * 2,
            height: p.size * 2,
          }}
          animate={{
            y: [0, -10, 0],
            opacity: [0.35, 0.75, 0.35],
          }}
          transition={{
            duration: 3 + (i % 3),
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </motion.div>
  );
}
