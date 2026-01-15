// Phoenix metropolitan area locations
export const PHOENIX_LOCATIONS = [
  "Phoenix",
  "Mesa",
  "Chandler",
  "Scottsdale",
  "Tempe",
  "Glendale",
  "Peoria",
  "Surprise",
  "Goodyear",
  "Avondale",
  "Gilbert",
  "Buckeye",
  "Queen Creek",
  "Apache Junction",
  "Casa Grande",
] as const;

export type Location = typeof PHOENIX_LOCATIONS[number];

// Event categories
export const EVENT_CATEGORIES = [
  "Music",
  "Food & Drink",
  "Arts & Culture",
  "Sports",
  "Comedy",
  "Nightlife",
  "Family",
  "Outdoor",
  "Festivals",
  "Workshops",
  "Networking",
  "Other",
] as const;

export type Category = typeof EVENT_CATEGORIES[number];

// Date filters
export const DATE_FILTERS = [
  { label: "Today", value: "today" },
  { label: "This Week", value: "week" },
  { label: "This Weekend", value: "weekend" },
  { label: "This Month", value: "month" },
] as const;

// Phoenix area coordinates for API queries
export const PHOENIX_COORDINATES = {
  lat: 33.4484,
  lng: -112.0740,
  radius: 50, // miles
};
