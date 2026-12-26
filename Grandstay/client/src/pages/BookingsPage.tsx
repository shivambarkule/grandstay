import { useMemo, useState } from "react";
import { ArrowDownRight, ArrowRight, CalendarDays, Check, Clock3, MapPin, Pencil, Plus, Route, Trash2, Users } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import ItineraryEditor from "../components/ItineraryEditor";
import { stays } from "../data/stays";
import { loadDemoTravelData, restoreDemoTravelData, saveDemoTravelData } from "../services/demoTravelStorage";
import type { BookingRecord, DemoTravelData, ItineraryStop, TravelItinerary } from "../types";

type BookingView = "upcoming" | "cancelled" | "all";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(`${value}T00:00:00`));
}

function nightCount(checkIn: string, checkOut: string) {
  return Math.max(1, Math.round(
    (new Date(`${checkOut}T00:00:00`).getTime() - new Date(`${checkIn}T00:00:00`).getTime()) / 86400000,
  ));
}

function getStay(stayId: string) {
  return stays.find((stay) => stay.id === stayId) ?? stays[0];
}

export default function BookingsPage() {
  const navigate = useNavigate();
  const initialLoad = useMemo(() => loadDemoTravelData(), []);
  const [travelData, setTravelData] = useState(initialLoad.data);
  const [storageError, setStorageError] = useState<string | null>(initialLoad.error);
  const [bookingView, setBookingView] = useState<BookingView>("upcoming");
  const [cancelBookingId, setCancelBookingId] = useState<string | null>(null);
  const [deleteItineraryId, setDeleteItineraryId] = useState<string | null>(null);
  const [editorTarget, setEditorTarget] = useState<TravelItinerary | null | undefined>(undefined);
  const [resetPending, setResetPending] = useState(false);

  const activeBookings = travelData.bookings.filter((booking) => booking.status === "confirmed");
  const visibleBookings = travelData.bookings
    .filter((booking) => bookingView === "all" || booking.status === (bookingView === "cancelled" ? "cancelled" : "confirmed"))
    .sort((a, b) => a.checkIn.localeCompare(b.checkIn));

  function persist(next: DemoTravelData): boolean {
    if (storageError) return false;
    const error = saveDemoTravelData(next);
    if (error) {
      setStorageError(error);
      return false;
    }
    setTravelData(next);
    return true;
  }

  function cancelBooking(bookingId: string) {
    if (persist({
      ...travelData,
      bookings: travelData.bookings.map((booking) =>
        booking.id === bookingId ? { ...booking, status: "cancelled" } : booking,
      ),
    })) {
      setCancelBookingId(null);
    }
  }

  function confirmDeleteItinerary(itineraryId: string) {
    if (persist({
      bookings: travelData.bookings.map((booking) =>
        booking.itineraryId === itineraryId && booking.status === "confirmed"
          ? { ...booking, status: "cancelled" }
          : booking,
      ),
      itineraries: travelData.itineraries.filter((itinerary) => itinerary.id !== itineraryId),
    })) {
      setDeleteItineraryId(null);
    }
  }

  function saveItinerary(updatedItinerary: TravelItinerary) {
    const existing = travelData.itineraries.find((itinerary) => itinerary.id === updatedItinerary.id);
    const nextItineraries = existing
      ? travelData.itineraries.map((itinerary) => itinerary.id === updatedItinerary.id ? updatedItinerary : itinerary)
      : [...travelData.itineraries, updatedItinerary];

    const updatedBookings = travelData.bookings.map((booking) => {
      const linkedStop = updatedItinerary.stops.find((stop) => stop.bookingId === booking.id);
      if (linkedStop) {
        return {
          ...booking,
          itineraryId: updatedItinerary.id,
          stopId: linkedStop.id,
          stayId: linkedStop.stayId,
          checkIn: linkedStop.checkIn,
          checkOut: linkedStop.checkOut,
          guests: linkedStop.guests,
          total: getStay(linkedStop.stayId).pricePerNight * nightCount(linkedStop.checkIn, linkedStop.checkOut),
        };
      }

      const wasLinked = existing?.stops.some((stop) => stop.bookingId === booking.id);
      return wasLinked && booking.status === "confirmed"
        ? { ...booking, status: "cancelled" as const }
        : booking;
    });

    if (persist({ bookings: updatedBookings, itineraries: nextItineraries })) {
      setEditorTarget(undefined);
    }
  }

  function bookStop(itinerary: TravelItinerary, stop: ItineraryStop) {
    const query = new URLSearchParams({
      stay: stop.stayId,
      checkIn: stop.checkIn,
      checkOut: stop.checkOut,
      guests: String(stop.guests),
      itineraryId: itinerary.id,
      stopId: stop.id,
    });
    navigate(`/booking?${query.toString()}`);
  }

  function findReplacement(booking: BookingRecord) {
    const stay = getStay(booking.stayId);
    const query = new URLSearchParams({
      destination: stay.city,
      replacementFor: booking.id,
    });
    navigate(`/booking?${query.toString()}`);
  }

  function viewBooking(bookingId: string) {
    document.getElementById(`booking-${bookingId}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function resetDemoData() {
    const error = restoreDemoTravelData();
    if (error) {
      setStorageError(error);
      return;
    }
    const restored = loadDemoTravelData();
    setTravelData(restored.data);
    setStorageError(restored.error);
    setBookingView("upcoming");
    setResetPending(false);
  }

  return (
    <div className="inner-page bookings-page">
      <section className="bookings-hero">
        <div className="bookings-hero-copy">
          <p className="eyebrow">Every good trip, in one place</p>
          <h1>Your stays.<br />Your <em>story.</em></h1>
          <p>Keep an eye on what’s booked, and stitch the next leg of your trip right alongside it.</p>
          <a className="bookings-hero-link" href="#my-itineraries">See your plans <ArrowDownRight size={16} /></a>
        </div>
        <div className="bookings-hero-aside">
          <div className="bookings-stats">
            <div><strong>{activeBookings.length.toString().padStart(2, "0")}</strong><span>active stays</span></div>
            <i />
            <div><strong>{travelData.itineraries.length.toString().padStart(2, "0")}</strong><span>little journeys</span></div>
          </div>
          <p>Good plans can take you more than one place.</p>
        </div>
      </section>

      <div className="bookings-demo-note">
        <span>DEMO SPACE</span>
        <p>These sample bookings and plans are saved only in this browser. No hotel or payment provider is connected.</p>
        {resetPending ? (
          <div className="demo-reset-confirm" role="group" aria-label="Confirm restoring sample trips">
            <span>Replace your local demo edits with the original samples?</span>
            <button type="button" onClick={() => setResetPending(false)}>Keep my changes</button>
            <button type="button" onClick={resetDemoData}>Restore samples</button>
          </div>
        ) : (
          <button className="demo-reset-trigger" type="button" onClick={() => setResetPending(true)}>Restore samples</button>
        )}
      </div>
      {storageError && (
        <div className="demo-storage-warning" role="alert">
          <p>{storageError}</p>
          <button type="button" onClick={resetDemoData}>Restore sample trips</button>
        </div>
      )}

      <section className="booking-records-section section-shell" id="current-bookings">
        <div className="section-heading bookings-section-heading">
          <div><p className="eyebrow">The where and when</p><h2>Your <em>bookings.</em></h2></div>
          <Link className="text-link" to="/booking">Find more stays <ArrowRight size={16} /></Link>
        </div>

        <div className="booking-records-toolbar">
          <div className="booking-view-tabs" role="group" aria-label="Filter bookings">
            {([
              ["upcoming", "Upcoming"],
              ["cancelled", "Cancelled"],
              ["all", "All bookings"],
            ] as const).map(([value, label]) => (
              <button
                type="button"
                key={value}
                className={bookingView === value ? "booking-view-active" : ""}
                aria-pressed={bookingView === value}
                onClick={() => setBookingView(value)}
              >
                {label}
                {value === "upcoming" && <span>{activeBookings.length}</span>}
              </button>
            ))}
          </div>
          <span className="demo-record-count">{visibleBookings.length} {visibleBookings.length === 1 ? "stay" : "stays"}</span>
        </div>

        {visibleBookings.length ? (
          <div className="booking-record-list">
            {visibleBookings.map((booking) => {
              const stay = getStay(booking.stayId);
              const itinerary = travelData.itineraries.find((item) => item.id === booking.itineraryId);
              const cancellationPending = cancelBookingId === booking.id;
              return (
                <article className={`booking-record-card ${booking.status === "cancelled" ? "booking-record-cancelled" : ""}`} id={`booking-${booking.id}`} key={booking.id}>
                  <img className="booking-record-photo" src={stay.image} alt="" />
                  <div className="booking-record-main">
                    <div className="booking-record-title">
                      <div><p className="stay-region">{stay.region}</p><h3>{stay.name}</h3></div>
                      <span className={`booking-status ${booking.status === "confirmed" ? "booking-status-confirmed" : "booking-status-cancelled"}`}>
                        <i /> {booking.status === "confirmed" ? "Confirmed" : "Cancelled"}
                      </span>
                    </div>
                    <div className="booking-record-meta">
                      <span><CalendarDays size={15} /> {formatDate(booking.checkIn)} – {formatDate(booking.checkOut)} <small>· {nightCount(booking.checkIn, booking.checkOut)} nights</small></span>
                      <span><Users size={15} /> {booking.guests} {booking.guests === 1 ? "guest" : "guests"}</span>
                      <span><MapPin size={15} /> {stay.city}</span>
                    </div>
                    <div className="booking-record-bottom">
                      <div><span>Booking ref. {booking.id}</span>{itinerary && <span><Route size={13} /> Part of {itinerary.name}</span>}</div>
                      <strong>₹{booking.total.toLocaleString("en-IN")}</strong>
                    </div>
                    {cancellationPending && (
                      <div className="booking-confirm-cancel" role="group" aria-label={`Confirm cancellation for ${booking.id}`}>
                        <span>Cancel this demo booking? It will stay in your history as cancelled.</span>
                        <button type="button" onClick={() => setCancelBookingId(null)}>Keep stay</button>
                        <button className="confirm-cancel-button" type="button" onClick={() => cancelBooking(booking.id)}>Yes, cancel</button>
                      </div>
                    )}
                    <div className="booking-record-actions">
                      {booking.status === "confirmed" && <button className="replacement-button" type="button" onClick={() => findReplacement(booking)}><ArrowRight size={15} /> Find replacements</button>}
                      {itinerary && <button type="button" onClick={() => navigate("/bookings#my-itineraries")}><Route size={15} /> View itinerary</button>}
                      {booking.status === "confirmed" && !cancellationPending && <button className="cancel-booking-button" type="button" onClick={() => setCancelBookingId(booking.id)}>Cancel booking</button>}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="bookings-empty-state">
            <CalendarDays size={26} />
            <h3>{bookingView === "cancelled" ? "No cancelled stays." : "No stays in this view."}</h3>
            <p>{bookingView === "cancelled" ? "If plans change, cancelled demo bookings will be kept here for reference." : "Find a place you love and it’ll feel right at home here."}</p>
            <Link className="btn btn-primary" to="/booking">Find a stay <ArrowRight size={15} /></Link>
          </div>
        )}
      </section>

      <section className="itineraries-section" id="my-itineraries">
        <div className="section-shell">
          <div className="section-heading bookings-section-heading">
            <div><p className="eyebrow">One trip, a few lovely stops</p><h2>Make a little <em>journey.</em></h2></div>
            <button type="button" className="create-itinerary-button" onClick={() => setEditorTarget(null)}><Plus size={16} /> Create an itinerary</button>
          </div>
          <p className="itinerary-section-intro">Chain stays from different cities, line up the dates, and keep every stop together. Editing a booked stop updates its demo booking; removing it cancels that reservation.</p>

          {travelData.itineraries.length ? (
            <div className="itinerary-grid">
              {travelData.itineraries.map((itinerary) => {
                const activeStopCount = itinerary.stops.filter((stop) =>
                  travelData.bookings.some((booking) => booking.id === stop.bookingId && booking.status === "confirmed"),
                ).length;
                const deletePending = deleteItineraryId === itinerary.id;
                return (
                  <article className="itinerary-card" key={itinerary.id}>
                    <div className="itinerary-card-top">
                      <span className="itinerary-icon"><Route size={18} /></span>
                      <div className="itinerary-card-actions">
                        <button type="button" aria-label={`Edit ${itinerary.name}`} onClick={() => setEditorTarget(itinerary)}><Pencil size={15} /> Edit</button>
                        <button type="button" aria-label={`Delete ${itinerary.name}`} onClick={() => setDeleteItineraryId(itinerary.id)}><Trash2 size={15} /></button>
                      </div>
                    </div>
                    <p className="eyebrow">{itinerary.stops.length} {itinerary.stops.length === 1 ? "stop" : "stops"} · {activeStopCount} reserved</p>
                    <h3>{itinerary.name}</h3>
                    <p className="itinerary-date-range">
                      {itinerary.stops.length
                        ? `${formatDate(itinerary.stops[0].checkIn)} — ${formatDate(itinerary.stops[itinerary.stops.length - 1].checkOut)}`
                        : "No stays added yet"}
                    </p>

                    <div className="itinerary-route">
                      {itinerary.stops.map((stop, index) => {
                        const stay = getStay(stop.stayId);
                        const linkedBooking = travelData.bookings.find((booking) => booking.id === stop.bookingId);
                        return (
                          <div className="itinerary-stop" key={stop.id}>
                            <span className="itinerary-stop-dot">{String(index + 1).padStart(2, "0")}</span>
                            <div className="itinerary-stop-detail">
                              <div><strong>{stay.city}</strong><span>{stay.name}</span></div>
                              <small>{formatDate(stop.checkIn)} – {formatDate(stop.checkOut)}</small>
                              <span className={`stop-booking-state ${linkedBooking?.status === "confirmed" ? "stop-booking-confirmed" : ""}`}>
                                {linkedBooking?.status === "confirmed" ? <><Check size={12} /> Reserved · {linkedBooking.id}</> : linkedBooking?.status === "cancelled" ? "Reservation cancelled" : "Planned stop"}
                              </span>
                              {linkedBooking?.status === "confirmed"
                                ? <button className="stop-booking-link" type="button" onClick={() => viewBooking(linkedBooking.id)}>View booking</button>
                                : <button className="stop-booking-link" type="button" onClick={() => bookStop(itinerary, stop)}>Book this stay <ArrowRight size={13} /></button>}
                            </div>
                            {index < itinerary.stops.length - 1 && <span className="itinerary-route-line" />}
                          </div>
                        );
                      })}
                    </div>

                    {deletePending ? (
                      <div className="itinerary-delete-confirm" role="group" aria-label={`Confirm deletion of ${itinerary.name}`}>
                        <p>Delete this itinerary and cancel its active demo bookings?</p>
                        <button type="button" onClick={() => setDeleteItineraryId(null)}>Keep it</button>
                        <button className="confirm-cancel-button" type="button" onClick={() => confirmDeleteItinerary(itinerary.id)}>Delete trip</button>
                      </div>
                    ) : (
                      <button className="itinerary-add-stop" type="button" onClick={() => setEditorTarget(itinerary)}><Plus size={14} /> Add or edit a stop</button>
                    )}
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="itinerary-empty-state">
              <Route size={24} />
              <div><h3>No journeys stitched together yet.</h3><p>Start with one stay, then add a second city when you’re ready.</p></div>
              <button className="create-itinerary-button" type="button" onClick={() => setEditorTarget(null)}><Plus size={15} /> Create an itinerary</button>
            </div>
          )}

          <div className="itinerary-more-stays"><span>Still dreaming up the next stop?</span><Link to="/booking">Find more stays <ArrowRight size={15} /></Link></div>
        </div>
      </section>

      <section className="bookings-demo-footnote">
        <Clock3 size={15} /> Demo booking and itinerary changes are saved in this browser only. They are not sent to Grandstay or a hotel.
      </section>

      {editorTarget !== undefined && (
        <ItineraryEditor
          key={editorTarget?.id ?? "new-itinerary"}
          itinerary={editorTarget}
          onSave={saveItinerary}
          onClose={() => setEditorTarget(undefined)}
        />
      )}
    </div>
  );
}
