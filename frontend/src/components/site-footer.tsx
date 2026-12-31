import Link from "next/link";
import Image from "next/image";

export default function SiteFooter() {
  return (
    <footer className="hh-footer">
      <div className="hh-footer-main">
        <div className="hh-footer-intro">
          <Link href="/" className="hh-footer-brand">
            <Image src="/hireheaven-mark.svg" width={36} height={36} alt="" />
            <span className="hh-footer-brand-copy">
              <span className="hh-brand-wordmark hh-footer-wordmark"><span className="hh-brand-initial">H</span>ire<span className="hh-brand-initial">H</span>eaven</span>
              <small>CAREERS, ELEVATED</small>
            </span>
          </Link>
          <p>Good work.<br /><em>Great company.</em></p>
        </div>
        <nav aria-label="Explore HireHeaven">
          <span>MAKE YOUR MOVE</span>
          <Link href="/jobs"><span>Find a job</span></Link>
          <Link href="/workspace"><span>Your workspace</span></Link>
          <Link href="/subscribe"><span>Explore plans</span></Link>
        </nav>
        <nav aria-label="About HireHeaven">
          <span>GET TO KNOW US</span>
          <Link href="/about"><span>Our story</span></Link>
          <Link href="/contact"><span>Say hello</span></Link>
          <Link href="/register"><span>Join HireHeaven</span></Link>
        </nav>
      </div>
      <div className="hh-footer-bottom"><span>© {new Date().getFullYear()} HireHeaven</span><span>For wherever work takes you.</span><a href="mailto:caesarkrish@gmail.com">Let’s talk</a></div>
    </footer>
  );
}
