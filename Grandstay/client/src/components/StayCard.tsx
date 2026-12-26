import { useState } from "react";
import { ArrowUpRight, Heart, Star } from "lucide-react";
import type { Stay } from "../types";

interface StayCardProps {
  stay: Stay;
  onBook: (stay: Stay) => void;
  featured?: boolean;
}

export default function StayCard({ stay, onBook, featured = false }: StayCardProps) {
  const [saved, setSaved] = useState(false);

  return (
    <article className={`stay-card ${featured ? "stay-card-featured" : ""}`}>
      <div className="stay-image-wrap">
        <img className="stay-image" src={stay.image} alt={`${stay.name}, ${stay.city}`} loading="lazy" />
        {stay.badge && <span className="stay-badge">{stay.badge}</span>}
        <button
          className={`favorite-button ${saved ? "favorite-button-saved" : ""}`}
          type="button"
          aria-label={saved ? `Remove ${stay.name} from saved stays` : `Save ${stay.name}`}
          aria-pressed={saved}
          onClick={() => setSaved((isSaved) => !isSaved)}
        >
          <Heart size={17} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="stay-card-content">
        <div className="stay-card-heading">
          <div>
            <p className="stay-region">{stay.region}</p>
            <h3>{stay.name}</h3>
          </div>
          <span className="stay-rating"><Star size={14} fill="currentColor" /> {stay.rating}</span>
        </div>
        <p className="stay-description">{stay.description}</p>
        <div className="stay-card-bottom">
          <div className="stay-price">
            <strong>₹{stay.pricePerNight.toLocaleString("en-IN")}</strong> <span>/ night</span>
            <small>{stay.reviewCount} thoughtful reviews</small>
          </div>
          <button className="book-link" type="button" onClick={() => onBook(stay)}>
            See stay <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}
