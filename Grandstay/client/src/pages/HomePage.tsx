import { ArrowDown, ArrowRight, ArrowUpRight, Compass, Leaf, Sparkles } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import BookingSearch from "../components/BookingSearch";
import StayCard from "../components/StayCard";
import { destinations, stays } from "../data/stays";
import type { BookingSearch as BookingSearchValues, Stay } from "../types";

function queryForBooking(values: Partial<BookingSearchValues> & { stay?: string }) {
  const query = new URLSearchParams();
  Object.entries(values).forEach(([key, value]) => {
    if (value !== undefined && value !== "") query.set(key, String(value));
  });
  if (values.stay) {
    const checkIn = new Date();
    checkIn.setDate(checkIn.getDate() + 14);
    const checkOut = new Date(checkIn);
    checkOut.setDate(checkOut.getDate() + 3);
    const formatDate = (date: Date) => new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    query.set("checkIn", formatDate(checkIn));
    query.set("checkOut", formatDate(checkOut));
    query.set("guests", "2");
  }
  return `/booking${query.size ? `?${query.toString()}` : ""}`;
}

export default function HomePage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  function handleSearch(values: BookingSearchValues) {
    navigate(queryForBooking(values));
  }

  function openStay(stay: Stay) {
    const bookingUrl = queryForBooking({ stay: stay.id });
    navigate(user ? bookingUrl : `/login?returnTo=${encodeURIComponent(bookingUrl)}`);
  }

  return (
    <>
      <section className="hero-section" id="home">
        <div className="hero-image" />
        <div className="hero-grain" />
        <div className="home-hero-content">
          <p className="hero-kicker"><span /> A better kind of getting away</p>
          <h1>Find your place<br />in the <em>world.</em></h1>
          <p className="hero-subtitle">A slower morning. A different view. Stays that make the journey feel like yours.</p>
          <a className="hero-discover" href="#destinations">Find your somewhere <ArrowDown size={16} /></a>
        </div>
        <div className="hero-side-note"><span>01 — 04</span><i /> Thoughtfully found, never ordinary</div>
        <div className="hero-bottom-note"><span>GOA · INDIA</span><span>15°29' N&nbsp; 73°49' E</span></div>
        <BookingSearch onSearch={handleSearch} />
      </section>

      <section className="intro-section section-shell" id="story">
        <div className="intro-left">
          <p className="eyebrow">More than a room key</p>
          <h2>Some trips just<br />feel like <em>you.</em></h2>
        </div>
        <div className="intro-right">
          <p className="intro-copy">A sun-warmed courtyard. The café the locals keep to themselves. That feeling of arriving somewhere and somehow already belonging.</p>
          <p>We bring together India's most characterful stays, so you can spend less time scrolling and more time being there.</p>
          <Link className="text-link" to="/about">Get to know Grandstay <ArrowUpRight size={16} /></Link>
        </div>
        <span className="intro-mark">G.</span>
      </section>

      <section className="destinations-section" id="destinations">
        <div className="section-shell">
          <div className="section-heading">
            <div><p className="eyebrow">A few places to begin</p><h2>Where will the day <em>take you?</em></h2></div>
            <Link className="text-link desktop-link" to="/booking">Explore all stays <ArrowRight size={16} /></Link>
          </div>
          <div className="destination-grid">
            {destinations.map((destination, index) => (
              <button
                className={`destination-card destination-card-${index + 1}`}
                type="button"
                key={destination.name}
                onClick={() => navigate(queryForBooking({ destination: destination.name }))}
                aria-label={`Explore stays in ${destination.name}`}
              >
                <img src={destination.image} alt="" loading="lazy" />
                <span className="destination-shade" />
                <span className="destination-copy"><small>{destination.note}</small><strong>{destination.name}</strong></span>
                <span className="destination-arrow"><ArrowUpRight size={19} /></span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="stays-section section-shell" id="stays">
        <div className="section-heading">
          <div><p className="eyebrow">Handpicked, just for you</p><h2>Stay somewhere <em>special.</em></h2></div>
          <div className="stays-side-note"><span className="gold-dot" /> Every stay, personally considered</div>
        </div>
        <div className="stays-grid">
          {stays.slice(0, 4).map((stay, index) => (
            <StayCard key={stay.id} stay={stay} onBook={openStay} featured={index === 0} />
          ))}
        </div>
        <div className="stays-footnote">
          <span>Showing 4 thoughtfully chosen stays</span>
          <Link className="text-link" to="/booking">See every stay <ArrowUpRight size={16} /></Link>
        </div>
      </section>

      <section className="manifesto-section" id="journal">
        <div className="manifesto-photo">
          <img src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1800&q=85" alt="Golden evening light falling over the ocean" loading="lazy" />
          <span className="photo-caption">A little further from the everyday · Goa</span>
        </div>
        <div className="manifesto-copy">
          <p className="eyebrow"><Sparkles size={14} /> The Grandstay feeling</p>
          <h2>Go a little<br />off <em>script.</em></h2>
          <p>We think the best trips leave a little room for the unexpected. A detour down the pretty lane. An extra day because why not. A place that just gets you.</p>
          <Link className="btn manifesto-button" to="/about">A note on how we travel <ArrowUpRight size={16} /></Link>
          <div className="manifesto-perks">
            <div><Leaf size={17} /><span>Locally loved<br />places</span></div>
            <div><Compass size={17} /><span>Personally<br />picked stays</span></div>
            <div><Sparkles size={17} /><span>Little details,<br />thought through</span></div>
          </div>
        </div>
      </section>

      <section className="quote-section">
        <span className="quote-mark">“</span>
        <blockquote>The kind of place you almost<br />don’t want to tell anyone about.</blockquote>
        <p>— Meera & Arjun, Goa guests</p>
        <div className="quote-dots"><i className="active" /><i /><i /><i /></div>
      </section>

      <section className="closing-section">
        <div><p className="eyebrow">Your next story starts somewhere</p><h2>Let's find <em>your place.</em></h2></div>
        <Link className="closing-button" to="/booking">Start exploring <ArrowUpRight size={17} /></Link>
      </section>
    </>
  );
}
