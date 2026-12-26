# Grandstay

A thoughtfully styled hotel discovery and booking frontend for Grandstay, with the backend kept separate and ready for future implementation.

## Run the client

```powershell
cd client
npm install
npm run dev
```

## Pages

- `/` — home and destination discovery
- `/about` — Grandstay story and a play-on-demand travel video
- `/booking` — searchable stays, filters, sorting, and demo checkout
- `/bookings` — demo booking records and editable multi-city itineraries
- `/login` and `/register` — demo sign-in and profile creation before booking
- `/contacts` — contact form and expandable FAQs

The client uses React Router for page navigation. Production hosting must serve `index.html` as the fallback for these routes.

The booking UI currently uses clearly marked demo content and a local-only demo checkout; it does not reserve a real hotel room or collect or charge payment details. Booking and itinerary edits are saved in browser local storage. Sign-in is only a frontend preview: the profile is kept in the current browser tab, passwords are never saved or verified, and authentication must be implemented on the backend before launch. The contact and newsletter forms are also UI previews and do not send data.

Create `client/.env` with `VITE_API_BASE_URL` when the backend is available; without it, the client uses `/api`. The retained typed Axios booking service expects `POST /bookings` for the future server integration.

The future normalized data model and secure payment integration notes are in [server/README.md](./server/README.md).
