// Ticketmaster API client
// Documentation: https://developer.ticketmaster.com/products-and-docs/apis/discovery-api/v2/#search-events-v2

export interface TicketmasterEvent {
  id: string;
  name: string;
  url: string;
  images: Array<{ url: string; ratio?: string; width?: number; height?: number }>;
  dates: {
    start: {
      localDate: string;
      localTime?: string;
      dateTime?: string;
    };
    end?: {
      localDate: string;
      localTime?: string;
      dateTime?: string;
    };
  };
  _embedded?: {
    venues?: Array<{
      name: string;
      address?: {
        line1?: string;
        line2?: string;
      };
      city?: { name: string };
      state?: { name: string; stateCode?: string };
      postalCode?: string;
      location?: {
        latitude?: string;
        longitude?: string;
      };
    }>;
    attractions?: Array<{
      name: string;
    }>;
  };
  priceRanges?: Array<{
    min: number;
    max: number;
    currency: string;
  }>;
  classifications?: Array<{
    segment?: { name: string };
    genre?: { name: string };
    subGenre?: { name: string };
  }>;
  info?: string;
  pleaseNote?: string;
}

export interface TicketmasterResponse {
  _embedded?: {
    events?: TicketmasterEvent[];
  };
  page?: {
    totalElements?: number;
    totalPages?: number;
    number?: number;
    size?: number;
  };
}

// Phoenix DMA ID is 359 according to Ticketmaster documentation
const PHOENIX_DMA_ID = 359;

// Map Ticketmaster segments to our categories
function mapTicketmasterCategory(segment?: string, genre?: string): string {
  if (!segment) return "Other";
  
  const segmentLower = segment.toLowerCase();
  const genreLower = genre?.toLowerCase() || "";

  // Music
  if (segmentLower === "music" || segmentLower.includes("concert")) {
    return "Music";
  }
  
  // Sports
  if (segmentLower === "sports") {
    return "Sports";
  }
  
  // Arts & Culture
  if (segmentLower === "arts" || segmentLower === "arts & theatre" || 
      segmentLower.includes("theatre") || segmentLower.includes("theater") ||
      segmentLower === "miscellaneous" || genreLower.includes("art")) {
    return "Arts & Culture";
  }
  
  // Comedy
  if (segmentLower === "comedy" || genreLower.includes("comedy")) {
    return "Comedy";
  }
  
  // Food & Drink
  if (segmentLower === "food" || segmentLower === "food & drink" ||
      genreLower.includes("food") || genreLower.includes("drink")) {
    return "Food & Drink";
  }
  
  // Nightlife
  if (segmentLower === "nightlife" || genreLower.includes("nightlife")) {
    return "Nightlife";
  }
  
  // Family
  if (segmentLower === "family" || genreLower.includes("family") ||
      genreLower.includes("kids") || genreLower.includes("children")) {
    return "Family";
  }
  
  // Outdoor
  if (segmentLower === "outdoor" || genreLower.includes("outdoor")) {
    return "Outdoor";
  }
  
  // Festivals
  if (segmentLower === "festival" || genreLower.includes("festival")) {
    return "Festivals";
  }
  
  return "Other";
}

export async function fetchTicketmasterEvents(
  filters?: {
    city?: string;
    dmaId?: number;
    startDateTime?: string;
    endDateTime?: string;
    keyword?: string;
    classificationName?: string;
    size?: number;
  }
): Promise<TicketmasterEvent[]> {
  const apiKey = process.env.TICKETMASTER_API_KEY;
  
  if (!apiKey) {
    console.warn("TICKETMASTER_API_KEY not set, skipping Ticketmaster API calls");
    return [];
  }

  try {
    const params = new URLSearchParams({
      apikey: apiKey,
      size: String(filters?.size || 100),
    });

    // Use DMA ID for Phoenix area (more accurate than city name)
    if (filters?.dmaId) {
      params.append("dmaId", String(filters.dmaId));
    } else if (filters?.city) {
      params.append("city", filters.city);
    } else {
      // Default to Phoenix DMA
      params.append("dmaId", String(PHOENIX_DMA_ID));
    }

    if (filters?.startDateTime) {
      params.append("startDateTime", filters.startDateTime);
    }

    if (filters?.endDateTime) {
      params.append("endDateTime", filters.endDateTime);
    }

    if (filters?.keyword) {
      params.append("keyword", filters.keyword);
    }

    if (filters?.classificationName) {
      params.append("classificationName", filters.classificationName);
    }

    const url = `https://app.ticketmaster.com/discovery/v2/events.json?${params.toString()}`;
    
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Accept": "application/json",
      },
      next: { revalidate: 3600 }, // Cache for 1 hour
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`Ticketmaster API error: ${response.status} ${response.statusText}`);
      console.error("Error details:", errorText);
      return [];
    }

    const data: TicketmasterResponse = await response.json();
    const events = data._embedded?.events || [];
    
    console.log(`Ticketmaster API: Found ${events.length} events`);
    return events;
  } catch (error) {
    console.error("Error fetching Ticketmaster events:", error);
    return [];
  }
}

// Convert Ticketmaster event to our Event format
export function convertTicketmasterEvent(tmEvent: TicketmasterEvent): import("@/lib/types/event").Event | null {
  const venue = tmEvent._embedded?.venues?.[0];
  
  if (!venue) {
    return null; // Skip events without venue info
  }

  const startDate = tmEvent.dates.start.localDate + (tmEvent.dates.start.localTime ? `T${tmEvent.dates.start.localTime}` : "T00:00:00");
  const endDate = tmEvent.dates.end 
    ? tmEvent.dates.end.localDate + (tmEvent.dates.end.localTime ? `T${tmEvent.dates.end.localTime}` : "T23:59:59")
    : undefined;

  // Get the best image (prefer 16:9 ratio, or largest)
  const image = tmEvent.images?.find(img => img.ratio === "16_9") || 
                tmEvent.images?.sort((a, b) => (b.width || 0) - (a.width || 0))[0];

  const segment = tmEvent.classifications?.[0]?.segment?.name;
  const genre = tmEvent.classifications?.[0]?.genre?.name;
  const category = mapTicketmasterCategory(segment, genre) as import("@/lib/types/event").Event["category"];

  // Determine pricing - only mark as free if explicitly $0
  const priceRange = tmEvent.priceRanges?.[0];
  const isFree = priceRange ? (priceRange.min === 0 && priceRange.max === 0) : false;

  return {
    id: `tm_${tmEvent.id}`,
    title: tmEvent.name,
    description: tmEvent.info || tmEvent.pleaseNote || "",
    startDate,
    endDate,
    venue: {
      name: venue.name,
      address: venue.address?.line1 || "",
      city: (venue.city?.name || "Phoenix") as import("@/lib/constants").Location,
      state: venue.state?.stateCode || venue.state?.name || "AZ",
      zipCode: venue.postalCode,
      latitude: venue.location?.latitude ? parseFloat(venue.location.latitude) : undefined,
      longitude: venue.location?.longitude ? parseFloat(venue.location.longitude) : undefined,
    },
    category,
    imageUrl: image?.url,
    price: priceRange ? {
      min: priceRange.min,
      max: priceRange.max,
      currency: priceRange.currency || "USD",
      isFree,
    } : {
      // If no price range, assume it's paid (pricing TBA or not available in API)
      min: 0,
      max: 0,
      currency: "USD",
      isFree: false, // Don't mark as free if we don't have price info
    },
    url: tmEvent.url,
    source: "ticketmaster",
    sourceId: tmEvent.id,
  };
}
