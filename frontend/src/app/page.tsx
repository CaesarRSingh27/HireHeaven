"use client";
import CarrerGuide from "@/components/carrer-guide";
import Hero from "@/components/hero";
import Loading from "@/components/loading";
import ResumeAnalyzer from "@/components/resume-analyser";
import { Button } from "@/components/ui/button";
import { useAppData } from "@/context/AppContext";
import { ArrowRight, Compass, FileCheck2, Search, Sparkles, UsersRound } from "lucide-react";
import Link from "next/link";
import React from "react";
import MotionCard from "@/components/motion-card";
import CompanyOrbit from "@/components/company-orbit";
import MotionReveal from "@/components/motion-reveal";

const journeySteps = [
  { label: "LOOK AROUND", icon: Search, title: "Browse without a perfect plan.", text: "Search by role, place, or the bits of work you actually like doing. You can figure out the title as you go.", action: "Explore open roles", href: "/jobs" },
  { label: "TELL YOUR STORY", icon: FileCheck2, title: "Show the work behind the title.", text: "Give your experience context, save your resume, and make it easier for the right people to see what you bring.", action: "Create your profile", href: "/register" },
  { label: "CHOOSE A TURN", icon: Compass, title: "Try one useful next step.", text: "Use your strengths to decide what to learn, explore, or ask about next. The whole map can wait.", action: "Find your direction", href: "#career-guidance" },
];

const Home = () => {
  const { loading } = useAppData();
  if (loading) return <Loading />;
  return (
    <div>
      <Hero />
      <CompanyOrbit />
      <section className="home-journey" aria-labelledby="home-journey-title">
        <MotionReveal className="home-section-heading">
          <span className="about-eyebrow"><Sparkles size={15} /> A map with room to wander</span>
          <h2 id="home-journey-title">One move at a time. <em>That’s enough.</em></h2>
          <p>Look around, put your experience into words, and see which direction feels worth a closer look.</p>
        </MotionReveal>
        <div className="home-journey-grid">
          {journeySteps.map(({ label, icon: Icon, title, text, action, href }) => (
            <MotionCard className="home-journey-card" key={label} delay={journeySteps.findIndex((step) => step.label === label) * 90}>
              <div className="home-journey-top"><span className="home-journey-icon"><Icon size={20} /></span></div>
              <span className="home-journey-kicker">{label}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <Link className="home-journey-action" href={href}>{action}<ArrowRight size={16} /></Link>
            </MotionCard>
          ))}
        </div>
      </section>
      <CarrerGuide />
      <ResumeAnalyzer />
      <section className="home-audience" aria-labelledby="home-audience-title">
        <div className="home-audience-copy">
          <span className="about-eyebrow"><UsersRound size={15} /> For people looking, and teams looking too</span>
          <h2 id="home-audience-title">A good match starts with <em>a conversation.</em></h2>
          <p>Find a role that makes sense for your life, or meet someone who could move your team forward. Start where you are.</p>
          <div className="home-audience-highlights"><span>Roles with real details</span><span>People beyond a résumé</span></div>
        </div>
        <div className="home-audience-side">
          <div className="home-audience-illustration" aria-hidden="true"><span>HH / WAYFINDER</span><strong>Meet at<br /><em>the next turn.</em></strong><i>↗</i></div>
          <div className="home-audience-actions">
          <Link href="/jobs"><Button size="lg" className="gap-2">Find A Job <ArrowRight size={18} /></Button></Link>
          <Link href="/register"><Button size="lg" variant="outline" className="gap-2">Meet Your Next Hire <ArrowRight size={18} /></Button></Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
