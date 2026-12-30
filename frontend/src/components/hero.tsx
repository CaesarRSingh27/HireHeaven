import { ArrowDown, ArrowUpRight, Check, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

function OpportunityIllustration() {
  return (
    <div className="opportunity-art" aria-label="A collection of possibilities, from your first role to a fresh start">
      <div className="opportunity-disc" aria-hidden="true"><svg viewBox="0 0 180 180"><path d="M90 10 105 61 150 30 119 75 170 90 119 105 150 150 105 119 90 170 75 119 30 150 61 105 10 90 61 75 30 30 75 61Z" fill="currentColor" /></svg></div>
      <div className="opportunity-door" aria-hidden="true"><span /><i /><b>OPEN TO<br />WHAT’S NEXT.</b></div>
      <div className="opportunity-line" aria-hidden="true"><svg viewBox="0 0 500 400" fill="none"><path d="M12 320C160 455 340 360 254 213C179 85 373 13 478 76" stroke="currentColor" strokeWidth="2" strokeDasharray="5 7"/><path d="m461 56 18 20-28 4" stroke="currentColor" strokeWidth="2" /></svg></div>
      <Link href="/jobs" className="opportunity-ticket"><span>YOUR NEXT CHAPTER</span><strong>Admit<br /><em>yourself.</em></strong><ArrowUpRight size={28} /><small>No perfect plan required.</small></Link>
      <div className="opportunity-guide"><Image src="/mikasa-guide.png" alt="Mikasa, your career guide" width={160} height={160} priority /><span>A little guidance.<br /><b>A lot of possibility.</b></span><Check size={16} /></div>
      <span className="opportunity-caption" aria-hidden="true">A DIFFERENT KIND OF JOB SEARCH ↗</span>
      <span className="opportunity-handnote" aria-hidden="true">Make a little room<br />for a big idea.</span>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="arrival-hero" aria-labelledby="arrival-title">
      <div className="arrival-grid">
        <div className="arrival-copy">
          <span className="arrival-eyebrow"><i /> GOOD PEOPLE. GOOD WORK.</span>
          <h1 id="arrival-title">A place for<br />your next<br /><em>big thing.</em><span className="arrival-asterisk" aria-hidden="true">✳</span></h1>
          <p>The first job. A fresh start. A team that gets you.<br className="arrival-desktop-break" /> Whatever you’re working towards, start here.</p>
          <form action="/jobs" method="get" className="arrival-search" role="search">
            <Search size={20} aria-hidden="true" />
            <label className="sr-only" htmlFor="arrival-query">Search jobs by role or keyword</label>
            <input id="arrival-query" name="title" placeholder="What do you want to do?" autoComplete="off" />
            <button type="submit" aria-label="Find jobs"><ArrowUpRight size={24} /></button>
          </form>
          <div className="arrival-shortcuts"><span>A few ways in</span><Link href="/jobs?experience=0">Your first role <ArrowUpRight size={13} /></Link><Link href="/jobs?work_location=Remote">Remote work <ArrowUpRight size={13} /></Link></div>
          <div className="arrival-footnote"><span>Built for people.<br /><b>Room for ambition.</b></span><a href="#home-journey-title" aria-label="Discover how HireHeaven works"><ArrowDown size={20} /></a></div>
        </div>
        <OpportunityIllustration />
      </div>
      <div className="arrival-ribbon" aria-hidden="true"><span>YOUR SKILLS</span><i>↗</i><span>NEW POSSIBILITIES</span><i>✳</i><span>A BETTER FIT</span><i>↗</i><span>YOUR NEXT CHAPTER</span></div>
    </section>
  );
}
