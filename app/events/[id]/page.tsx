import React from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getEventById, getEvents } from "@/lib/api/events";
import { formatEventDate, formatEventTime } from "@/lib/utils/date";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import EventCard from "@/components/ui/EventCard";
import RSVPButton from "@/components/events/RSVPButton";
import SaveEventButton from "@/components/events/SaveEventButton";
import ShareButton from "@/components/events/ShareButton";

interface EventDetailPageProps {
  params: {
    id: string;
  };
}

export default async function EventDetailPage({ params }: EventDetailPageProps) {
  const event = await getEventById(params.id);

  if (!event) {
    notFound();
  }

  // Get related events (same category, different event)
  const allEvents = await getEvents({ category: event.category });
  const relatedEvents = allEvents
    .filter((e) => e.id !== event.id)
    .slice(0, 3);

  return (
    <div>
      {/* Event Header */}
      <div className="mb-8">
        {event.imageUrl && (
          <div className="relative w-full h-64 md:h-96 mb-6 rounded-lg overflow-hidden">
            <Image
              src={event.imageUrl}
              alt={event.title}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
          </div>
        )}
        
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div className="flex-1">
            <h1 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
              {event.title}
            </h1>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="inline-block px-3 py-1 bg-accent text-white text-sm rounded-full font-medium">
                {event.category}
              </span>
              {event.price?.isFree && (
                <span className="inline-block px-3 py-1 bg-secondary text-primary text-sm rounded-full font-medium">
                  FREE
                </span>
              )}
            </div>
          </div>
          
          <div className="flex gap-3 items-center">
            <RSVPButton eventId={event.id} />
            <SaveEventButton eventId={event.id} />
            <ShareButton
              eventId={event.id}
              eventTitle={event.title}
              eventUrl={event.url}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Description */}
          <Card className="p-6">
            <h2 className="text-2xl font-bold text-secondary mb-4">About This Event</h2>
            <p className="text-secondary-light leading-relaxed whitespace-pre-line">
              {event.description}
            </p>
          </Card>

          {/* Event Details */}
          <Card className="p-6">
            <h2 className="text-2xl font-bold text-secondary mb-4">Event Details</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <svg
                  className="w-6 h-6 text-accent mt-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <div>
                  <p className="font-semibold text-secondary">Date & Time</p>
                  <p className="text-secondary-light">
                    {formatEventDate(event.startDate)}
                  </p>
                  {event.endDate && (
                    <p className="text-secondary-light text-sm mt-1">
                      Ends: {formatEventDate(event.endDate)}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <svg
                  className="w-6 h-6 text-accent mt-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <div>
                  <p className="font-semibold text-secondary">Venue</p>
                  <p className="text-secondary-light">{event.venue.name}</p>
                  <p className="text-secondary-light text-sm">
                    {event.venue.address}, {event.venue.city}, {event.venue.state}
                    {event.venue.zipCode && ` ${event.venue.zipCode}`}
                  </p>
                </div>
              </div>

              {event.price && (
                <div className="flex items-start gap-3">
                  <svg
                    className="w-6 h-6 text-accent mt-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <div>
                    <p className="font-semibold text-secondary">Price</p>
                    {event.price.isFree ? (
                      <p className="text-accent font-semibold">Free</p>
                    ) : (
                      <p className="text-secondary-light">
                        ${event.price.min}
                        {event.price.max !== event.price.min && ` - $${event.price.max}`}
                        {event.price.currency !== "USD" && ` ${event.price.currency}`}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Map (placeholder) */}
          {event.venue.latitude && event.venue.longitude && (
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-secondary mb-4">Location</h2>
              <div className="w-full h-64 bg-secondary-light rounded-lg flex items-center justify-center">
                <p className="text-primary">Map integration coming soon</p>
              </div>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card className="p-6">
            <h3 className="font-semibold text-secondary mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <div className="w-full">
                <RSVPButton eventId={event.id} />
              </div>
              <Button variant="outline" className="w-full">
                Add to Calendar
              </Button>
              <div className="w-full">
                <ShareButton
                  eventId={event.id}
                  eventTitle={event.title}
                  eventUrl={event.url}
                />
              </div>
            </div>
          </Card>

          {/* Event Info */}
          <Card className="p-6">
            <h3 className="font-semibold text-secondary mb-4">Event Info</h3>
            <div className="space-y-2 text-sm text-secondary-light">
              <p>
                <span className="font-medium">Category:</span> {event.category}
              </p>
              <p>
                <span className="font-medium">City:</span> {event.venue.city}
              </p>
              {event.url && (
                <a
                  href={event.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline block mt-2"
                >
                  View on {event.source === "eventbrite" ? "Eventbrite" : event.source === "ticketmaster" ? "Ticketmaster" : "Original Site"} →
                </a>
              )}
            </div>
          </Card>
        </div>
      </div>

      {/* Related Events */}
      {relatedEvents.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-secondary mb-6">Related Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedEvents.map((relatedEvent) => (
              <EventCard key={relatedEvent.id} event={relatedEvent} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
