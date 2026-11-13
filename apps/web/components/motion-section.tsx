"use client";

import { motion, useReducedMotion } from "framer-motion";

type MotionSectionProps = Pick<
  React.ComponentPropsWithoutRef<"section">,
  "children" | "className" | "id"
>;

export function MotionSection({ children, ...props }: MotionSectionProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.section
      {...props}
      initial={reducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.section>
  );
}
