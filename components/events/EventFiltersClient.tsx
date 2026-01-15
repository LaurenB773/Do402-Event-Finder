"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { EventFilters } from "@/lib/types/event";
import { PHOENIX_LOCATIONS, EVENT_CATEGORIES, DATE_FILTERS } from "@/lib/constants";

interface EventFiltersClientProps {
  initialFilters: EventFilters;
}

export default function EventFiltersClient({ initialFilters }: EventFiltersClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState<EventFilters>(initialFilters);

  const updateFilters = (newFilters: EventFilters) => {
    setFilters(newFilters);
    
    // Update URL with new filters
    const params = new URLSearchParams();
    if (newFilters.location) params.set("location", newFilters.location);
    if (newFilters.category) params.set("category", newFilters.category);
    if (newFilters.dateFilter) params.set("dateFilter", newFilters.dateFilter);
    if (newFilters.priceFilter) params.set("priceFilter", newFilters.priceFilter);
    if (newFilters.searchQuery) params.set("searchQuery", newFilters.searchQuery);
    
    router.push(`/events?${params.toString()}`);
  };

  const updateFilter = (key: keyof EventFilters, value: any) => {
    updateFilters({ ...filters, [key]: value });
  };

  return (
    <div className="bg-primary p-4 rounded-lg shadow-md mb-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Location Filter */}
        <div>
          <label className="block text-sm font-medium text-secondary mb-2">
            Location
          </label>
          <select
            value={filters.location || ""}
            onChange={(e) => updateFilter("location", e.target.value || undefined)}
            className="w-full px-3 py-2 border border-secondary-light rounded-md text-secondary focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <option value="">All Locations</option>
            {PHOENIX_LOCATIONS.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>

        {/* Category Filter */}
        <div>
          <label className="block text-sm font-medium text-secondary mb-2">
            Category
          </label>
          <select
            value={filters.category || ""}
            onChange={(e) => updateFilter("category", e.target.value || undefined)}
            className="w-full px-3 py-2 border border-secondary-light rounded-md text-secondary focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <option value="">All Categories</option>
            {EVENT_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Date Filter */}
        <div>
          <label className="block text-sm font-medium text-secondary mb-2">
            Date
          </label>
          <select
            value={filters.dateFilter || "all"}
            onChange={(e) => updateFilter("dateFilter", e.target.value === "all" ? undefined : e.target.value)}
            className="w-full px-3 py-2 border border-secondary-light rounded-md text-secondary focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <option value="all">All Dates</option>
            {DATE_FILTERS.map((filter) => (
              <option key={filter.value} value={filter.value}>
                {filter.label}
              </option>
            ))}
          </select>
        </div>

        {/* Price Filter */}
        <div>
          <label className="block text-sm font-medium text-secondary mb-2">
            Price
          </label>
          <select
            value={filters.priceFilter || "all"}
            onChange={(e) => updateFilter("priceFilter", e.target.value === "all" ? undefined : e.target.value)}
            className="w-full px-3 py-2 border border-secondary-light rounded-md text-secondary focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <option value="all">All Prices</option>
            <option value="free">Free Events</option>
            <option value="paid">Paid Events</option>
          </select>
        </div>
      </div>

      {/* Search Bar */}
      <div className="mt-4">
        <label className="block text-sm font-medium text-secondary mb-2">
          Search
        </label>
        <input
          type="text"
          placeholder="Search events..."
          value={filters.searchQuery || ""}
          onChange={(e) => updateFilter("searchQuery", e.target.value || undefined)}
          className="w-full px-4 py-2 border border-secondary-light rounded-md text-secondary focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </div>
    </div>
  );
}
