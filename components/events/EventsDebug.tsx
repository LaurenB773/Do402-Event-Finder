"use client";

import React from "react";

interface EventsDebugProps {
  eventCount: number;
  hasTicketmaster: boolean;
  hasEventbrite: boolean;
}

export default function EventsDebug({ 
  eventCount, 
  hasTicketmaster, 
  hasEventbrite 
}: EventsDebugProps) {
  // Only show in development
  if (process.env.NODE_ENV === "production") {
    return null;
  }

  return (
    <div className="mb-4 p-3 bg-secondary-light/10 rounded text-sm">
      <p className="text-secondary-light">
        <strong>Debug Info:</strong> {eventCount} events found | 
        Ticketmaster: {hasTicketmaster ? "✓" : "✗"} | 
        Eventbrite: {hasEventbrite ? "✓" : "✗"}
      </p>
    </div>
  );
}
