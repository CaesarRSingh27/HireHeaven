"use client";

import Link from "next/link";
import { ArrowUpRight, Compass, FileCheck2, Search } from "lucide-react";
import TiltCard from "@/components/tilt-card";
import MotionReveal from "@/components/motion-reveal";

const cards = [
  {
    label: "Job search",
    title: "Find work",
    accent: "that fits.",
    description: "Filter open roles by location, experience, and how you want to work.",
    action: "Explore jobs",
    href: "/jobs",
    tone: "sea-glass",
    icon: Search,
  },
  {
    label: "Profile & résumé",
    title: "Show what",
    accent: "you can do.",
    description: "Give hiring teams a clear view of your experience, skills, and projects.",
    action: "Build your profile",
    href: "/register",
    tone: "brass",
    icon: FileCheck2,
  },
  {
    label: "Career guidance",
    title: "Make a",
    accent: "plan.",
    description: "Use your strengths to explore career paths and build a practical roadmap.",
    action: "Get career guidance",
    href: "#career-guidance",
    tone: "mist",
    icon: Compass,
  },
] as const;

function FlashCard({ card, index }: { card: (typeof cards)[number]; index: number }) {
  const Icon = card.icon;
  return (
    <TiltCard tone={card.tone} index={index}>
      <Link className="flash-card-face flash-card-link" href={card.href}>
        <div className="flash-card-top">
          <span>{card.label}</span>
          <Icon className="flash-card-icon" size={42} strokeWidth={1.3} aria-hidden="true" />
        </div>
        <h3>{card.title}{" "}<br /><em>{card.accent}</em></h3>
        <p>{card.description}</p>
        <span className="flash-card-action">{card.action}<ArrowUpRight size={20} aria-hidden="true" /></span>
      </Link>
    </TiltCard>
  );
}

export default function CareerFlashCards() {
  return (
    <section className="career-flashcards" aria-labelledby="career-flashcards-heading">
      <MotionReveal className="flash-deck-heading">
        <h2 id="career-flashcards-heading">Where do you<br /> <em>want to start?</em></h2>
        <p>Explore a role, put your experience on the page, or get help deciding what comes next.</p>
      </MotionReveal>
      <div className="flash-deck">
        {cards.map((card, index) => <FlashCard card={card} index={index} key={card.label} />)}
      </div>
    </section>
  );
}
