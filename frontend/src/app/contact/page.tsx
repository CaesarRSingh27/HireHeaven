"use client";

import { FormEvent, useState } from "react";
import { Clock3, Mail, MapPin, MessageCircle, Phone, Send, Sparkles } from "lucide-react";
import Image from "next/image";
import MotionReveal from "@/components/motion-reveal";

const emailAddress = "caesarkrish@gmail.com";
const whatsappNumber = "917376433661";

export default function ContactPage() {
  const [notice, setNotice] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const message = String(form.get("message") || "").trim();
    const whatsappMessage = encodeURIComponent(
      `Hello HireHeaven, I have a message for you.\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`,
    );
    setNotice("WhatsApp is opening with your message ready. Press Send in WhatsApp to deliver it.");
    window.open(`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="contact-page">
      <MotionReveal as="section" className="contact-heading">
        <span className="about-eyebrow"><Sparkles size={15} /> A note goes to a real person</span>
        <h1>Tell us what’s on <em className="page-title-highlight">your mind.</em></h1>
        <p>Something confusing, an idea to share, or a question about your next move? Write a note. We’ll pick it up from there.</p>
        <span className="contact-heading-rule" aria-hidden="true" />
      </MotionReveal>

      <MotionReveal as="section" className="contact-layout" aria-label="Contact information and message form">
        <aside className="contact-details-card">
          <div className="contact-card-heading">
            <span className="contact-icon contact-icon-peach"><MessageCircle size={20} /></span>
            <div><span className="contact-kicker">Get In Touch</span><h2>We’d Love To Hear <em className="page-title-highlight">From You</em></h2></div>
          </div>
          <p className="contact-intro">Reach out whenever you need a hand. We’ll help point you in the right direction.</p>

          <div className="contact-character-guide">
            <div className="contact-character-copy">
              <span>Chinatsu’s note</span>
              <p>Have a question? I’ll help you find the right place to start.</p>
            </div>
            <Image src="/chinatsu-anime.webp" alt="Chinatsu welcoming visitors and presenting the contact details" width={210} height={315} />
            <span className="contact-character-spark" aria-hidden="true">✦</span>
          </div>

          <a className="contact-detail-row" href="https://maps.google.com/?q=12%2F6A+Dashashwamedh+Ghat%2C+Varanasi%2C+India+221002" target="_blank" rel="noreferrer">
            <span className="contact-icon"><MapPin size={19} /></span>
            <span><small>Visit Us</small><strong>12/6A Dashashwamedh Ghat,<br />Varanasi, India 221002</strong></span>
          </a>
          <a className="contact-detail-row" href={`mailto:${emailAddress}`}>
            <span className="contact-icon"><Mail size={19} /></span>
            <span><small>Email Us</small><strong>{emailAddress}</strong></span>
          </a>
          <a className="contact-detail-row" href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer">
            <span className="contact-icon"><Phone size={19} /></span>
            <span><small>WhatsApp Us</small><strong>+91 7376433661</strong></span>
          </a>

          <div className="contact-hours">
            <span className="contact-icon"><Clock3 size={19} /></span>
            <div><small>Hours Of Operation</small>
              <p><strong>Tuesday – Saturday</strong><span>6:00 AM – 8:00 PM</span></p>
              <p><strong>Sunday</strong><span>7:00 AM – 10:00 PM</span></p>
              <p><strong>Monday</strong><span>Closed</span></p>
            </div>
          </div>
          <div className="contact-note"><Sparkles size={16} /> A good conversation can open a new door.</div>
        </aside>

        <form className="contact-form-card" onSubmit={handleSubmit}>
          <span className="contact-kicker">Send A Message</span>
          <h2>How Can We <em className="page-title-highlight">Help?</em></h2>
          <p>Share a little about what you’re looking for and we’ll get back to you.</p>
          <label htmlFor="contact-name">Your Name</label>
          <input id="contact-name" name="name" type="text" placeholder="e.g. Alex Morgan" autoComplete="name" required />
          <label htmlFor="contact-email">Your Email</label>
          <input id="contact-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
          <label htmlFor="contact-message">Your Message</label>
          <textarea id="contact-message" name="message" placeholder="Tell us how we can help…" rows={5} required />
          <button className="contact-submit" type="submit">Send Message <Send size={17} /></button>
          {notice && <p className="contact-notice" role="status">{notice}</p>}
          <small className="contact-form-footnote">Your message opens in WhatsApp addressed to +91 7376433661. Press Send in WhatsApp to deliver it.</small>
        </form>
      </MotionReveal>
    </main>
  );
}
