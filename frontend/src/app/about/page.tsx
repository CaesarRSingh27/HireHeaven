import { ArrowRight, ArrowUpRight, FileCheck2, HeartHandshake, Search, Target, Compass, UsersRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Button } from "@/components/ui/button";
import MotionReveal from "@/components/motion-reveal";
import TiltCard from "@/components/tilt-card";

const values = [
  {
    icon: HeartHandshake,
    title: "People, before profiles",
    description: "Every search starts with a person, a goal, and a story worth noticing.",
    tone: "linen",
  },
  {
    icon: Target,
    title: "The right fit matters",
    description: "Find roles and teams that align with your strengths and the way you want to grow.",
    tone: "ink",
  },
  {
    icon: Compass,
    title: "Progress, your way",
    description: "Take a useful next step with tools that make room for your own pace and ambition.",
    tone: "sea-glass",
  },
] as const;

const journey = [
  { icon: Search, title: "Find your kind of work.", text: "Explore openings by role and discover teams where your strengths can shine.", action: "Explore roles", href: "/jobs", tone: "mist" },
  { icon: FileCheck2, title: "Tell your story well.", text: "Build a profile and resume that make your experience easy to see.", action: "Create a profile", href: "/register", tone: "brass" },
  { icon: UsersRound, title: "Make a real connection.", text: "Bring people and teams closer, then plan the next step with confidence.", action: "Get career guidance", href: "/#career-guidance", tone: "sea-glass" },
] as const;

const About = () => (
  <main className="about-page">
    <section className="about-hero">
      <MotionReveal className="about-hero-copy">
        <span className="about-eyebrow">About HireHeaven</span>
        <h1>Good work starts with <em className="page-title-highlight">a better match.</em></h1>
        <p>
          We help people find work they can grow into and help teams see the experience behind each application.
        </p>
        <div className="about-hero-actions">
          <Button asChild size="lg"><Link href="/jobs">Explore jobs <ArrowRight size={18} /></Link></Button>
        </div>
      </MotionReveal>

      <MotionReveal className="about-visual-wrap layered-artwork">
        <div className="about-photo-frame">
          <Image
            src="/about-workspace.webp"
            fill
            priority
            sizes="(max-width: 900px) 100vw, 48vw"
            className="about-photo"
            alt="A bright workspace ready for the next big idea"
          />
          <Image
            src="/trissy-anime.webp"
            width={250}
            height={375}
            className="about-character-guide"
            alt="Trissy presenting the next career step"
          />
        </div>
      </MotionReveal>
    </section>

    <MotionReveal as="section" className="about-story" aria-labelledby="about-story-title">
      <div className="about-story-heading">
        <span className="about-eyebrow">Our mission</span>
        <h2 id="about-story-title">Make hiring <em>more human.</em></h2>
      </div>
      <div className="about-story-copy">
        <p className="about-story-lead">
          Candidates deserve to know what they’re applying for. Recruiters need enough context to see what someone can bring to a team.
        </p>
        <p>
          We bring clear listings, profiles, and career tools into one place so both sides can make better decisions.
        </p>
      </div>
    </MotionReveal>

    <section className="about-journey" aria-labelledby="about-journey-title">
      <MotionReveal className="about-section-heading">
        <h2 id="about-journey-title">How HireHeaven <em className="page-title-highlight">helps.</em></h2>
      </MotionReveal>
      <div className="flash-deck about-flash-deck">
        {journey.map(({ icon: Icon, title, text, action, href, tone }, index) => (
          <TiltCard tone={tone} key={title} index={index}>
            <Link className="flash-card-face about-flash-card" href={href}>
              <Icon className="flash-card-icon" size={32} strokeWidth={1.4} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="flash-card-action">{action}<ArrowUpRight size={18} aria-hidden="true" /></span>
            </Link>
          </TiltCard>
        ))}
      </div>
    </section>

    <section className="about-values" aria-labelledby="about-values-title">
      <MotionReveal className="about-section-heading">
        <h2 id="about-values-title">What we <em className="page-title-highlight">believe.</em></h2>
      </MotionReveal>
      <div className="flash-deck about-flash-deck">
        {values.map(({ icon: Icon, title, description, tone }, index) => (
          <TiltCard tone={tone} key={title} index={index}>
            <div className="flash-card-face about-flash-card about-flash-value">
              <Icon className="flash-card-icon" size={32} strokeWidth={1.4} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </TiltCard>
        ))}
      </div>
    </section>

    <MotionReveal as="section" className="about-cta">
      <div className="about-cta-orbit" aria-hidden="true" />
      <div className="about-cta-copy">
        <h2>Find your next role.</h2>
      </div>
      <div className="about-cta-character"><Image src="/trissy-anime.webp" width={230} height={345} alt="Trissy presenting the next career opportunity" /></div>
      <Button asChild variant="outline" size="lg" className="about-cta-link">
        <Link href="/jobs">Browse openings <ArrowRight size={18} /></Link>
      </Button>
    </MotionReveal>
  </main>
);

export default About;
