"use client";

import React from "react";
import { EventFilters } from "@/lib/types/event";
import { PHOENIX_LOCATIONS, EVENT_CATEGORIES, DATE_FILTERS } from "@/lib/constants";

interface EventFiltersProps {
  filters: EventFilters;
  onFiltersChange: (filters: EventFilters) => void;
}

export default function EventFiltersComponent({
  filters,
  onFiltersChange,
}: EventFiltersProps) {
  const updateFilter = (key: keyof EventFilters, value: any) => {
    onFiltersChange({ ...filters, [key]: value });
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
