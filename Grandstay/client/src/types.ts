export interface Stay {
  id: string;
  name: string;
  city: string;
  region: string;
  description: string;
  image: string;
  rating: number;
  reviewCount: number;
  pricePerNight: number;
  tags: string[];
  badge?: string;
}

export interface BookingSearch {
  destination: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}

export interface BookingRequest extends BookingSearch {
  stayId: string;
}

export type BookingStatus = "confirmed" | "cancelled";

export interface BookingRecord {
  id: string;
  stayId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  total: number;
  guestName: string;
  guestEmail: string;
  paymentMethod: "demo-card" | "arrival";
  status: BookingStatus;
  createdAt: string;
  itineraryId?: string;
  stopId?: string;
}

export interface ItineraryStop {
  id: string;
  stayId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  bookingId?: string;
}

export interface TravelItinerary {
  id: string;
  name: string;
  stops: ItineraryStop[];
  createdAt: string;
}

export interface DemoTravelData {
  bookings: BookingRecord[];
  itineraries: TravelItinerary[];
}
