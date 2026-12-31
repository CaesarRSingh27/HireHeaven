import CarrerGuide from "@/components/carrer-guide";
import Hero from "@/components/hero";
import ResumeAnalyzer from "@/components/resume-analyser";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import CompanyOrbit from "@/components/company-orbit";
import CareerFlashCards from "@/components/career-flash-cards";
import MotionReveal from "@/components/motion-reveal";

export default function Home() {
  return (
    <main className="home-page">
      <Hero />
      <CareerFlashCards />
      <CompanyOrbit />
      <CarrerGuide />
      <ResumeAnalyzer />
      <MotionReveal as="section" className="home-audience" aria-labelledby="home-audience-title">
        <div className="home-audience-copy">
          <h2 id="home-audience-title">A good match <em>goes both ways.</em></h2>
          <p>Find a role that fits your strengths, or meet someone who can move your team forward.</p>
        </div>
        <div className="home-audience-side">
          <div className="home-audience-illustration" aria-hidden="true">
            <span className="audience-art-eyebrow">PEOPLE / POSSIBILITIES</span>
            <span className="audience-art-phrase">Good work, <em>together.</em></span>
            <span className="audience-art-footer">CAREERS, ELEVATED · HIREHEAVEN</span>
          </div>
          <div className="home-audience-actions">
            <Button asChild size="lg"><Link href="/jobs">Find a job</Link></Button>
            <Button asChild size="lg" variant="outline"><Link href="/register">Start hiring</Link></Button>
          </div>
        </div>
      </MotionReveal>
    </main>
  );
}
