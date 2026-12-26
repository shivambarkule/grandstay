import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Check, Clock3, MapPin, ShieldCheck, Star, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { AuthUser } from "../auth/AuthContext";
import { loadDemoTravelData, saveDemoTravelData } from "../services/demoTravelStorage";
import type { BookingSearch, Stay } from "../types";

interface BookingCheckoutProps {
  stay: Stay | null;
  search: BookingSearch;
  itineraryId?: string;
  stopId?: string;
  user: AuthUser | null;
  onClose: () => void;
}

function formatDate(value: string) {
  if (!value) return "Choose dates";
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" }).format(new Date(`${value}T00:00:00`));
}

export default function BookingCheckout({ stay, search, itineraryId, stopId, user, onClose }: BookingCheckoutProps) {
  const navigate = useNavigate();
  const [confirmed, setConfirmed] = useState(false);
  const [confirmedBookingId, setConfirmedBookingId] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "arrival">("card");
  const [storageError, setStorageError] = useState("");

  if (!stay) return null;
  const bookingStay = stay;

  const nightCount = search.checkIn && search.checkOut
    ? Math.max(1, Math.round((new Date(`${search.checkOut}T00:00:00`).getTime() - new Date(`${search.checkIn}T00:00:00`).getTime()) / 86400000))
    : 3;
  const total = stay.pricePerNight * nightCount;

  function submitDemoBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const stored = loadDemoTravelData();
    if (stored.error) {
      setStorageError(stored.error);
      return;
    }
    const formData = new FormData(event.currentTarget);
    const bookingId = `GS-${Date.now().toString(36).toUpperCase()}`;
    const newBooking = {
      id: bookingId,
      stayId: bookingStay.id,
      checkIn: search.checkIn,
      checkOut: search.checkOut,
      guests: search.guests,
      total,
      guestName: String(formData.get("guestName") ?? ""),
      guestEmail: String(formData.get("guestEmail") ?? ""),
      paymentMethod: paymentMethod === "card" ? "demo-card" as const : "arrival" as const,
      status: "confirmed" as const,
      createdAt: new Date().toISOString(),
      itineraryId,
      stopId,
    };
    const next = {
      ...stored.data,
      bookings: [newBooking, ...stored.data.bookings],
      itineraries: itineraryId && stopId
        ? stored.data.itineraries.map((itinerary) => itinerary.id === itineraryId
            ? {
                ...itinerary,
                stops: itinerary.stops.map((stop) => stop.id === stopId ? { ...stop, bookingId } : stop),
              }
            : itinerary)
        : stored.data.itineraries,
    };
    const error = saveDemoTravelData(next);
    if (error) {
      setStorageError(error);
      return;
    }
    setConfirmedBookingId(bookingId);
    setConfirmed(true);
  }

  return (
    <section className="hotel-checkout-page">
      {confirmed ? (
        <div className="checkout-confirmation-card">
          <button className="checkout-back-link" type="button" onClick={onClose}><ArrowLeft size={15} /> Back to stays</button>
          <div className="checkout-confirmation-content">
            <span className="success-icon"><Check size={25} /></span>
            <p className="eyebrow">All set (for this demo)</p>
            <h1>Your next story has a place to stay.</h1>
            <p>Your demo booking for {stay.name} is saved in this browser. Nothing has been charged or sent to a hotel.</p>
            <div className="confirmation-ref">DEMO RESERVATION · {confirmedBookingId}</div>
            <button className="btn btn-primary" type="button" onClick={() => navigate("/bookings")}>See my bookings <ArrowRight size={16} /></button>
          </div>
        </div>
      ) : (
        <>
          <button className="checkout-back-link" type="button" onClick={onClose}><ArrowLeft size={15} /> Back to all stays</button>
          <div className="checkout-page-heading">
            <p className="eyebrow">One lovely stay, all the details</p>
            <h1>Make yourself <em>at home.</em></h1>
            <p>Take a moment to check your stay. Your getaway is just a few details away.</p>
          </div>
          <div className="hotel-checkout-layout">
            <article className="hotel-booking-card">
              <div className="hotel-booking-image">
                <img src={stay.image} alt={`${stay.name}, ${stay.city}`} />
                {stay.badge && <span>{stay.badge}</span>}
              </div>
              <div className="hotel-booking-info">
                <p className="stay-region">{stay.region}</p>
                <h2>{stay.name}</h2>
                <p className="hotel-booking-description">{stay.description}</p>
                <div className="hotel-booking-rating"><Star size={15} fill="currentColor" /> {stay.rating} <span>·</span> {stay.reviewCount} thoughtful reviews</div>
                <div className="hotel-booking-meta">
                  <span><MapPin size={16} /> {stay.city}, India</span>
                  <span><Users size={16} /> Up to 6 guests</span>
                  <span><Clock3 size={16} /> Easy check-in</span>
                </div>
              </div>
            </article>

            <aside className="checkout-summary-card">
              <p className="eyebrow">Your stay, your way</p>
              <h2>Booking details</h2>
              <div className="booking-details checkout-booking-details">
                <div><span>Check in</span><strong>{formatDate(search.checkIn)}</strong></div>
                <div><span>Check out</span><strong>{formatDate(search.checkOut)}</strong></div>
                <div><span>Guests</span><strong>{search.guests} {search.guests === 1 ? "guest" : "guests"}</strong></div>
              </div>
              <div className="price-breakdown">
                <span>₹{stay.pricePerNight.toLocaleString("en-IN")} × {nightCount} nights</span><strong>₹{total.toLocaleString("en-IN")}</strong>
                <span>Taxes & fees</span><strong>Included</strong>
                <span className="total-label">Estimated total</span><strong className="total-price">₹{total.toLocaleString("en-IN")}</strong>
              </div>
              <form className="demo-checkout-form" onSubmit={submitDemoBooking}>
                <label>Your name<input name="guestName" autoComplete="name" defaultValue={user?.name ?? ""} placeholder="How should we welcome you?" required /></label>
                <label>Email address<input name="guestEmail" type="email" autoComplete="email" defaultValue={user?.email ?? ""} placeholder="you@example.com" required /></label>
                <fieldset>
                  <legend>How would you like to pay?</legend>
                  <label className={`payment-option ${paymentMethod === "card" ? "payment-option-active" : ""}`}>
                    <input type="radio" name="paymentMethod" value="card" checked={paymentMethod === "card"} onChange={() => setPaymentMethod("card")} />
                    <span><strong>Demo card</strong><small>Test ending in 4242 · no real charge</small></span><span className="demo-card-mark">VISA</span>
                  </label>
                  <label className={`payment-option ${paymentMethod === "arrival" ? "payment-option-active" : ""}`}>
                    <input type="radio" name="paymentMethod" value="arrival" checked={paymentMethod === "arrival"} onChange={() => setPaymentMethod("arrival")} />
                    <span><strong>Pay at the property</strong><small>Settle your bill when you arrive</small></span>
                  </label>
                </fieldset>
                <p className="payment-note"><ShieldCheck size={17} /> Demo checkout only. No payment details are collected or charged.</p>
                {storageError && <p className="booking-error" role="alert">{storageError}</p>}
                <button className="btn btn-primary reserve-button" type="submit">Complete demo booking · ₹{total.toLocaleString("en-IN")}</button>
              </form>
            </aside>
          </div>
        </>
      )}
    </section>
  );
}
