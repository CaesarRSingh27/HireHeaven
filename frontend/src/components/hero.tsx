import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import FreehandUnderline from "@/components/freehand-underline";

export default function Hero() {
  return (
    <section className="campaign-hero" aria-labelledby="campaign-title">
      <div className="campaign-art" aria-hidden="true">
        <Image src="/career-sculpture-clear.png" fill preload alt="" sizes="(max-width: 720px) 100vw, 62vw" />
      </div>
      <div className="campaign-content">
        <p className="campaign-kicker">The career platform for what’s next</p>
        <h1 id="campaign-title">
          Find work with{" "}<br />
          <em><FreehandUnderline>room to grow.</FreehandUnderline></em>
        </h1>
        <p className="campaign-description">
          Find open roles, build a profile that shows what you can do, and get help planning your next move.
        </p>
        <form action="/jobs" method="get" className="campaign-search" role="search">
          <label className="sr-only" htmlFor="career-query">Job title</label>
          <Search size={20} aria-hidden="true" />
          <input id="career-query" name="title" placeholder="Try “product designer”" type="search" autoComplete="off" />
          <button type="submit">Search jobs <ArrowRight size={18} aria-hidden="true" /></button>
        </form>
        <div className="campaign-shortcuts" aria-label="Popular job filters">
          <Link href="/jobs?experience=0">Entry-level <ArrowUpRight size={14} aria-hidden="true" /></Link>
          <Link href="/jobs?work_location=Remote">Remote <ArrowUpRight size={14} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
