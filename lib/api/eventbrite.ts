// Eventbrite API client
// Documentation: https://www.eventbrite.com/platform/api/

export interface EventbriteEvent {
  id: string;
  name: { text: string; html?: string };
  description: { text: string; html?: string };
  start: { local: string; timezone?: string };
  end?: { local: string; timezone?: string };
  venue_id?: string;
  category_id?: string;
  subcategory_id?: string;
  ticket_availability?: {
    is_free: boolean;
    minimum_ticket_price?: {
      value: number;
      currency: string;
      display: string;
    };
    maximum_ticket_price?: {
      value: number;
      currency: string;
      display: string;
    };
  };
  logo?: {
    url: string;
    original?: { url: string };
  };
  url: string;
  venue?: {
    name: { text: string };
    address?: {
      address_1?: string;
      address_2?: string;
      city?: string;
      region?: string;
      postal_code?: string;
      country?: string;
      latitude?: string;
      longitude?: string;
    };
  };
  category?: {
    name: string;
  };
}

export interface EventbriteResponse {
  events?: EventbriteEvent[];
  pagination?: {
    page_count?: number;
    page_number?: number;
    page_size?: number;
    object_count?: number;
  };
}

// Map Eventbrite categories to our categories
function mapEventbriteCategory(categoryName?: string): string {
  if (!categoryName) return "Other";
  
  const categoryLower = categoryName.toLowerCase();

  // Music
  if (categoryLower.includes("music") || categoryLower.includes("concert")) {
    return "Music";
  }
  
  // Food & Drink
  if (categoryLower.includes("food") || categoryLower.includes("drink") || 
      categoryLower.includes("dining") || categoryLower.includes("culinary")) {
    return "Food & Drink";
  }
  
  // Arts & Culture
  if (categoryLower.includes("art") || categoryLower.includes("culture") ||
      categoryLower.includes("theater") || categoryLower.includes("theatre") ||
      categoryLower.includes("museum") || categoryLower.includes("gallery")) {
    return "Arts & Culture";
  }
  
  // Sports
  if (categoryLower.includes("sport") || categoryLower.includes("fitness") ||
      categoryLower.includes("athletic")) {
    return "Sports";
  }
  
  // Comedy
  if (categoryLower.includes("comedy") || categoryLower.includes("humor")) {
    return "Comedy";
  }
  
  // Nightlife
  if (categoryLower.includes("nightlife") || categoryLower.includes("night life") ||
      categoryLower.includes("bar") || categoryLower.includes("club")) {
    return "Nightlife";
  }
  
  // Family
  if (categoryLower.includes("family") || categoryLower.includes("kids") ||
      categoryLower.includes("children") || categoryLower.includes("parent")) {
    return "Family";
  }
  
  // Outdoor
  if (categoryLower.includes("outdoor") || categoryLower.includes("nature") ||
      categoryLower.includes("hiking") || categoryLower.includes("camping")) {
    return "Outdoor";
  }
  
  // Festivals
  if (categoryLower.includes("festival") || categoryLower.includes("fair")) {
    return "Festivals";
  }
  
  // Workshops
  if (categoryLower.includes("workshop") || categoryLower.includes("class") ||
      categoryLower.includes("seminar") || categoryLower.includes("training")) {
    return "Workshops";
  }
  
  // Networking
  if (categoryLower.includes("networking") || categoryLower.includes("meetup") ||
      categoryLower.includes("business")) {
    return "Networking";
  }
  
  return "Other";
}

export async function fetchEventbriteEvents(
  location: string,
  dateStart?: string,
  dateEnd?: string
): Promise<EventbriteEvent[]> {
  const apiKey = process.env.EVENTBRITE_API_KEY;
  
  if (!apiKey) {
    console.warn("EVENTBRITE_API_KEY not set, skipping Eventbrite API calls");
    return [];
  }

  try {
    // Eventbrite API v3 - Use the correct search endpoint
    // Note: Eventbrite API might require different authentication or endpoint structure
    const baseUrl = "https://www.eventbriteapi.com/v3/events/search";
    
    // Build query parameters
    const queryParams: string[] = [];
    queryParams.push(`token=${encodeURIComponent(apiKey)}`);
    queryParams.push(`location.address=${encodeURIComponent(location)}`);
    queryParams.push(`location.within=50mi`);
    queryParams.push(`expand=venue,category`);
    queryParams.push(`status=live`);
    queryParams.push(`order_by=start_asc`);
    queryParams.push(`page_size=100`);
    
    // Handle date ranges
    const startDate = dateStart || new Date().toISOString();
    const endDate = dateEnd || (() => {
      const future = new Date();
      future.setMonth(future.getMonth() + 6);
      return future.toISOString();
    })();
    
    queryParams.push(`start_date.range_start=${encodeURIComponent(startDate)}`);
    queryParams.push(`start_date.range_end=${encodeURIComponent(endDate)}`);
    
    const url = `${baseUrl}?${queryParams.join('&')}`;
    
    console.log("Eventbrite API URL (masked):", url.replace(apiKey, "***"));
    
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Accept": "application/json",
      },
      next: { revalidate: 3600 }, // Cache for 1 hour
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`Eventbrite API error: ${response.status} ${response.statusText}`);
      console.error("Error details:", errorText);
      
      // Eventbrite API v3 /events/search endpoint might not exist
      // The API might require organization-based searches or a different endpoint
      if (response.status === 404) {
        console.warn("⚠ Eventbrite /v3/events/search endpoint returns 404.");
        console.warn("⚠ This endpoint may not be available in Eventbrite API v3.");
        console.warn("⚠ Eventbrite may require organization-based event access.");
      }
      
      return [];
    }

    const data: EventbriteResponse = await response.json();
    const events = data.events || [];
    
    console.log(`Eventbrite API: Found ${events.length} events`);
    return events;
  } catch (error) {
    console.error("Error fetching Eventbrite events:", error);
    return [];
  }
}

// Convert Eventbrite event to our Event format
export function convertEventbriteEvent(ebEvent: EventbriteEvent): import("@/lib/types/event").Event | null {
  // Allow events even without venue (they might have TBA venue)
  const venue = ebEvent.venue;
  const startDate = ebEvent.start.local;
  const endDate = ebEvent.end?.local;

  // Get image (logo or first image)
  const imageUrl = ebEvent.logo?.url || ebEvent.logo?.original?.url;

  const category = mapEventbriteCategory(ebEvent.category?.name) as import("@/lib/types/event").Event["category"];

  // Determine if event is free
  const isFree = ebEvent.ticket_availability?.is_free || false;
  const priceRange = ebEvent.ticket_availability;

  // Handle events without venue (online events, TBA venues, etc.)
  const venueName = venue?.name?.text || "TBA";
  const venueAddress = venue?.address?.address_1 || "";
  const venueCity = (venue?.address?.city || "Phoenix") as import("@/lib/constants").Location;
  const venueState = venue?.address?.region || "AZ";

  return {
    id: `eb_${ebEvent.id}`,
    title: ebEvent.name.text,
    description: ebEvent.description?.text || ebEvent.description?.html || "",
    startDate,
    endDate,
    venue: {
      name: venueName,
      address: venueAddress,
      city: venueCity,
      state: venueState,
      zipCode: venue?.address?.postal_code,
      latitude: venue?.address?.latitude ? parseFloat(venue.address.latitude) : undefined,
      longitude: venue?.address?.longitude ? parseFloat(venue.address.longitude) : undefined,
    },
    category,
    imageUrl,
    price: priceRange && !isFree && priceRange.minimum_ticket_price ? {
      min: priceRange.minimum_ticket_price.value / 100, // Eventbrite prices are in cents
      max: priceRange.maximum_ticket_price 
        ? priceRange.maximum_ticket_price.value / 100 
        : priceRange.minimum_ticket_price.value / 100,
      currency: priceRange.minimum_ticket_price.currency || "USD",
      isFree: false,
    } : {
      min: 0,
      max: 0,
      currency: "USD",
      isFree: true,
    },
    url: ebEvent.url,
    source: "eventbrite",
    sourceId: ebEvent.id,
  };
}
