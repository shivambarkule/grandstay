# Grandstay server (planned)

The backend is intentionally not implemented yet. The React client is ready to call a same-origin API using `VITE_API_BASE_URL` (defaults to `/api`) through the typed Axios service in `client/src/services/bookingApi.ts`.

## Planned integration boundary

- `POST /api/bookings` should validate stay availability, guests, and dates, then create a pending booking.
- Connect a payment provider only on the server. Create payment sessions with server-held credentials and confirm a reservation from a verified provider webhook; never collect or store raw card details in this frontend.
- Keep inventory, pricing, cancellation policy, and booking state authoritative on the server.

## Normalized data model

When a database is selected, a relational schema can use these entities (primary keys shown as `id`, foreign keys called out):

- `cities`: `id`, `name`, `country_code`
- `properties`: `id`, `city_id` → `cities.id`, `name`, `address`, `description`
- `property_images`: `id`, `property_id` → `properties.id`, `image_url`, `sort_order`
- `amenities`: `id`, `name`
- `property_amenities`: `property_id` → `properties.id`, `amenity_id` → `amenities.id` (composite primary key)
- `room_types`: `id`, `property_id` → `properties.id`, `name`, `capacity`, `base_price`
- `room_inventory`: `id`, `room_type_id` → `room_types.id`, `stay_date`, `available_count`, `price`
- `guests`: `id`, `email`, `first_name`, `last_name`, `phone`
- `bookings`: `id`, `guest_id` → `guests.id`, `status`, `created_at`
- `booking_items`: `id`, `booking_id` → `bookings.id`, `room_type_id` → `room_types.id`, `check_in`, `check_out`, `guest_count`
- `booking_nights`: `booking_item_id` → `booking_items.id`, `stay_date`, `nightly_price` (composite primary key)
- `payments`: `id`, `booking_id` → `bookings.id`, `provider`, `provider_reference`, `status`, `amount`, `currency`
- `reviews`: `id`, `guest_id` → `guests.id`, `property_id` → `properties.id`, `booking_item_id` → `booking_items.id`, `rating`, `body`, `created_at`

The lookup tables (`cities`, `amenities`) keep descriptive facts in one place; many-to-many amenities use a junction table; dated inventory and nightly prices are separate from room types; and guest, booking, and payment facts live in their own entities. Add uniqueness constraints for city names, guest email, property-amenity pairs, inventory `(room_type_id, stay_date)`, and booking-night pairs. Avoid storing derived totals or duplicate city/property/guest descriptions on booking rows. Any price snapshot required for an invoice belongs to the corresponding booking night.
