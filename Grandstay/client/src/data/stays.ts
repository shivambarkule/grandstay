import type { Stay } from "../types";

export const stays: Stay[] = [
  {
    id: "cove-house",
    name: "The Cove House",
    city: "Goa",
    region: "Candolim, Goa",
    description: "Slow mornings, salt air, and a little more room to breathe.",
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=85",
    rating: 4.92,
    reviewCount: 128,
    pricePerNight: 8400,
    tags: ["Beachfront", "Pool"],
    badge: "Guest favourite",
  },
  {
    id: "copper-palm",
    name: "Copper Palm Retreat",
    city: "Jaipur",
    region: "Civil Lines, Jaipur",
    description: "An old-world hideaway with a courtyard made for unhurried evenings.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
    rating: 4.88,
    reviewCount: 96,
    pricePerNight: 6900,
    tags: ["Heritage", "Breakfast"],
  },
  {
    id: "rain-tree",
    name: "Rain Tree Sanctuary",
    city: "Bengaluru",
    region: "Indiranagar, Bengaluru",
    description: "A leafy pause between the city’s best tables and late nights.",
    image:
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=85",
    rating: 4.96,
    reviewCount: 84,
    pricePerNight: 7600,
    tags: ["Garden", "Design-led"],
    badge: "Rare find",
  },
  {
    id: "blue-hour",
    name: "Blue Hour House",
    city: "Mumbai",
    region: "Bandra West, Mumbai",
    description: "A considered city stay with room for one more coffee.",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85",
    rating: 4.85,
    reviewCount: 112,
    pricePerNight: 9200,
    tags: ["City escape", "Cafe"],
  },
];

export const destinations = [
  {
    name: "Goa",
    note: "The sea is calling",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Jaipur",
    note: "A softer kind of royal",
    image:
      "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Bengaluru",
    note: "Find your green pocket",
    image:
      "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1000&q=85",
  },
];
