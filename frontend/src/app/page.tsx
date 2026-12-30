"use client";
import CarrerGuide from "@/components/carrer-guide";
import Hero from "@/components/hero";
import Loading from "@/components/loading";
import ResumeAnalyzer from "@/components/resume-analyser";
import { Button } from "@/components/ui/button";
import { useAppData } from "@/context/AppContext";
import { ArrowRight, ArrowUpRight, Compass, FileCheck2, Search, UsersRound } from "lucide-react";
import Link from "next/link";
import React from "react";
import MotionCard from "@/components/motion-card";
import CompanyOrbit from "@/components/company-orbit";
import MotionReveal from "@/components/motion-reveal";

const journeySteps = [
  { label: "LOOK AROUND", icon: Search, title: "Start with what you like doing.", text: "Role titles can be slippery. Begin with a skill, a place, or the kind of day you want.", action: "Explore open roles", href: "/jobs" },
  { label: "TELL YOUR STORY", icon: FileCheck2, title: "Put the evidence on the page.", text: "Add your experience and resume so recruiters can see the person behind the profile.", action: "Create your profile", href: "/register" },
  { label: "CHOOSE A TURN", icon: Compass, title: "Pick a next step that feels doable.", text: "Map your strengths to roles and skills worth exploring, then take one step at a time.", action: "Find your direction", href: "#career-guidance" },
];

const Home = () => {
  const { loading } = useAppData();
  if (loading) return <Loading />;
  return (
    <main className="home-page">
      <Hero />
      <section className="home-journey" aria-labelledby="home-journey-title">
        <MotionReveal className="home-section-heading">
          <span className="about-eyebrow">THE POSSIBILITIES ARE PERSONAL</span>
          <h2 id="home-journey-title">There’s more than<br />one <em>way in.</em></h2>
          <p>A role worth exploring. A story worth telling. A new direction you hadn’t considered.</p>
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
      <CompanyOrbit />
      <CarrerGuide />
      <ResumeAnalyzer />
      <section className="home-audience" aria-labelledby="home-audience-title">
        <div className="home-audience-copy">
          <span className="about-eyebrow"><UsersRound size={15} /> GOOD COMPANY STARTS HERE</span>
          <h2 id="home-audience-title">Find your people.<br /><em>Do your thing.</em></h2>
          <p>Find a role that makes sense for your life, or meet someone who could move your team forward. Start where you are.</p>
          <div className="home-audience-highlights"><span>Roles with real details</span><span>People beyond a résumé</span></div>
        </div>
        <div className="home-audience-side">
          <div className="home-audience-illustration" aria-hidden="true"><ArrowUpRight size={72} strokeWidth={1.15} /></div>
          <div className="home-audience-actions">
          <Link href="/jobs"><Button size="lg" className="gap-2">Find A Job <ArrowRight size={18} /></Button></Link>
          <Link href="/register"><Button size="lg" variant="outline" className="gap-2">Meet Your Next Hire <ArrowRight size={18} /></Button></Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
