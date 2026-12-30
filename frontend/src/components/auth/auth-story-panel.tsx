import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";

type AuthStoryPanelProps = {
  mode: "sign-in" | "join";
};

export default function AuthStoryPanel({ mode }: AuthStoryPanelProps) {
  const isJoin = mode === "join";

  return (
    <aside className="auth-story-panel" aria-label="A note from HireHeaven">
      <div className="auth-story-masthead">
        <span className="auth-story-monogram" aria-hidden="true">H</span>
        <span>THE WORK MAP</span>
      </div>
      <div className="auth-story-copy">
        <span className="auth-story-note"><Sparkles size={14} /> Take a breath. Find your bearings.</span>
        <h2>{isJoin ? <>A new chapter can start <em>right here.</em></> : <>Your next move should feel <em>like yours.</em></>}</h2>
        <p>{isJoin
          ? "Bring your story, your ambition, and your own definition of good work. We’ll help with the next step."
          : "A calmer place to keep the search, the small wins, and the people who could change what comes next."}</p>
      </div>
      <div className="auth-story-signoff">
        <span className="auth-story-rule" aria-hidden="true" />
        <span>NO PERFECT ROUTE REQUIRED</span>
        <ArrowUpRight size={17} aria-hidden="true" />
      </div>
      <div className="auth-story-portrait" aria-hidden="true">
        <Image src="/trissy-anime.webp" alt="" width={300} height={450} priority />
        <span>For whatever comes next</span>
      </div>
      <span className="auth-story-index" aria-hidden="true">HH · WORK MAP</span>
    </aside>
  );
}
