import React from "react";
import { EventFilters } from "@/lib/types/event";
import { getEvents } from "@/lib/api/events";
import EventFiltersClient from "@/components/events/EventFiltersClient";
import EventList from "@/components/events/EventList";
import { Location, Category } from "@/lib/constants";

interface EventsPageProps {
  searchParams: {
    location?: string;
    category?: string;
    dateFilter?: string;
    priceFilter?: string;
    searchQuery?: string;
  };
}

export default async function EventsPage({ searchParams }: EventsPageProps) {
  const filters: EventFilters = {
    location: (searchParams.location as Location) || undefined,
    category: (searchParams.category as Category) || undefined,
    dateFilter: (searchParams.dateFilter as EventFilters["dateFilter"]) || undefined,
    priceFilter: (searchParams.priceFilter as EventFilters["priceFilter"]) || undefined,
    searchQuery: searchParams.searchQuery || undefined,
  };

  const events = await getEvents(filters);

  // Check API status
  const hasTicketmaster = !!process.env.TICKETMASTER_API_KEY;
  const hasEventbrite = !!process.env.EVENTBRITE_API_KEY;
  const apiEvents = events.filter(e => e.source === "ticketmaster" || e.source === "eventbrite");
  const mockEvents = events.filter(e => e.source === "manual");

  return (
    <div>
      <h1 className="text-3xl font-bold text-secondary mb-8">Discover Events</h1>
      
      {/* Debug info in development */}
      {process.env.NODE_ENV === "development" && (
        <div className="mb-4 p-3 bg-secondary-light/10 rounded text-sm space-y-2">
          <p className="text-secondary-light">
            <strong>Debug:</strong> {events.length} total events ({apiEvents.length} from APIs, {mockEvents.length} mock) | 
            Ticketmaster: {hasTicketmaster ? "✓ Configured" : "✗ Not configured"} | 
            Eventbrite: {hasEventbrite ? "✓ Configured" : "✗ Not configured"}
          </p>
          {events.length === 0 && (
            <p className="text-accent text-xs">
              ⚠ No events found. Check server console for API errors. 
              <a href="/api/test-apis" target="_blank" className="underline ml-1">Test APIs</a>
            </p>
          )}
          {!hasTicketmaster && !hasEventbrite && (
            <p className="text-accent mt-1 text-xs">
              Add TICKETMASTER_API_KEY and/or EVENTBRITE_API_KEY to .env to fetch real events
            </p>
          )}
        </div>
      )}
      
      <EventFiltersClient initialFilters={filters} />
      
      <EventList events={events} />
    </div>
  );
}
