import { ArrowDownRight, ArrowRight, ArrowUpRight, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="fieldguide-hero" aria-labelledby="fieldguide-title">
      <div className="fieldguide-topline">
        <span>HIREHEAVEN <i>/</i> CAREERS &amp; PEOPLE</span>
        <span>Find work that fits the life you’re building.</span>
      </div>

      <div className="fieldguide-layout">
        <div className="fieldguide-copy">
          <span className="fieldguide-kicker"><i /> For your next career move</span>
          <h1 id="fieldguide-title">Find a role<br />for the life<br /><em>you’re making.</em></h1>
          <p>Good work fits more than a job title. Search open roles, shape your story, and make a move that feels right for where you are.</p>

          <form action="/jobs" method="get" className="fieldguide-search" role="search">
            <Search size={21} aria-hidden="true" />
            <label className="sr-only" htmlFor="fieldguide-query">Search roles, skills, or companies</label>
            <input id="fieldguide-query" name="title" placeholder="Role, skill, or company" autoComplete="off" />
            <button type="submit"><span>Find work</span><ArrowRight size={19} /></button>
          </form>

          <div className="fieldguide-shortcuts">
            <span>Start with</span>
            <Link href="/jobs?experience=0">Entry-level roles <ArrowDownRight size={14} /></Link>
            <Link href="/jobs?work_location=Remote">Remote work <ArrowDownRight size={14} /></Link>
          </div>

          <div className="fieldguide-footnote">
            <span>For candidates, recruiters, and campus teams.</span>
            <Link href="/about" aria-label="Read about HireHeaven"><ArrowRight size={18} /></Link>
          </div>
        </div>

        <div className="fieldguide-stage">
          <div className="fieldguide-ink-block" aria-hidden="true" />
          <div className="fieldguide-photo-frame">
            <Image src="/hero.jpeg" alt="A professional in a bright, modern workplace" width={500} height={333} priority sizes="(max-width: 760px) 90vw, 42vw" />
            <div className="fieldguide-photo-caption"><span>PEOPLE, FIRST</span><span>Work is part of a life.</span></div>
          </div>
          <svg className="fieldguide-route" viewBox="0 0 600 520" fill="none" aria-hidden="true">
            <path className="fieldguide-route-dash" d="M27 440C94 444 106 359 173 367c78 9 41 84 111 72 69-12 40-104 100-130 58-25 125 21 178-53 37-51 12-107-21-156" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 9" />
            <circle cx="27" cy="440" r="6" fill="currentColor" />
            <circle cx="541" cy="100" r="6" fill="currentColor" />
          </svg>
          <div className="fieldguide-note fieldguide-note-top"><span>MAKE YOUR<br />NEXT MOVE</span><ArrowDownRight size={17} /></div>
          <div className="fieldguide-note fieldguide-note-bottom"><span>There’s more to you<br />than a job title.</span></div>
          <Link href="/jobs" className="fieldguide-side-label">Browse open roles <ArrowUpRight size={13} /></Link>
        </div>
      </div>

      <div className="fieldguide-ribbon" aria-label="Explore roles, build your profile, and plan what comes next">
        <div className="fieldguide-ribbon-track" aria-hidden="true">
          {[0, 1].map((copy) => (
            <span className="fieldguide-ribbon-copy" key={copy}>
              <b>EXPLORE ROLES</b><i /><b>BUILD YOUR STORY</b><i /><b>MAKE YOUR NEXT MOVE</b><i />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
