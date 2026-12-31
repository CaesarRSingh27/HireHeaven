"use client";

import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduceMotion = usePrefersReducedMotion();
  const [arrivalReady, setArrivalReady] = useState(false);

  useEffect(() => {
    const finishArrival = () => setArrivalReady(true);
    window.addEventListener("hireheaven:arrival-complete", finishArrival);
    const fallback = window.setTimeout(finishArrival, reduceMotion ? 700 : 2200);
    return () => {
      window.removeEventListener("hireheaven:arrival-complete", finishArrival);
      window.clearTimeout(fallback);
    };
  }, [reduceMotion]);

  return (
    <motion.div
      key={pathname}
      className="page-transition"
      initial={reduceMotion ? false : { opacity: 0, y: 8, filter: "blur(2px)" }}
      animate={arrivalReady ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0.12, y: 0, filter: "blur(4px)" }}
      transition={{ duration: reduceMotion ? 0 : 0.38, ease: [0.22, 0.72, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}
