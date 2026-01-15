# API Setup Guide for Do402

## Overview

Do402 integrates with multiple event APIs to provide comprehensive event listings for the Phoenix area:
- **Ticketmaster Discovery API** - Major concerts, sports, and entertainment events
- **Eventbrite API** - Local events, workshops, meetups, and community events
- **Mock Events** - Always available as fallback

## Quick Setup

### 1. Ticketmaster API

1. **Get API Key**:
   - Visit https://developer.ticketmaster.com/
   - Sign up or log in
   - Create a new application
   - Copy your API key

2. **Add to `.env`**:
   ```env
   TICKETMASTER_API_KEY="your-ticketmaster-api-key"
   ```

3. **Rate Limits**:
   - 5,000 API calls per day
   - 5 requests per second
   - Events are cached for 1 hour

### 2. Eventbrite API

1. **Get API Key**:
   - Visit https://www.eventbrite.com/platform/api/
   - Sign up or log in
   - Go to "Developer" section
   - Create a new OAuth token or use Personal OAuth Token
   - Copy your token

2. **Add to `.env`**:
   ```env
   EVENTBRITE_API_KEY="your-eventbrite-token"
   ```

3. **Rate Limits**:
   - Varies by plan (free tier available)
   - Events are cached for 1 hour

## Testing

### Check if APIs are Working

1. **Visit `/events` page**
2. **Look for debug info** (development mode only):
   - Shows number of events from each source
   - Shows API configuration status

3. **Check browser console**:
   - Look for API fetch logs
   - Check for any error messages

### Manual API Test

**Ticketmaster**:
```bash
curl "https://app.ticketmaster.com/discovery/v2/events.json?apikey=YOUR_KEY&dmaId=359&size=5"
```

**Eventbrite**:
```bash
curl "https://www.eventbriteapi.com/v3/events/search/?token=YOUR_TOKEN&location.address=Phoenix,%20AZ&expand=venue"
```

## Troubleshooting

### No Events Showing

1. **Check mock events**: You should always see 6 mock events even without API keys
2. **Check API keys**: Make sure they're in `.env` file
3. **Restart server**: After adding API keys, restart `npm run dev`
4. **Check console**: Look for error messages

### Events Not Loading from APIs

1. **Verify API keys are correct**
2. **Check API quotas**: Make sure you haven't exceeded rate limits
3. **Test API directly**: Use curl commands above
4. **Check network**: Ensure your server can reach external APIs

### Only Mock Events Showing

- This is normal if API keys aren't set
- Mock events ensure the site always works
- Add API keys to get real events

## Event Sources

### Ticketmaster
- **Coverage**: Phoenix DMA (ID: 359) - includes Phoenix, Mesa, Chandler, Scottsdale, Tempe, etc.
- **Event Types**: Concerts, sports, theater, comedy, festivals
- **Categories**: Music, Sports, Arts & Culture, Comedy

### Eventbrite
- **Coverage**: 50-mile radius from Phoenix
- **Event Types**: Local events, workshops, meetups, classes, networking
- **Categories**: All categories including Workshops, Networking, Food & Drink

### Mock Events
- **Always Available**: 6 sample Phoenix events
- **Purpose**: Fallback and development
- **Categories**: Various

## Best Practices

1. **Always have API keys set** for production
2. **Monitor rate limits** to avoid hitting quotas
3. **Use caching** (already implemented - 1 hour cache)
4. **Handle errors gracefully** (already implemented - falls back to mock)

## Next Steps

After setting up APIs:
1. Events will automatically fetch from both sources
2. Filters work across all event sources
3. Events are deduplicated automatically
4. Real-time updates every hour (cache refresh)
