'use client';

import { motion, useScroll } from 'framer-motion';

/** Thin lime bar at the very top that fills as the page is read. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return <motion.div style={{ scaleX: scrollYProgress }} className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-lime" aria-hidden="true" />;
}
