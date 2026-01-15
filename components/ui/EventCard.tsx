import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Event } from "@/lib/types/event";
import { formatEventDateShort, formatEventTime } from "@/lib/utils/date";
import Card from "./Card";

interface EventCardProps {
  event: Event;
  className?: string;
}

export default function EventCard({ event, className = "" }: EventCardProps) {
  const isListView = className.includes("flex");
  
  return (
    <Link href={`/events/${event.id}`}>
      <Card hover className={className}>
        <div className={`relative ${isListView ? "w-48 h-48 flex-shrink-0" : "w-full h-48"} overflow-hidden ${isListView ? "rounded-l-lg" : "rounded-t-lg"}`}>
          {event.imageUrl ? (
            <Image
              src={event.imageUrl}
              alt={event.title}
              fill
              className="object-cover"
              sizes={isListView ? "192px" : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"}
            />
          ) : (
            <div className="w-full h-full bg-secondary-light flex items-center justify-center">
              <span className="text-primary text-sm">No Image</span>
            </div>
          )}
          {event.price?.isFree && (
            <div className="absolute top-2 right-2 bg-accent text-white px-2 py-1 rounded text-xs font-semibold">
              FREE
            </div>
          )}
        </div>
        <div className={`p-4 ${isListView ? "flex-1" : ""}`}>
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-lg text-secondary truncate">
                {event.title}
              </h3>
            </div>
          </div>
          
          <div className="space-y-1 text-sm text-secondary-light">
            <div className="flex items-center gap-1">
              <svg
                className="w-4 h-4"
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
              <span>
                {formatEventDateShort(event.startDate)} at {formatEventTime(event.startDate)}
              </span>
            </div>
            
            <div className="flex items-center gap-1">
              <svg
                className="w-4 h-4"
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
              <span className="truncate">
                {event.venue.name}, {event.venue.city}
              </span>
            </div>
          </div>
          
          <div className="mt-3 flex items-center justify-between gap-2">
            <span className="inline-block px-2 py-1 bg-secondary-light text-primary text-xs rounded">
              {event.category}
            </span>
            {event.price && (
              event.price.isFree ? (
                <span className="text-sm font-semibold text-accent">FREE</span>
              ) : event.price.min > 0 ? (
                <span className="text-sm font-semibold text-secondary">
                  {event.price.min === event.price.max ? (
                    `$${event.price.min.toFixed(2)}`
                  ) : (
                    `From $${event.price.min.toFixed(2)}`
                  )}
                </span>
              ) : (
                <span className="text-sm text-secondary-light">Price TBA</span>
              )
            )}
          </div>
        </div>
      </Card>
    </Link>
  );
}
