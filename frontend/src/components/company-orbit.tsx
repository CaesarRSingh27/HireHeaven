"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef } from "react";
import Image from "next/image";
import MotionReveal from "@/components/motion-reveal";
import FreehandUnderline from "@/components/freehand-underline";

const companies = [
  { name: "ITC", src: "/company-logos/itc.svg", tone: "itc" },
  { name: "NVIDIA", src: "/company-logos/nvidia.svg", tone: "nvidia" },
  { name: "Razorpay", src: "/company-logos/razorpay.svg", tone: "razorpay" },
  { name: "Infosys", src: "/company-logos/infosys.svg", tone: "infosys" },
  { name: "Tata", src: "/company-logos/tata.svg", tone: "tata" },
  { name: "Adobe", src: "/company-logos/adobe.svg", tone: "adobe" },
  { name: "OpenAI", src: "/company-logos/openai.svg", tone: "openai" },
  { name: "Anthropic", src: "/company-logos/anthropic.svg", tone: "anthropic" },
  { name: "Google", src: "/company-logos/google.svg", tone: "google" },
  { name: "Microsoft", src: "/company-logos/microsoft.svg", tone: "microsoft" },
  { name: "Amazon", src: "/company-logos/amazon.svg", tone: "amazon" },
  { name: "Meta", src: "/company-logos/meta.svg", tone: "meta" },
] as const;

const orbitCount = companies.length * 2;
const orbitDuration = 52_000;

type OrbitGeometry = {
  width: number;
  height: number;
  radiusX: number;
  radiusY: number;
  angles: number[];
  distances: number[];
  length: number;
};

function createGeometry(isCompact: boolean): OrbitGeometry {
  const width = isCompact ? 400 : 560;
  const height = isCompact ? 320 : 360;
  const radiusX = isCompact ? 150 : 270;
  const radiusY = isCompact ? 160 : 160;
  const angles = [Math.PI];
  const distances = [0];
  const steps = 1200;
  let length = 0;

  for (let step = 1; step <= steps; step += 1) {
    const angle = Math.PI + (Math.PI * 2 * step) / steps;
    const previous = angles[step - 1];
    const dx = radiusX * (Math.cos(angle) - Math.cos(previous));
    const dy = radiusY * (Math.sin(angle) - Math.sin(previous));
    length += Math.hypot(dx, dy);
    angles.push(angle);
    distances.push(length);
  }

  return { width, height, radiusX, radiusY, angles, distances, length };
}

function pointAtDistance(geometry: OrbitGeometry, phase: number) {
  const distance = phase * geometry.length;
  let low = 0;
  let high = geometry.distances.length - 1;
  while (low < high) {
    const middle = (low + high) >> 1;
    if (geometry.distances[middle] < distance) low = middle + 1;
    else high = middle;
  }
  const upper = Math.max(1, low);
  const lower = upper - 1;
  const span = geometry.distances[upper] - geometry.distances[lower] || 1;
  const fraction = (distance - geometry.distances[lower]) / span;
  const angle = geometry.angles[lower] + (geometry.angles[upper] - geometry.angles[lower]) * fraction;

  return {
    x: geometry.width / 2 + geometry.radiusX * Math.cos(angle),
    y: geometry.height / 2 + geometry.radiusY * Math.sin(angle),
  };
}

function edgeOpacity(phase: number) {
  const fade = 0.025;
  if (phase < fade) return phase / fade;
  if (phase < 0.475) return 1;
  if (phase < 0.525) return 1 - (phase - 0.475) / 0.05;
  if (phase < 1 - fade) return 0;
  return (phase - (1 - fade)) / fade;
}

export default function CompanyOrbit() {
  const stops = useRef<Array<HTMLDivElement | null>>([]);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trackNode = track.current;
    if (!trackNode) return;

    let geometry = createGeometry(window.matchMedia("(max-width: 760px)").matches);
    let progress = 0;
    let lastFrame = 0;
    let frameId = 0;
    let inViewport = false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const layout = () => {
      stops.current.forEach((stop, index) => {
        if (!stop) return;
        const phase = (index / orbitCount + progress) % 1;
        const point = pointAtDistance(geometry, phase);
        stop.style.left = `${point.x}px`;
        stop.style.top = `${point.y}px`;
        stop.style.opacity = `${edgeOpacity(phase)}`;
      });
    };

    const stopAnimation = () => {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = 0;
      lastFrame = 0;
    };

    const tick = (timestamp: number) => {
      if (!inViewport || document.hidden || reducedMotion.matches) {
        stopAnimation();
        return;
      }
      if (lastFrame) progress = (progress + (timestamp - lastFrame) / orbitDuration) % 1;
      lastFrame = timestamp;
      layout();
      frameId = requestAnimationFrame(tick);
    };

    const startAnimation = () => {
      if (inViewport && !document.hidden && !reducedMotion.matches && !frameId) {
        frameId = requestAnimationFrame(tick);
      }
    };

    const updateGeometry = () => {
      geometry = createGeometry(window.matchMedia("(max-width: 760px)").matches);
      layout();
    };

    const handleVisibility = () => {
      if (document.hidden) stopAnimation();
      else startAnimation();
    };
    const handleMotionPreference = () => {
      layout();
      if (reducedMotion.matches) stopAnimation();
      else startAnimation();
    };

    layout();
    const observer = new IntersectionObserver(([entry]) => {
      inViewport = entry.isIntersecting;
      if (inViewport) startAnimation();
      else stopAnimation();
    }, { threshold: 0.05 });
    observer.observe(trackNode);
    window.addEventListener("resize", updateGeometry, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);
    reducedMotion.addEventListener("change", handleMotionPreference);

    return () => {
      observer.disconnect();
      stopAnimation();
      window.removeEventListener("resize", updateGeometry);
      document.removeEventListener("visibilitychange", handleVisibility);
      reducedMotion.removeEventListener("change", handleMotionPreference);
    };
  }, []);

  const initialGeometry = createGeometry(false);

  return (
    <MotionReveal as="section" className="company-orbit-section" aria-label="Companies across the opportunity landscape">
      <div className="company-orbit-copy">
        <span className="about-eyebrow">THINK A LITTLE BIGGER</span>
        <h2>A whole world<br />of <em><FreehandUnderline>what if.</FreehandUnderline></em></h2>
        <p>Technology, finance, design, and everything in between. Your skills could take you somewhere unexpected.</p>
        <small className="company-orbit-context">Company marks represent industries to explore.</small>
      </div>
      <div className="company-orbit" role="group" aria-label="Company logos orbiting HireHeaven: ITC, NVIDIA, Razorpay, Infosys, Tata, Adobe, OpenAI, Anthropic, Google, Microsoft, Amazon and Meta">
        <div className="company-orbit-arch" />
        <div className="company-orbit-track-clip">
          <div className="company-orbit-track" ref={track}>
            {Array.from({ length: orbitCount }, (_, index) => {
              const company = companies[index % companies.length];
              const point = pointAtDistance(initialGeometry, index / orbitCount);
              return (
                <div
                  className="company-orbit-stop"
                  key={`${company.name}-${index}`}
                  ref={(node) => { stops.current[index] = node; }}
                  aria-hidden="true"
                  style={{ left: `${point.x}px`, top: `${point.y}px`, opacity: edgeOpacity(index / orbitCount) } as CSSProperties}
                >
                  <span className="company-orbit-upright">
                    <span className={`company-orbit-logo ${company.tone}`}><Image src={company.src} width={64} height={64} alt="" /></span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="company-orbit-core" role="img" aria-label="HireHeaven mark">
          <Image src="/hireheaven-mark.svg" width={96} height={96} alt="" />
        </div>
      </div>
    </MotionReveal>
  );
}
