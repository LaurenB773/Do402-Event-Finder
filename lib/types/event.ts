import { Category, Location } from "@/lib/constants";

export interface Event {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate?: string;
  venue: {
    name: string;
    address: string;
    city: Location;
    state: string;
    zipCode?: string;
    latitude?: number;
    longitude?: number;
  };
  category: Category;
  imageUrl?: string;
  imageUrls?: string[];
  price?: {
    min: number;
    max: number;
    currency: string;
    isFree: boolean;
  };
  url?: string;
  source: "eventbrite" | "ticketmaster" | "google" | "manual";
  sourceId?: string;
  popularity?: number;
  rsvpCount?: number;
}

export interface EventFilters {
  location?: Location;
  category?: Category;
  dateFilter?: "today" | "week" | "weekend" | "month" | "all";
  priceFilter?: "free" | "paid" | "all";
  searchQuery?: string;
}

export interface EventListResponse {
  events: Event[];
  total: number;
  page: number;
  pageSize: number;
}
