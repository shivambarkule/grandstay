import { useState, type FormEvent } from "react";
import { ArrowDown, Plus, Trash2, X } from "lucide-react";
import { stays } from "../data/stays";
import type { ItineraryStop, TravelItinerary } from "../types";

interface ItineraryEditorProps {
  itinerary: TravelItinerary | null;
  onSave: (itinerary: TravelItinerary) => void;
  onClose: () => void;
}

function localDate(date: Date) {
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

function shiftedDate(value: string, days: number) {
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "";
  date.setDate(date.getDate() + days);
  return localDate(date);
}

function newId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function createFirstStop(): ItineraryStop {
  const checkIn = new Date();
  checkIn.setDate(checkIn.getDate() + 14);
  const start = localDate(checkIn);
  return {
    id: newId("stop"),
    stayId: stays[0].id,
    checkIn: start,
    checkOut: shiftedDate(start, 2),
    guests: 2,
  };
}

export default function ItineraryEditor({ itinerary, onSave, onClose }: ItineraryEditorProps) {
  const [name, setName] = useState(itinerary?.name ?? "");
  const [stops, setStops] = useState<ItineraryStop[]>(
    () => itinerary?.stops.map((stop) => ({ ...stop })) ?? [createFirstStop()],
  );
  const [error, setError] = useState("");

  function updateStop<K extends keyof ItineraryStop>(stopId: string, key: K, value: ItineraryStop[K]) {
    setStops((current) => current.map((stop) => stop.id === stopId ? { ...stop, [key]: value } : stop));
  }

  function addStop() {
    const previous = stops[stops.length - 1];
    if (!previous?.checkIn || !previous.checkOut || previous.checkOut <= previous.checkIn) {
      setError("Choose valid dates for the previous stay before adding another stop.");
      return;
    }
    const nextStay = stays.find((stay) => stay.id !== previous.stayId) ?? stays[0];
    const checkIn = previous.checkOut;
    setStops((current) => [
      ...current,
      {
        id: newId("stop"),
        stayId: nextStay.id,
        checkIn,
        checkOut: shiftedDate(checkIn, 3),
        guests: previous.guests,
      },
    ]);
  }

  function validateAndSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim()) {
      setError("Give this trip a name before saving.");
      return;
    }
    if (stops.length === 0) {
      setError("Add at least one stay to your trip.");
      return;
    }
    for (let index = 0; index < stops.length; index += 1) {
      const stop = stops[index];
      if (!stop.checkIn || !stop.checkOut || stop.checkOut <= stop.checkIn) {
        setError(`Choose valid dates for stop ${index + 1}; check-out must follow check-in.`);
        return;
      }
      if (index > 0 && stop.checkIn < stops[index - 1].checkOut) {
        setError(`Stop ${index + 1} overlaps the previous stay. Start it after the previous check-out.`);
        return;
      }
    }

    setError("");
    onSave({
      id: itinerary?.id ?? newId("itinerary"),
      name: name.trim(),
      stops,
      createdAt: itinerary?.createdAt ?? new Date().toISOString(),
    });
  }

  return (
    <div className="dialog-backdrop itinerary-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="itinerary-editor" role="dialog" aria-modal="true" aria-labelledby="itinerary-editor-title">
        <button className="dialog-close" type="button" onClick={onClose} aria-label="Close itinerary editor"><X size={19} /></button>
        <p className="eyebrow">{itinerary ? "Make it yours" : "Put the good bits together"}</p>
        <h2 id="itinerary-editor-title">{itinerary ? "Edit your itinerary." : "Create an itinerary."}</h2>
        <p className="editor-intro">Add stays in order. Your next check-in can start on the day the last stay checks out.</p>

        <form className="itinerary-form" onSubmit={validateAndSave}>
          <label className="itinerary-name-label">Give your trip a name
            <input value={name} onChange={(event) => setName(event.target.value)} placeholder="A week between sea and city" required />
          </label>

          <div className="itinerary-stop-list">
            {stops.map((stop, index) => {
              const stay = stays.find((item) => item.id === stop.stayId) ?? stays[0];
              const previous = stops[index - 1];
              return (
                <article className="editor-stop" key={stop.id}>
                  <div className="editor-stop-head">
                    <span className="stop-index">{String(index + 1).padStart(2, "0")}</span>
                    <div><strong>{index === 0 ? "Start somewhere" : "Then, somewhere new"}</strong>{stop.bookingId && <small>Reservation linked</small>}</div>
                    {stops.length > 1 && <button className="icon-action" type="button" aria-label={`Remove stop ${index + 1}`} onClick={() => setStops((current) => current.filter((item) => item.id !== stop.id))}><Trash2 size={15} /></button>}
                  </div>
                  {index > 0 && <div className="editor-connection"><span /><ArrowDown size={14} /> A little journey in between <span /></div>}
                  <label>Choose a stay
                    <select value={stay.id} onChange={(event) => updateStop(stop.id, "stayId", event.target.value)}>
                      {stays.map((item) => <option value={item.id} key={item.id}>{item.name} · {item.city}</option>)}
                    </select>
                  </label>
                  <div className="editor-stop-fields">
                    <label>Check in<input type="date" min={previous?.checkOut} value={stop.checkIn} onChange={(event) => updateStop(stop.id, "checkIn", event.target.value)} required /></label>
                    <label>Check out<input type="date" min={stop.checkIn} value={stop.checkOut} onChange={(event) => updateStop(stop.id, "checkOut", event.target.value)} required /></label>
                    <label>Guests
                      <select value={stop.guests} onChange={(event) => updateStop(stop.id, "guests", Number(event.target.value))}>
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => <option key={count} value={count}>{count}</option>)}
                      </select>
                    </label>
                  </div>
                  <p className="editor-stop-price">From ₹{stay.pricePerNight.toLocaleString("en-IN")} per night</p>
                </article>
              );
            })}
          </div>

          <button className="add-stop-button" type="button" onClick={addStop}><Plus size={16} /> Add another stop</button>
          {error && <p className="itinerary-form-error" role="alert">{error}</p>}
          <div className="editor-actions">
            <button className="editor-cancel" type="button" onClick={onClose}>Not right now</button>
            <button className="btn btn-primary" type="submit">{itinerary ? "Save itinerary" : "Create this itinerary"}</button>
          </div>
        </form>
      </section>
    </div>
  );
}
