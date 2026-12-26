import { useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowUpDown, RefreshCw, SlidersHorizontal } from "lucide-react";
import { Navigate, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import BookingCheckout from "../components/BookingCheckout";
import BookingSearch from "../components/BookingSearch";
import StayCard from "../components/StayCard";
import { stays } from "../data/stays";
import type { BookingSearch as BookingSearchValues, Stay } from "../types";

type StayFilter = "all" | "beach" | "heritage" | "design";

const filters: { value: StayFilter; label: string }[] = [
  { value: "all", label: "All stays" },
  { value: "beach", label: "By the sea" },
  { value: "heritage", label: "Heritage" },
  { value: "design", label: "Design-led" },
];

function readBookingSearch(params: URLSearchParams): Partial<BookingSearchValues> {
  const guests = Number(params.get("guests"));
  return {
    destination: params.get("destination") ?? "",
    checkIn: params.get("checkIn") ?? "",
    checkOut: params.get("checkOut") ?? "",
    guests: guests >= 1 && guests <= 8 ? guests : 2,
  };
}

function updateBookingUrl(values: BookingSearchValues) {
  const params = new URLSearchParams();
  params.set("destination", values.destination);
  params.set("checkIn", values.checkIn);
  params.set("checkOut", values.checkOut);
  params.set("guests", String(values.guests));
  return `/booking?${params.toString()}`;
}

export default function BookingPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const [filter, setFilter] = useState<StayFilter>("all");
  const [sort, setSort] = useState("recommended");
  const bookingSearch = readBookingSearch(searchParams);
  const destination = bookingSearch.destination?.trim().toLowerCase() ?? "";
  const searchQuery = searchParams.toString();
  const replacementFor = searchParams.get("replacementFor");
  const selectedStayId = searchParams.get("stay");
  const selectedStay = selectedStayId ? stays.find((stay) => stay.id === selectedStayId) ?? null : null;

  useEffect(() => {
    if (!searchQuery || selectedStayId) return;
    const scrollTimer = window.setTimeout(() => {
      document.getElementById("stay-results")?.scrollIntoView({ behavior: "smooth" });
    }, 0);
    return () => window.clearTimeout(scrollTimer);
  }, [searchQuery, selectedStayId]);

  const visibleStays = useMemo(() => {
    const matches = stays.filter((stay) => {
      const locationMatches = !destination || `${stay.city} ${stay.region} ${stay.name}`.toLowerCase().includes(destination);
      const categoryMatches =
        filter === "all" ||
        (filter === "beach" && stay.tags.includes("Beachfront")) ||
        (filter === "heritage" && stay.tags.includes("Heritage")) ||
        (filter === "design" && stay.tags.includes("Design-led"));
      return locationMatches && categoryMatches;
    });

    return [...matches].sort((a, b) => {
      if (sort === "price-low") return a.pricePerNight - b.pricePerNight;
      if (sort === "price-high") return b.pricePerNight - a.pricePerNight;
      if (sort === "rating") return b.rating - a.rating;
      return 0;
    });
  }, [destination, filter, sort]);

  function openStay(stay: Stay) {
    const params = new URLSearchParams(location.search);
    params.set("stay", stay.id);
    if (!params.has("checkIn") || !params.has("checkOut")) {
      const checkIn = new Date();
      checkIn.setDate(checkIn.getDate() + 14);
      const checkOut = new Date(checkIn);
      checkOut.setDate(checkOut.getDate() + 3);
      const formatDate = (date: Date) => new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
      params.set("checkIn", formatDate(checkIn));
      params.set("checkOut", formatDate(checkOut));
    }
    if (!params.has("guests")) params.set("guests", "2");
    const bookingUrl = `/booking?${params.toString()}`;
    navigate(user ? bookingUrl : `/login?returnTo=${encodeURIComponent(bookingUrl)}`);
  }

  function closeCheckout() {
    const params = new URLSearchParams(location.search);
    params.delete("stay");
    params.delete("itineraryId");
    params.delete("stopId");
    navigate(`${location.pathname}${params.size ? `?${params.toString()}` : ""}`, { replace: true });
  }

  if (selectedStayId && !user) {
    const returnTo = `${location.pathname}${location.search}`;
    return <Navigate to={`/login?returnTo=${encodeURIComponent(returnTo)}`} replace />;
  }

  if (selectedStay) {
    return (
      <div className="inner-page booking-page">
        <BookingCheckout
          stay={selectedStay}
          search={{
            destination: bookingSearch.destination || selectedStay.city,
            checkIn: bookingSearch.checkIn ?? "",
            checkOut: bookingSearch.checkOut ?? "",
            guests: bookingSearch.guests ?? 2,
          }}
          itineraryId={searchParams.get("itineraryId") ?? undefined}
          stopId={searchParams.get("stopId") ?? undefined}
          user={user}
          onClose={closeCheckout}
        />
      </div>
    );
  }

  return (
    <div className="inner-page booking-page">
      <section className="booking-page-hero">
        <div className="booking-page-hero-copy">
          <p className="eyebrow">Your next good story</p>
          <h1>Find a stay<br />that feels like <em>you.</em></h1>
          <p>Small collection. Big feeling. Find your kind of somewhere.</p>
          <a href="#stay-results" className="booking-hero-link">Explore the stays <ArrowDown size={15} /></a>
        </div>
        <div className="booking-hero-image">
          <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1500&q=85" alt="A calm, palm-fringed pool at a coastal hotel" />
          <span>GOOD MORNING, GOA · 08:14</span>
        </div>
        <BookingSearch
          key={location.search}
          initialValues={bookingSearch}
          onSearch={(values) => navigate(updateBookingUrl(values))}
          compact
        />
      </section>

      <section className="booking-results section-shell" id="stay-results">
        {replacementFor && (
          <div className="replacement-search-note">
            <RefreshCw size={17} />
            <span>Looking for a change? These stays are alternatives for booking <strong>{replacementFor}</strong> in {bookingSearch.destination || "your chosen city"}.</span>
          </div>
        )}
        <div className="booking-results-top">
          <div>
            <p className="eyebrow">A small collection, made for going</p>
            <h2>{bookingSearch.destination ? `Somewhere in ${bookingSearch.destination}.` : "Places with a point of view."}</h2>
            <p className="results-caption">{visibleStays.length} thoughtful {visibleStays.length === 1 ? "stay" : "stays"} to make yourself at home in.</p>
          </div>
          <label className="sort-control">
            <ArrowUpDown size={15} />
            <span className="sr-only">Sort stays</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="recommended">Our recommendations</option>
              <option value="rating">Guest rating</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
            </select>
          </label>
        </div>

        <div className="filter-row">
          <span><SlidersHorizontal size={15} /> Find your kind</span>
          <div role="group" aria-label="Filter stays by type">
            {filters.map((item) => (
              <button
                className={`filter-chip ${filter === item.value ? "filter-chip-active" : ""}`}
                type="button"
                key={item.value}
                aria-pressed={filter === item.value}
                onClick={() => setFilter(item.value)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {visibleStays.length > 0 ? (
          <div className="stays-grid booking-stays-grid">
            {visibleStays.map((stay, index) => (
              <StayCard key={stay.id} stay={stay} onBook={openStay} featured={index === 0} />
            ))}
          </div>
        ) : (
          <div className="empty-results booking-empty">
            <h3>We haven't found your corner yet.</h3>
            <p>Try a different city or one of our little collections: Goa, Jaipur, Bengaluru, or Mumbai.</p>
            <button type="button" className="btn btn-outline" onClick={() => { setFilter("all"); navigate("/booking"); }}>Show every stay</button>
          </div>
        )}
      </section>

      <section className="booking-reassurance">
        <span>01 <i /> PERSONALLY FOUND</span>
        <span>02 <i /> LOCALLY LOVED</span>
        <span>03 <i /> ROOM TO UNWIND</span>
      </section>

    </div>
  );
}
