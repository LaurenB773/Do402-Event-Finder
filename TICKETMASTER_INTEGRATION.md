# Ticketmaster API Integration Guide

## Overview

The Do402 application now integrates with the Ticketmaster Discovery API to fetch real event data for the Phoenix metropolitan area.

## Setup

### 1. Get Your Ticketmaster API Key

1. Visit [Ticketmaster Developer Portal](https://developer.ticketmaster.com/)
2. Sign up or log in
3. Create a new application
4. Copy your API key

### 2. Add API Key to Environment Variables

Add your Ticketmaster API key to your `.env` file:

```env
TICKETMASTER_API_KEY="your-api-key-here"
```

### 3. Restart Your Development Server

After adding the API key, restart your Next.js server:

```bash
npm run dev
```

## How It Works

### API Integration

The integration uses the Ticketmaster Discovery API v2:
- **Base URL**: `https://app.ticketmaster.com/discovery/v2/`
- **Endpoint**: `/events.json`
- **Documentation**: [Ticketmaster Discovery API](https://developer.ticketmaster.com/products-and-docs/apis/discovery-api/v2/#search-events-v2)

### Phoenix Area Coverage

The integration uses **DMA ID 359** (Phoenix) to fetch events from:
- Phoenix
- Mesa
- Chandler
- Scottsdale
- Tempe
- And surrounding areas

### Event Mapping

Ticketmaster events are automatically mapped to Do402's event format:

- **Categories**: Ticketmaster segments/genres are mapped to Do402 categories:
  - Music → Music
  - Sports → Sports
  - Arts & Theatre → Arts & Culture
  - Comedy → Comedy
  - And more...

- **Venues**: Full venue information including address, city, coordinates
- **Pricing**: Price ranges are extracted and free events are identified
- **Images**: Event images are pulled from Ticketmaster
- **Dates**: Start and end dates/times are properly formatted

### Features

1. **Automatic Event Fetching**: Events are fetched when you visit the events page
2. **Smart Filtering**: Filters work with Ticketmaster events:
   - Location filtering (by city)
   - Category filtering
   - Date filtering (Today, This Week, Weekend, Month)
   - Price filtering (Free/Paid)
   - Search by keyword

3. **Caching**: API responses are cached for 1 hour to reduce API calls

4. **Fallback**: If Ticketmaster API is unavailable, mock events are shown

## API Rate Limits

According to Ticketmaster documentation:
- **Default quota**: 5,000 API calls per day
- **Rate limit**: 5 requests per second
- **Deep paging**: Only supports retrieving up to the 1000th item

The integration respects these limits by:
- Caching responses for 1 hour
- Fetching up to 200 events per request
- Using Next.js revalidation for efficient caching

## Testing the Integration

1. **Check if API key is set**:
   - If not set, you'll see mock events only
   - Check browser console for warnings

2. **View events**:
   - Visit `/events` page
   - You should see real Ticketmaster events mixed with mock events

3. **Test filters**:
   - Try filtering by category, location, date
   - Search for specific events

## Troubleshooting

### No Events Showing

- **Check API key**: Make sure `TICKETMASTER_API_KEY` is set in `.env`
- **Check console**: Look for error messages in browser console
- **Verify API key**: Test your API key directly:
  ```bash
  curl "https://app.ticketmaster.com/discovery/v2/events.json?apikey=YOUR_KEY&dmaId=359&size=1"
  ```

### Events Not Filtering Correctly

- Location filtering works on the client-side after fetching
- Some filters (like category) are applied at the API level
- Date filters are converted to API date ranges

### API Errors

- **401 Unauthorized**: Invalid API key
- **429 Too Many Requests**: Rate limit exceeded (wait and retry)
- **500 Server Error**: Ticketmaster API issue (temporary)

## Future Enhancements

Potential improvements:
- [ ] Eventbrite API integration
- [ ] Google Events API integration
- [ ] Real-time event updates
- [ ] Event popularity scoring
- [ ] Advanced filtering options
- [ ] Event recommendations

## API Reference

For detailed API documentation, visit:
https://developer.ticketmaster.com/products-and-docs/apis/discovery-api/v2/#search-events-v2
