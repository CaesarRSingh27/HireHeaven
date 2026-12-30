import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="hh-footer">
      <div className="hh-footer-main">
        <div><Link href="/" className="hh-footer-brand">HireHeaven<ArrowUpRight size={18} /></Link><p>Good work.<br /><em>Great company.</em></p></div>
        <nav aria-label="Explore HireHeaven"><span>MAKE YOUR MOVE</span><Link href="/jobs">Find a job <ArrowUpRight size={15} /></Link><Link href="/workspace">Your workspace <ArrowUpRight size={15} /></Link><Link href="/subscribe">Explore plans <ArrowUpRight size={15} /></Link></nav>
        <nav aria-label="About HireHeaven"><span>GET TO KNOW US</span><Link href="/about">Our story <ArrowUpRight size={15} /></Link><Link href="/contact">Say hello <ArrowUpRight size={15} /></Link><Link href="/register">Join HireHeaven <ArrowUpRight size={15} /></Link></nav>
      </div>
      <div className="hh-footer-bottom"><span>© {new Date().getFullYear()} HireHeaven</span><span>For wherever work takes you.</span><a href="mailto:caesarkrish@gmail.com">Let’s talk <ArrowUpRight size={14} /></a></div>
    </footer>
  );
}
