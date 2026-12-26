import { useRef, useState, type FormEvent } from "react";
import { CalendarDays, ChevronDown, MapPin, Minus, Plus, Search, Users } from "lucide-react";
import type { BookingSearch as BookingSearchValues } from "../types";

interface BookingSearchProps {
  onSearch: (values: BookingSearchValues) => void;
  initialValues?: Partial<BookingSearchValues>;
  compact?: boolean;
}

function localDateOffset(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

function openDatePicker(input: HTMLInputElement | null) {
  if (!input) return;
  input.focus();
  if (typeof input.showPicker === "function") input.showPicker();
}

function DateControl({
  label,
  value,
  min,
  onChange,
}: {
  label: string;
  value: string;
  min: string;
  onChange: (value: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="search-field date-field">
      <button
        className="field-icon-button"
        type="button"
        aria-label={`Choose ${label.toLowerCase()} date`}
        onClick={() => openDatePicker(inputRef.current)}
      >
        <CalendarDays size={18} />
      </button>
      <span className="field-copy">
        <label className="field-label" htmlFor={`search-${label.toLowerCase().replace(" ", "-")}`}>{label}</label>
        <input
          id={`search-${label.toLowerCase().replace(" ", "-")}`}
          ref={inputRef}
          aria-label={label}
          type="date"
          min={min}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      </span>
    </div>
  );
}

export default function BookingSearch({ onSearch, initialValues, compact = false }: BookingSearchProps) {
  const [destination, setDestination] = useState(initialValues?.destination ?? "");
  const [checkIn, setCheckIn] = useState(initialValues?.checkIn || localDateOffset(14));
  const [checkOut, setCheckOut] = useState(initialValues?.checkOut || localDateOffset(17));
  const [guests, setGuests] = useState(initialValues?.guests ?? 2);
  const [guestPickerOpen, setGuestPickerOpen] = useState(false);
  const [error, setError] = useState("");

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (checkOut <= checkIn) {
      setError("Choose a check-out date that comes after check-in.");
      return;
    }
    setError("");
    setGuestPickerOpen(false);
    onSearch({ destination, checkIn, checkOut, guests });
  }

  return (
    <div className={`search-wrap ${compact ? "search-wrap-compact" : ""}`}>
      <form className="booking-search" onSubmit={submitSearch}>
        <div className="search-field destination-field">
          <button className="field-icon-button" type="button" aria-label="Choose a destination" onClick={() => document.getElementById("search-destination")?.focus()}>
            <MapPin size={19} />
          </button>
          <span className="field-copy">
            <label className="field-label" htmlFor="search-destination">Where to?</label>
            <input
              id="search-destination"
              list="destination-options"
              placeholder="Choose a city or stay"
              value={destination}
              onChange={(event) => setDestination(event.target.value)}
            />
            <datalist id="destination-options">
              <option value="Goa" />
              <option value="Jaipur" />
              <option value="Bengaluru" />
              <option value="Mumbai" />
            </datalist>
          </span>
        </div>
        <DateControl label="Check in" value={checkIn} min={localDateOffset(0)} onChange={setCheckIn} />
        <DateControl label="Check out" value={checkOut} min={checkIn} onChange={setCheckOut} />
        <div className={`search-field guests-field ${guestPickerOpen ? "guest-picker-active" : ""}`}>
          <button
            className="field-icon-button"
            type="button"
            aria-label="Choose number of guests"
            aria-expanded={guestPickerOpen}
            onClick={() => setGuestPickerOpen((open) => !open)}
          >
            <Users size={19} />
          </button>
          <button
            className="guest-select-trigger field-copy"
            type="button"
            aria-expanded={guestPickerOpen}
            onClick={() => setGuestPickerOpen((open) => !open)}
          >
            <span className="field-label">Who’s coming?</span>
            <span>{guests} {guests === 1 ? "guest" : "guests"} <ChevronDown size={13} /></span>
          </button>
          {guestPickerOpen && (
            <div className="guest-popover">
              <div><strong>Guests</strong><span>How many are coming along?</span></div>
              <div className="guest-stepper">
                <button type="button" aria-label="Remove one guest" disabled={guests <= 1} onClick={() => setGuests((count) => Math.max(1, count - 1))}><Minus size={15} /></button>
                <strong>{guests}</strong>
                <button type="button" aria-label="Add one guest" disabled={guests >= 8} onClick={() => setGuests((count) => Math.min(8, count + 1))}><Plus size={15} /></button>
              </div>
            </div>
          )}
        </div>
        <button className="search-button btn btn-primary" type="submit" aria-label="Search stays">
          <Search size={18} />
          <span>Find a stay</span>
        </button>
      </form>
      {error && <p className="search-error" role="alert">{error}</p>}
    </div>
  );
}
