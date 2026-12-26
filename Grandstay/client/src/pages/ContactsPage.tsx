import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const questions = [
  { question: "Can I change my dates after booking?", answer: "Of course, plans have a way of changing. These demo stays aren’t connected to a live booking system yet, so get in touch and our future team will help with changes." },
  { question: "Are the prices shown per room?", answer: "Yes. The prices shown on our sample stay cards are illustrative per-room, per-night rates in Indian rupees. Final availability, fees, and pricing will be confirmed by the live booking service." },
  { question: "Can you help me choose a stay?", answer: "That’s one of our favourite things. Tell us a little about the trip—slow mornings, a beach nearby, a table worth travelling for—and we’ll help you find your kind of place." },
  { question: "Does the demo checkout take payment?", answer: "No. Checkout is just a UI preview. It does not collect card details, contact a payment provider, or make a reservation with a hotel." },
];

export default function ContactsPage() {
  const [submitted, setSubmitted] = useState(false);

  function submitMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="inner-page contacts-page">
      <section className="contact-intro section-shell">
        <div>
          <p className="eyebrow">A real person, just around the corner</p>
          <h1>We’re all <em>ears.</em></h1>
          <p>Big trip, little question, found a place you can’t stop thinking about? We’d love to hear from you.</p>
          <a className="contact-scroll-link" href="#send-a-note">Send us a note <ArrowUpRight size={16} /></a>
        </div>
        <div className="contact-intro-note"><MessageCircle size={23} /><span>Good conversations<br />make good journeys.</span></div>
      </section>

      <section className="contact-body section-shell" id="send-a-note">
        <div className="contact-form-panel">
          <p className="eyebrow">Drop us a line</p>
          <h2>What’s on your <em>mind?</em></h2>
          {submitted ? (
            <div className="contact-success" role="status">
              <span><Check size={20} /></span>
              <h3>Thanks for saying hello.</h3>
              <p>This is a frontend preview, so your note hasn’t been sent anywhere. We’ll connect this form to the Grandstay team when the server is ready.</p>
              <button type="button" className="text-link" onClick={() => setSubmitted(false)}>Write another note <ArrowUpRight size={15} /></button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={submitMessage}>
              <div className="form-two-col">
                <label>Your name<input name="name" autoComplete="name" placeholder="The name we should know you by" required /></label>
                <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
              </div>
              <label>What’s this about?
                <select name="topic" defaultValue="trip">
                  <option value="trip">Planning a trip</option>
                  <option value="booking">A booking question</option>
                  <option value="host">I’d like to host</option>
                  <option value="other">Something else entirely</option>
                </select>
              </label>
              <label>Your note<textarea name="message" rows={5} placeholder="Tell us a little about it…" required /></label>
              <button className="contact-submit btn btn-primary" type="submit">Send your note <ArrowUpRight size={16} /></button>
              <span className="form-demo-note">Preview only — this form isn’t connected to a server yet.</span>
            </form>
          )}
        </div>

        <aside className="contact-aside">
          <div className="contact-details-card">
            <p className="eyebrow">The little details</p>
            <a href="mailto:hello@grandstay.in"><Mail size={17} /><span><small>Write us a note</small><strong>hello@grandstay.in</strong></span><ArrowUpRight size={15} /></a>
            <a href="tel:+918000000000"><Phone size={17} /><span><small>Give us a ring</small><strong>+91 80000 00000</strong></span><ArrowUpRight size={15} /></a>
            <div><Clock3 size={17} /><span><small>When we’re around</small><strong>Mon – Sat · 9:30 am – 6 pm IST</strong></span></div>
            <div><MapPin size={17} /><span><small>From our little corner</small><strong>India, with love</strong></span></div>
          </div>
          <div className="contact-side-note"><span>“</span><p>We may be a little slow on Sundays. We’re probably out finding the next lovely place.</p></div>
        </aside>
      </section>

      <section className="faq-section">
        <div className="faq-inner section-shell">
          <div className="faq-heading"><p className="eyebrow">A few quick answers</p><h2>Wondering <em>about something?</em></h2><p>If your question isn’t here, send us a note. We’re listening.</p><Link className="text-link" to="/booking">See our stays <ArrowUpRight size={15} /></Link></div>
          <div className="faq-list">
            {questions.map((item, index) => (
              <details className="faq-item" key={item.question} open={index === 0}>
                <summary>{item.question}<span>+</span></summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
