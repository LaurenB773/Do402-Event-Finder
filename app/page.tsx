import React from "react";
import Link from "next/link";
import { getFeaturedEvents } from "@/lib/api/events";
import EventCard from "@/components/ui/EventCard";
import Button from "@/components/ui/Button";
import { EVENT_CATEGORIES, PHOENIX_LOCATIONS } from "@/lib/constants";

export default async function HomePage() {
  const featuredEvents = await getFeaturedEvents();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-secondary via-secondary-dark to-secondary mb-12 rounded-lg overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=1920')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }} />
        </div>
        <div className="relative px-8 py-16 md:py-24 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-primary mb-4">
            Discover Events in the Valley
          </h1>
          <p className="text-xl text-primary/90 mb-8 max-w-2xl mx-auto">
            Find the best events happening in Phoenix, Mesa, Chandler, Scottsdale, and the entire Phoenix metropolitan area.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/events">
              <Button size="lg" variant="primary">
                Browse All Events
              </Button>
            </Link>
            <Link href="/events?dateFilter=today">
              <Button size="lg" variant="outline" className="bg-transparent border-primary text-primary hover:bg-primary/10">
                Events Today
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Filters */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-secondary mb-4">Quick Filters</h2>
        <div className="flex flex-wrap gap-2 mb-6">
          <Link href="/events?dateFilter=today">
            <Button variant="outline" size="sm">Today</Button>
          </Link>
          <Link href="/events?dateFilter=week">
            <Button variant="outline" size="sm">This Week</Button>
          </Link>
          <Link href="/events?dateFilter=weekend">
            <Button variant="outline" size="sm">This Weekend</Button>
          </Link>
          <Link href="/events?priceFilter=free">
            <Button variant="outline" size="sm">Free Events</Button>
          </Link>
        </div>
      </section>

      {/* Featured Events */}
      <section className="mb-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-secondary">Featured Events</h2>
          <Link href="/events">
            <Button variant="outline" size="sm">View All</Button>
          </Link>
        </div>
        {featuredEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-primary rounded-lg">
            <p className="text-secondary-light text-lg mb-4">No featured events available at the moment.</p>
            <Link href="/events">
              <Button variant="primary">Browse All Events</Button>
            </Link>
          </div>
        )}
      </section>

      {/* Categories */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-secondary mb-6">Browse by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {EVENT_CATEGORIES.map((category) => (
            <Link
              key={category}
              href={`/events?category=${encodeURIComponent(category)}`}
              className="bg-primary p-4 rounded-lg shadow-md hover:shadow-lg transition-all text-center border-2 border-accent hover:bg-accent group"
            >
              <span className="text-secondary font-medium group-hover:text-primary">{category}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Locations */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-secondary mb-6">Popular Locations</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {PHOENIX_LOCATIONS.slice(0, 10).map((location) => (
            <Link
              key={location}
              href={`/events?location=${encodeURIComponent(location)}`}
              className="bg-primary p-4 rounded-lg shadow-md hover:shadow-lg transition-all text-center border-2 border-accent hover:bg-accent group"
            >
              <span className="text-secondary font-medium group-hover:text-primary">{location}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
