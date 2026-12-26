import { useState, type FormEvent } from "react";
import { ArrowUpRight, Instagram, Send } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  const [newsletterMessage, setNewsletterMessage] = useState("");

  function handleNewsletterSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNewsletterMessage("Thanks for your interest. Newsletter sign-up will be available when the server is connected.");
  }

  return (
    <footer className="site-footer" id="contact">
      <div className="footer-top">
        <div className="footer-brand">
          <Link className="wordmark footer-wordmark" to="/">grandstay<span className="wordmark-dot">.</span></Link>
          <p>For the places that stay with you.</p>
          <a className="footer-mail" href="mailto:hello@grandstay.in">hello@grandstay.in <ArrowUpRight size={15} /></a>
        </div>
        <div className="footer-column">
          <h3>Find your way</h3>
          <Link to="/booking">Our stays</Link>
          <Link to="/booking">Destinations</Link>
          <Link to="/bookings">My bookings</Link>
          <Link to="/about">Our story</Link>
        </div>
        <div className="footer-column">
          <h3>The little things</h3>
          <Link to="/about">Travel notes</Link>
          <Link to="/contacts">Get in touch</Link>
          <a href="mailto:hello@grandstay.in">Become a host</a>
        </div>
        <div className="footer-newsletter">
          <h3>A good note, now and then.</h3>
          <p>Slow travel inspiration, thoughtful stays, no noise.</p>
          <form onSubmit={handleNewsletterSubmit}>
            <label className="sr-only" htmlFor="newsletter-email">Your email address</label>
            <input id="newsletter-email" type="email" placeholder="Your email address" required />
            <button type="submit" aria-label="Subscribe"><Send size={16} /></button>
          </form>
          <span className="newsletter-note" aria-live="polite">
            {newsletterMessage || "We’ll only write when we have something lovely to share."}
          </span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2025 Grandstay. Made for getting away.</span>
        <div><Link to="/contacts">Privacy</Link><Link to="/contacts">Terms</Link><a href="https://instagram.com" aria-label="Instagram"><Instagram size={16} /></a></div>
      </div>
    </footer>
  );
}
