import { NextRequest, NextResponse } from "next/server";
import { getEvents } from "@/lib/api/events";
import { EventFilters } from "@/lib/types/event";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    
    const filters: EventFilters = {
      location: searchParams.get("location") as EventFilters["location"] || undefined,
      category: searchParams.get("category") as EventFilters["category"] || undefined,
      dateFilter: searchParams.get("dateFilter") as EventFilters["dateFilter"] || undefined,
      priceFilter: searchParams.get("priceFilter") as EventFilters["priceFilter"] || undefined,
      searchQuery: searchParams.get("searchQuery") || undefined,
    };

    const events = await getEvents(filters);

    return NextResponse.json({
      events,
      total: events.length,
    });
  } catch (error) {
    console.error("Error fetching events:", error);
    return NextResponse.json(
      { error: "Failed to fetch events" },
      { status: 500 }
    );
  }
}
