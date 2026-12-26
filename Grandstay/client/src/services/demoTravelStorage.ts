import { demoTravelData } from "../data/demoTravel";
import type { BookingRecord, DemoTravelData, ItineraryStop, TravelItinerary } from "../types";

const STORAGE_KEY = "grandstay.demo-travel.v1";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isBookingRecord(value: unknown): value is BookingRecord {
  if (!isRecord(value)) return false;
  const record = value;
  return (
    typeof record.id === "string" &&
    typeof record.stayId === "string" &&
    typeof record.checkIn === "string" &&
    typeof record.checkOut === "string" &&
    typeof record.guests === "number" &&
    typeof record.total === "number" &&
    typeof record.guestName === "string" &&
    typeof record.guestEmail === "string" &&
    (record.paymentMethod === "demo-card" || record.paymentMethod === "arrival") &&
    (record.status === "confirmed" || record.status === "cancelled") &&
    typeof record.createdAt === "string" &&
    (record.itineraryId === undefined || typeof record.itineraryId === "string") &&
    (record.stopId === undefined || typeof record.stopId === "string")
  );
}

function isItineraryStop(value: unknown): value is ItineraryStop {
  if (!isRecord(value)) return false;
  const stop = value;
  return (
    typeof stop.id === "string" &&
    typeof stop.stayId === "string" &&
    typeof stop.checkIn === "string" &&
    typeof stop.checkOut === "string" &&
    typeof stop.guests === "number" &&
    (stop.bookingId === undefined || typeof stop.bookingId === "string")
  );
}

function isItinerary(value: unknown): value is TravelItinerary {
  if (!isRecord(value)) return false;
  const itinerary = value;
  return (
    typeof itinerary.id === "string" &&
    typeof itinerary.name === "string" &&
    typeof itinerary.createdAt === "string" &&
    Array.isArray(itinerary.stops) &&
    itinerary.stops.every(isItineraryStop)
  );
}

function isDemoTravelData(value: unknown): value is DemoTravelData {
  if (!isRecord(value)) return false;
  const data = value;
  return (
    Array.isArray(data.bookings) &&
    data.bookings.every(isBookingRecord) &&
    Array.isArray(data.itineraries) &&
    data.itineraries.every(isItinerary)
  );
}

function cloneInitialData(): DemoTravelData {
  return {
    bookings: demoTravelData.bookings.map((booking) => ({ ...booking })),
    itineraries: demoTravelData.itineraries.map((itinerary) => ({
      ...itinerary,
      stops: itinerary.stops.map((stop) => ({ ...stop })),
    })),
  };
}

export function loadDemoTravelData(): { data: DemoTravelData; error: string | null } {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === null) return { data: cloneInitialData(), error: null };

    const parsed: unknown = JSON.parse(stored);
    if (!isDemoTravelData(parsed)) {
      return {
        data: cloneInitialData(),
        error: "Saved demo trip data could not be read. Restore the demo data before making changes.",
      };
    }

    return { data: parsed, error: null };
  } catch {
    return {
      data: cloneInitialData(),
      error: "Browser storage is unavailable. Your trip changes cannot be saved in this browser.",
    };
  }
}

export function saveDemoTravelData(data: DemoTravelData): string | null {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return null;
  } catch {
    return "Could not save your demo trip changes in browser storage.";
  }
}

export function restoreDemoTravelData(): string | null {
  return saveDemoTravelData(cloneInitialData());
}
