import { ArrowRight, BriefcaseBusiness, Check, Compass, MapPin, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Button } from "./ui/button";

function TalentIllustration() {
  return (
    <div className="hero-art" aria-label="Mikasa, the HireHeaven career guide">
      <div className="hero-art-panel">
        <div className="guide-orbit guide-orbit-one" aria-hidden="true" />
        <div className="guide-orbit guide-orbit-two" aria-hidden="true" />
        <Image
          className="talent-character"
          src="/mikasa-guide.png"
          alt="Mikasa, the animated HireHeaven career guide"
          width={1536}
          height={1024}
          priority
        />

        <div className="hero-art-note" aria-hidden="true">
          <span>Start anywhere</span>
          <strong>The route is yours</strong>
          <i />
        </div>

        <div className="floating-card floating-card-match">
          <div className="floating-icon"><Check size={18} /></div>
          <div><strong>One good lead</strong><span>Can change the whole route</span></div>
        </div>
        <div className="floating-card floating-card-role">
          <div className="floating-icon"><BriefcaseBusiness size={18} /></div>
          <div><strong>Take the next turn</strong><span>Leave the rest of the map open</span></div>
        </div>
        <span className="guide-spark guide-spark-one" aria-hidden="true">✦</span>
        <span className="guide-spark guide-spark-two" aria-hidden="true">✦</span>
      </div>
    </div>
  );
}

const Hero = () => (
  <section className="hero-shell">
    <div className="hero-grid">
      <div className="hero-copy">
        <div className="hero-kicker">
          <span className="hero-kicker-mark"><MapPin size={13} /></span>
          The HireHeaven wayfinder
        </div>
        <h1 className="hero-title">
          <span className="hero-title-line"><span>Good work</span> <span>finds</span></span>
          <span className="hero-title-accent"><span>its people.</span></span>
        </h1>
        <p className="hero-description">
          Some people start with a role. Others start with a question, a skill,
          or a message from a friend. Find one useful lead and let the rest of
          the map unfold.
        </p>

        <div className="hero-actions">
          <Link href="/jobs">
            <Button size="lg" className="gap-2">
              <Search size={18} /> Explore jobs
              <ArrowRight size={18} />
            </Button>
          </Link>
          <Link href="/about">
            <Button variant="outline" size="lg" className="gap-2">
              <Compass size={18} /> Meet HireHeaven
            </Button>
          </Link>
        </div>

        <div className="hero-proof" aria-label="Platform highlights">
          <span className="hero-proof-item"><Check size={15} /> Free to explore</span>
          <span className="hero-proof-item"><Check size={15} /> Built for people and teams</span>
          <span className="hero-proof-item"><Check size={15} /> AI career tools</span>
        </div>
        <div className="hero-colophon">
          <span>YOUR STARTING POINT</span>
          <span>Built for wherever your work takes you.</span>
        </div>
      </div>

      <TalentIllustration />
    </div>
  </section>
);

export default Hero;
