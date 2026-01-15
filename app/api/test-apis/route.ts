import { NextResponse } from "next/server";
import { fetchTicketmasterEvents } from "@/lib/api/ticketmaster";
import { fetchEventbriteEvents } from "@/lib/api/eventbrite";

export async function GET() {
  const results: any = {
    ticketmaster: { configured: false, working: false, events: 0, error: null },
    eventbrite: { configured: false, working: false, events: 0, error: null },
  };

  // Test Ticketmaster
  const tmKey = process.env.TICKETMASTER_API_KEY;
  results.ticketmaster.configured = !!tmKey;

  if (tmKey) {
    try {
      const events = await fetchTicketmasterEvents({
        dmaId: 359,
        size: 5,
      });
      results.ticketmaster.working = true;
      results.ticketmaster.events = events.length;
    } catch (error: any) {
      results.ticketmaster.error = error.message;
      results.ticketmaster.working = false;
    }
  }

  // Test Eventbrite
  const ebKey = process.env.EVENTBRITE_API_KEY;
  results.eventbrite.configured = !!ebKey;

  if (ebKey) {
    try {
      const events = await fetchEventbriteEvents("Phoenix, AZ", undefined, undefined);
      results.eventbrite.working = true;
      results.eventbrite.events = events.length;
    } catch (error: any) {
      results.eventbrite.error = error.message;
      results.eventbrite.working = false;
    }
  }

  return NextResponse.json(results);
}
