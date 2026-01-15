import { Event, EventFilters } from "@/lib/types/event";
import { matchesDateFilter } from "@/lib/utils/date";
import { fetchTicketmasterEvents, convertTicketmasterEvent } from "./ticketmaster";
import { fetchEventbriteEvents, convertEventbriteEvent } from "./eventbrite";
import { PHOENIX_LOCATIONS } from "@/lib/constants";

// Mock data for development - will be replaced with API calls
const MOCK_EVENTS: Event[] = [
  {
    id: "1",
    title: "Phoenix Art Walk",
    description: "Join us for a vibrant evening of local art, music, and culture in downtown Phoenix.",
    startDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    venue: {
      name: "Roosevelt Row",
      address: "2nd Street",
      city: "Phoenix",
      state: "AZ",
      zipCode: "85004",
    },
    category: "Arts & Culture",
    imageUrl: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800",
    price: {
      min: 0,
      max: 0,
      currency: "USD",
      isFree: true,
    },
    source: "manual",
    popularity: 95,
  },
  {
    id: "2",
    title: "Jazz Night at The Nash",
    description: "Experience world-class jazz performances in an intimate setting.",
    startDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    venue: {
      name: "The Nash",
      address: "110 E Roosevelt St",
      city: "Phoenix",
      state: "AZ",
      zipCode: "85004",
    },
    category: "Music",
    imageUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800",
    price: {
      min: 15,
      max: 25,
      currency: "USD",
      isFree: false,
    },
    source: "manual",
    popularity: 88,
  },
  {
    id: "3",
    title: "Food Truck Festival - Mesa",
    description: "Taste the best food trucks in the Valley with live music and family fun.",
    startDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    venue: {
      name: "Mesa Arts Center",
      address: "1 E Main St",
      city: "Mesa",
      state: "AZ",
      zipCode: "85201",
    },
    category: "Food & Drink",
    imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800",
    price: {
      min: 0,
      max: 0,
      currency: "USD",
      isFree: true,
    },
    source: "manual",
    popularity: 92,
  },
  {
    id: "4",
    title: "Sunset Yoga at Papago Park",
    description: "Unwind with yoga as the sun sets over the beautiful desert landscape.",
    startDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
    venue: {
      name: "Papago Park",
      address: "625 N Galvin Pkwy",
      city: "Phoenix",
      state: "AZ",
      zipCode: "85008",
    },
    category: "Outdoor",
    imageUrl: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800",
    price: {
      min: 10,
      max: 10,
      currency: "USD",
      isFree: false,
    },
    source: "manual",
    popularity: 75,
  },
  {
    id: "5",
    title: "Comedy Night at Stand Up Live",
    description: "Laugh the night away with top comedians from around the country.",
    startDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
    venue: {
      name: "Stand Up Live",
      address: "50 W Jefferson St",
      city: "Phoenix",
      state: "AZ",
      zipCode: "85003",
    },
    category: "Comedy",
    imageUrl: "https://images.unsplash.com/photo-1501436513145-30f24e19fcc4?w=800",
    price: {
      min: 20,
      max: 35,
      currency: "USD",
      isFree: false,
    },
    source: "manual",
    popularity: 80,
  },
  {
    id: "6",
    title: "Scottsdale Art Festival",
    description: "Premier art festival featuring local and national artists.",
    startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    venue: {
      name: "Scottsdale Civic Center",
      address: "3939 N Drinkwater Blvd",
      city: "Scottsdale",
      state: "AZ",
      zipCode: "85251",
    },
    category: "Arts & Culture",
    imageUrl: "https://images.unsplash.com/photo-1578301978018-3005759f48f7?w=800",
    price: {
      min: 5,
      max: 5,
      currency: "USD",
      isFree: false,
    },
    source: "manual",
    popularity: 90,
  },
];

// Helper to get date range for Ticketmaster API
function getDateRange(dateFilter?: string): { start?: string; end?: string } {
  const now = new Date();
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);

  let end: Date | undefined;

  switch (dateFilter) {
    case "today":
      end = new Date(start);
      end.setHours(23, 59, 59, 999);
      break;
    case "week":
      end = new Date(start);
      end.setDate(end.getDate() + 7);
      break;
    case "weekend":
      // This weekend (Saturday and Sunday)
      const dayOfWeek = start.getDay();
      const daysUntilSaturday = (6 - dayOfWeek + 7) % 7 || 7;
      end = new Date(start);
      end.setDate(end.getDate() + daysUntilSaturday + 1); // Sunday
      end.setHours(23, 59, 59, 999);
      break;
    case "month":
      end = new Date(start);
      end.setMonth(end.getMonth() + 1);
      break;
    default:
      // Default to next 6 months to get more events
      end = new Date(start);
      end.setMonth(end.getMonth() + 6);
  }

  // Format dates for Ticketmaster API (YYYY-MM-DDTHH:mm:ssZ)
  const formatForTicketmaster = (date: Date): string => {
    // Ticketmaster requires UTC timezone with Z suffix
    const year = date.getUTCFullYear();
    const month = String(date.getUTCMonth() + 1).padStart(2, '0');
    const day = String(date.getUTCDate()).padStart(2, '0');
    const hours = String(date.getUTCHours()).padStart(2, '0');
    const minutes = String(date.getUTCMinutes()).padStart(2, '0');
    const seconds = String(date.getUTCSeconds()).padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}Z`;
  };

  return {
    start: formatForTicketmaster(start),
    end: end ? formatForTicketmaster(end) : undefined,
  };
}

export async function getEvents(filters?: EventFilters): Promise<Event[]> {
  let allEvents: Event[] = [];
  
  // Fetch from Ticketmaster API
  try {
    const dateRange = getDateRange(filters?.dateFilter);
    
    const tmFilters: Parameters<typeof fetchTicketmasterEvents>[0] = {
      dmaId: 359, // Phoenix DMA
      startDateTime: dateRange.start,
      endDateTime: dateRange.end,
      size: 200, // Get more events to filter client-side
    };

    // Map category to Ticketmaster classification
    if (filters?.category) {
      const categoryMap: Record<string, string> = {
        "Music": "music",
        "Sports": "sports",
        "Arts & Culture": "arts",
        "Comedy": "comedy",
        "Food & Drink": "miscellaneous",
        "Nightlife": "miscellaneous",
      };
      const classification = categoryMap[filters.category];
      if (classification) {
        tmFilters.classificationName = classification;
      }
    }

    // Add keyword search if provided
    if (filters?.searchQuery) {
      tmFilters.keyword = filters.searchQuery;
    }

    console.log("Fetching Ticketmaster events with filters:", tmFilters);
    const tmEvents = await fetchTicketmasterEvents(tmFilters);
    console.log(`Ticketmaster API returned ${tmEvents.length} raw events`);
    
    // Convert Ticketmaster events to our format
    const convertedEvents = tmEvents
      .map(convertTicketmasterEvent)
      .filter((e): e is Event => e !== null);
    
    if (convertedEvents.length > 0) {
      console.log(`✓ Successfully converted ${convertedEvents.length} events from Ticketmaster`);
      allEvents.push(...convertedEvents);
    } else if (tmEvents.length > 0) {
      console.warn(`⚠ Ticketmaster returned ${tmEvents.length} events but none could be converted`);
    } else {
      console.warn("⚠ No events returned from Ticketmaster API");
    }
  } catch (error) {
    console.error("❌ Error fetching Ticketmaster events:", error);
  }

  // Fetch from Eventbrite API
  try {
    const dateRange = getDateRange(filters?.dateFilter);
    const location = filters?.location 
      ? `${filters.location}, AZ` 
      : "Phoenix, AZ";
    
    console.log("Fetching Eventbrite events for:", location);
    const eventbriteEvents = await fetchEventbriteEvents(
      location,
      dateRange.start,
      dateRange.end
    );
    console.log(`Eventbrite API returned ${eventbriteEvents.length} raw events`);
    
    if (eventbriteEvents.length > 0) {
      const converted = eventbriteEvents
        .map(convertEventbriteEvent)
        .filter((e): e is Event => e !== null);
      
      if (converted.length > 0) {
        console.log(`✓ Successfully converted ${converted.length} events from Eventbrite`);
        allEvents.push(...converted);
      } else if (eventbriteEvents.length > 0) {
        console.warn(`⚠ Eventbrite returned ${eventbriteEvents.length} events but none could be converted`);
      }
    } else {
      console.warn("⚠ No events returned from Eventbrite API");
    }
  } catch (error) {
    console.error("❌ Error fetching Eventbrite events:", error);
  }

  console.log(`Total events after API calls: ${allEvents.length}`);

  // If no events from APIs, add mock events as fallback
  if (allEvents.length === 0) {
    console.warn("⚠ No events from APIs, using mock events as fallback");
    allEvents.push(...MOCK_EVENTS);
  }

  // Remove duplicates (by sourceId or title+venue+date)
  const uniqueEvents = allEvents.filter((event, index, self) =>
    index === self.findIndex((e) => 
      e.sourceId === event.sourceId || 
      (e.title === event.title && 
       e.venue.name === event.venue.name && 
       e.startDate === event.startDate)
    )
  );

  console.log(`Events after deduplication: ${uniqueEvents.length}`);

  let filteredEvents = uniqueEvents;

  // Apply filters
  if (filters) {
    if (filters.location) {
      filteredEvents = filteredEvents.filter(
        (event) => event.venue.city === filters.location
      );
    }

    if (filters.category) {
      filteredEvents = filteredEvents.filter(
        (event) => event.category === filters.category
      );
    }

    if (filters.dateFilter) {
      filteredEvents = filteredEvents.filter((event) =>
        matchesDateFilter(event.startDate, filters.dateFilter!)
      );
    }

    if (filters.priceFilter) {
      if (filters.priceFilter === "free") {
        filteredEvents = filteredEvents.filter(
          (event) => event.price?.isFree === true
        );
      } else if (filters.priceFilter === "paid") {
        filteredEvents = filteredEvents.filter(
          (event) => event.price?.isFree === false
        );
      }
    }

    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      filteredEvents = filteredEvents.filter(
        (event) =>
          event.title.toLowerCase().includes(query) ||
          event.description.toLowerCase().includes(query) ||
          event.venue.name.toLowerCase().includes(query)
      );
    }
  }

  // Sort by popularity and date
  filteredEvents.sort((a, b) => {
    if (a.popularity && b.popularity) {
      return b.popularity - a.popularity;
    }
    return new Date(a.startDate).getTime() - new Date(b.startDate).getTime();
  });

  console.log(`Final filtered events count: ${filteredEvents.length}`);

  return filteredEvents;
}

export async function getEventById(id: string): Promise<Event | null> {
  // Check if it's a Ticketmaster event
  if (id.startsWith("tm_")) {
    const tmId = id.replace("tm_", "");
    try {
      const apiKey = process.env.TICKETMASTER_API_KEY;
      if (apiKey) {
        const response = await fetch(
          `https://app.ticketmaster.com/discovery/v2/events/${tmId}.json?apikey=${apiKey}`,
          {
            next: { revalidate: 3600 },
          }
        );
        
        if (response.ok) {
          const data = await response.json();
          return convertTicketmasterEvent(data);
        }
      }
    } catch (error) {
      console.error("Error fetching Ticketmaster event:", error);
    }
  }
  
  // Fallback to mock data
  const event = MOCK_EVENTS.find((e) => e.id === id);
  return event || null;
}

export async function getFeaturedEvents(): Promise<Event[]> {
  // Get top 6 events - prioritize upcoming events
  const events = await getEvents();
  
  // Filter for events that are in the future
  const now = new Date();
  const upcomingEvents = events.filter((e) => {
    const eventDate = new Date(e.startDate);
    return eventDate >= now; // Only future events
  });
  
  if (upcomingEvents.length === 0) {
    return [];
  }
  
  // Prioritize events with images, then sort by popularity/date
  const withImages = upcomingEvents.filter((e) => e.imageUrl);
  const withoutImages = upcomingEvents.filter((e) => !e.imageUrl);
  
  // Sort each group
  const sortEvents = (eventList: Event[]) => {
    return eventList.sort((a, b) => {
      // Sort by: popularity (if available), then by date (soonest first)
      if (a.popularity && b.popularity) {
        return b.popularity - a.popularity;
      }
      if (a.popularity) return -1;
      if (b.popularity) return 1;
      return new Date(a.startDate).getTime() - new Date(b.startDate).getTime();
    });
  };
  
  const sortedWithImages = sortEvents([...withImages]);
  const sortedWithoutImages = sortEvents([...withoutImages]);
  
  // Combine: first events with images, then events without images
  const featured = [...sortedWithImages, ...sortedWithoutImages].slice(0, 6);
  
  return featured;
}
