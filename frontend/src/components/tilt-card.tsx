"use client";

import { motion, useReducedMotion, useSpring } from "motion/react";
import type { CSSProperties, PointerEvent, ReactNode } from "react";
import MotionReveal from "@/components/motion-reveal";

const spring = { stiffness: 240, damping: 24, mass: 0.7 };

const angles = [-3.5, 2.2, -2.2, 2.8, -2.7];

export default function TiltCard({
  children,
  index,
  tone = "sea-glass",
}: {
  children: ReactNode;
  index: number;
  tone?: "sea-glass" | "brass" | "linen" | "ink" | "mist";
}) {
  const reducedMotion = useReducedMotion();
  const pitch = useSpring(0, spring);
  const yaw = useSpring(0, spring);

  function aim(event: PointerEvent<HTMLDivElement>) {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    pitch.set(12 * (0.5 - (event.clientY - top) / height));
    yaw.set(16 * ((event.clientX - left) / width - 0.5));
  }

  function reset() {
    pitch.set(0);
    yaw.set(0);
  }

  return (
    <MotionReveal
      className="flash-card-slot"
      style={{
        "--flash-delay": `${index * 75}ms`,
        "--flash-angle": `${angles[index % angles.length]}deg`,
      } as CSSProperties}
    >
      <div className="flash-card-target" onPointerMove={aim} onPointerLeave={reset} onPointerCancel={reset}>
        <motion.article className={`flash-card flash-card--${tone}`} style={{ rotateX: pitch, rotateY: yaw }}>
          {children}
        </motion.article>
      </div>
    </MotionReveal>
  );
}
