"use client";

import { HTMLAttributes, useEffect, useRef, useState } from "react";

type MotionRevealProps = HTMLAttributes<HTMLElement> & {
  as?: "div" | "section" | "header" | "nav" | "aside";
};

export default function MotionReveal({ as: Tag = "div", className = "", ...props }: MotionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
    }, { threshold: 0.12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <Tag {...props} ref={ref as never} className={`motion-reveal ${visible ? "is-visible" : ""} ${className}`} />;
}
