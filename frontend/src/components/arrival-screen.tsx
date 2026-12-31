"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

const arrivalEvent = "hireheaven:arrival-complete";
const arrivalColors = [
  "#83bda8",
  "#94a8f2",
  "#d47d62",
  "#b492d7",
  "#7dbec2",
  "#a6b66b",
  "#bf7891",
  "#9285d2",
];

export default function ArrivalScreen() {
  const reduceMotion = usePrefersReducedMotion();
  const [wiping, setWiping] = useState(false);
  const [visible, setVisible] = useState(true);
  const colorChosen = useRef(false);
  const screenRef = useRef<HTMLDivElement>(null);
  const passCount = 10;

  useEffect(() => {
    if (colorChosen.current) return;
    colorChosen.current = true;

    try {
      const previous = Number(window.localStorage.getItem("hireheaven-arrival-color-index"));
      const next = Number.isInteger(previous) && previous >= 0
        ? (previous + 1) % arrivalColors.length
        : 0;
      screenRef.current?.style.setProperty("--arrival-color", arrivalColors[next]);
      window.localStorage.setItem("hireheaven-arrival-color-index", String(next));
    } catch {
      const next = 1 + Math.floor(Math.random() * (arrivalColors.length - 1));
      screenRef.current?.style.setProperty("--arrival-color", arrivalColors[next]);
    }
  }, []);

  useEffect(() => {
    const wipeTimer = window.setTimeout(() => setWiping(true), reduceMotion ? 180 : 1080);
    return () => window.clearTimeout(wipeTimer);
  }, [reduceMotion]);

  if (!visible) return null;

  function finishArrival() {
    setVisible(false);
    window.dispatchEvent(new Event(arrivalEvent));
  }

  return (
    <>
      <span className="sr-only" role="status">Opening HireHeaven</span>
      <div
        ref={screenRef}
        className="arrival-screen"
        aria-hidden="true"
      >
        {Array.from({ length: passCount }, (_, index) => {
          const reverse = index % 2 === 1;
          const delay = reduceMotion ? 0 : index * 0.075;
          const duration = reduceMotion ? 0.01 : 0.78;

          return (
            <motion.div
              key={index}
              className="arrival-erase-pass"
              style={{
                top: `${(index * 100) / passCount}%`,
                height: `calc(${100 / passCount}% + 3px)`,
                left: "-10vw",
              }}
              initial={{ left: "-10vw" }}
              animate={wiping ? { left: reverse ? "-130vw" : "110vw" } : { left: "-10vw" }}
              transition={{ duration, delay, ease: [0.68, 0, 0.26, 1] }}
              onAnimationComplete={() => {
                if (wiping && index === passCount - 1) finishArrival();
              }}
            />
          );
        })}
        <motion.div
          className="arrival-screen-content"
          initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.985 }}
          animate={wiping ? { opacity: 0, y: -3, scale: 0.99 } : { opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: reduceMotion ? 0.12 : 0.42, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <span className="arrival-screen-rule" aria-hidden="true" />
          <Image src="/hireheaven-mark.svg" width={70} height={70} alt="" priority />
          <p className="hh-brand-wordmark arrival-screen-wordmark"><span className="hh-brand-initial">H</span>ire<span className="hh-brand-initial">H</span>eaven</p>
          <p className="arrival-screen-tagline">GOOD PEOPLE. GOOD WORK.</p>
          <span className="arrival-screen-progress" aria-hidden="true">
            <motion.i
              initial={{ scaleX: 0 }}
              animate={{ scaleX: wiping ? 1 : 0.86 }}
              transition={{ duration: reduceMotion ? 0.12 : 0.95, ease: "easeOut" }}
            />
          </span>
        </motion.div>
        {Array.from({ length: passCount }, (_, index) => {
          const reverse = index % 2 === 1;
          return (
            <motion.span
              key={`duster-${index}`}
              className="arrival-whiteboard-duster"
              style={{ top: `${((index + 0.5) * 100) / passCount}%` }}
              initial={{ left: reverse ? "110%" : "-8rem", opacity: 0 }}
              animate={wiping ? {
                left: reverse ? ["110%", "-8rem"] : ["-8rem", "110%"],
                opacity: [0, 1, 1, 0],
              } : { left: reverse ? "110%" : "-8rem", opacity: 0 }}
              transition={{
                duration: reduceMotion ? 0.01 : 0.78,
                delay: reduceMotion ? 0 : index * 0.075,
                ease: [0.68, 0, 0.26, 1],
              }}
              aria-hidden="true"
            />
          );
        })}
      </div>
    </>
  );
}
