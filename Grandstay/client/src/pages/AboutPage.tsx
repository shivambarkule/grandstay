import { ArrowDown, ArrowUpRight, Compass, Heart, Leaf, MapPin, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const principles = [
  { icon: <Heart size={20} />, number: "01", title: "Feeling over star ratings", text: "A place can be five-star and still leave you cold. We look for warmth, character, and the details that make a stay yours." },
  { icon: <MapPin size={20} />, number: "02", title: "Local is the lovely bit", text: "We seek out neighborhood cafés, makers, and hosts who know their corner of the world by heart." },
  { icon: <Leaf size={20} />, number: "03", title: "Travel with a lighter step", text: "Thoughtful hospitality should care for the places and people that make a destination worth visiting." },
];

export default function AboutPage() {
  return (
    <div className="inner-page about-page">
      <section className="page-hero about-hero">
        <div className="page-hero-photo" />
        <div className="page-hero-content">
          <p className="hero-kicker"><span /> A little about us</p>
          <h1>Good trips<br />stay with <em>you.</em></h1>
          <p>We’re here for the places, people, and little moments that turn a few days away into a story you keep telling.</p>
          <a className="hero-discover" href="#our-story">Our story <ArrowDown size={15} /></a>
        </div>
        <span className="page-hero-caption">A slow afternoon in the Western Ghats</span>
      </section>

      <section className="about-story section-shell" id="our-story">
        <div>
          <p className="eyebrow">It started with one more night</p>
          <h2>Somewhere between<br />“let’s go” and <em>“let’s stay.”</em></h2>
        </div>
        <div className="story-prose">
          <p className="story-lead">Grandstay began with a familiar feeling: finding a place so lovely you immediately wished you’d booked an extra night.</p>
          <p>We wanted a more human way to find somewhere to stay. Not an endless list. Not another filter to fiddle with. Just a small, thoughtful collection of places with a point of view—and the people behind them who make you feel at home.</p>
          <p>So we started looking closer to home. From sea-soaked corners of Goa to old pink-city courtyards, every stay is an invitation to get to know a place at its own pace.</p>
          <Link className="text-link" to="/booking">Find your somewhere <ArrowUpRight size={16} /></Link>
        </div>
      </section>

      <section className="about-film-section">
        <div className="about-film-frame">
          <video
            className="about-film"
            controls
            muted
            playsInline
            preload="none"
            poster="https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1800&q=85"
            aria-label="A quiet coastal moment, with the sea and palm trees"
          >
            <source src="https://videos.pexels.com/video-files/3191572/3191572-hd_1920_1080_25fps.mp4" type="video/mp4" />
          </video>
          <span className="film-caption">A little closer to the feeling · PLAY WHEN YOU’RE READY</span>
        </div>
        <div className="film-note">
          <p className="eyebrow">The art of not rushing</p>
          <h2>Take the<br />long way <em>round.</em></h2>
          <p>The good bits don’t always make it onto the itinerary. So we leave room for the late breakfast, the wrong turn, and the place you find by accident.</p>
        </div>
      </section>

      <section className="principles-section section-shell">
        <div className="section-heading">
          <div><p className="eyebrow">A few things we believe</p><h2>Travel, with a little <em>more feeling.</em></h2></div>
          <Sparkles className="principles-sparkle" size={28} />
        </div>
        <div className="principle-grid">
          {principles.map((principle) => (
            <article className="principle-card" key={principle.number}>
              <div className="principle-top">{principle.icon}<span>{principle.number}</span></div>
              <h3>{principle.title}</h3>
              <p>{principle.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-quote">
        <Compass size={22} />
        <blockquote>“The best souvenirs are the things you felt, not the things you packed.”</blockquote>
        <span>A little Grandstay thought</span>
      </section>

      <section className="closing-section">
        <div><p className="eyebrow">Ready when you are</p><h2>Go find your <em>somewhere.</em></h2></div>
        <Link className="closing-button" to="/booking">Browse our stays <ArrowUpRight size={17} /></Link>
      </section>
    </div>
  );
}
