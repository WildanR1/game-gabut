"use client";

import { ReactNode } from "react";
import { motion, MotionProps } from "motion/react";

interface AnimatedDivProps extends MotionProps {
  children: ReactNode;
}

// Helper untuk common motion animations
export const AnimatedDiv = (props: AnimatedDivProps) => (
  <motion.div {...props} />
);

export const AnimatedButton = (props: AnimatedDivProps) => (
  <motion.button {...props} />
);

export const AnimatedSpan = (props: AnimatedDivProps) => (
  <motion.span {...props} />
);

export const AnimatedSection = (props: AnimatedDivProps) => (
  <motion.section {...props} />
);
