"use client";
import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

// reducedMotion="user" makes every animation respect the visitor's OS "reduce motion" setting.
export function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
