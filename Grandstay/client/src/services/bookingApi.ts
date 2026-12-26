import axios from "axios";
import type { BookingRequest } from "../types";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? "/api",
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});

export async function createBooking(request: BookingRequest): Promise<void> {
  await api.post("/bookings", request);
}
