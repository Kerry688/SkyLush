# Duffel API Integration

This project uses the Duffel API for real-time flight search functionality.

## Configuration

The Duffel access token is configured in `src/lib/duffel-config.ts`:

```typescript
export const DUFFEL_ACCESS_TOKEN = 'duffel_test_k0CCZeEBWMztvc6eTBjTrMAn0OMb32dBIkXj6vS9wU9';
```

The integration uses a custom HTTP client that properly sends the required headers:

```typescript
// Custom implementation with proper headers
const headers = {
  'Accept-Encoding': 'gzip',
  'Accept': 'application/json',
  'Duffel-Version': 'v2',
  'Authorization': `Bearer ${DUFFEL_ACCESS_TOKEN}`,
  'Content-Type': 'application/json'
};

// Direct fetch calls to Duffel API
const response = await fetch('https://api.duffel.com/air/offer_requests', {
  method: 'POST',
  headers,
  body: JSON.stringify(data)
});
```

## Features

- **Real-time Flight Search**: Search for flights using Duffel's comprehensive airline data
- **Multiple Airlines**: Access to hundreds of airlines worldwide
- **Live Pricing**: Real-time flight prices and availability
- **Flexible Search**: Support for one-way and round-trip flights
- **Cabin Classes**: Economy, Premium Economy, Business, and First class options

## API Usage

The flight search is handled by the `searchFlights` function in `src/lib/duffel.ts`:

```typescript
const flights = await searchFlights({
  origin: 'JFK',
  destination: 'LHR', 
  departure_date: '2024-12-15',
  return_date: '2024-12-22', // Optional for round-trip
  passengers: 2,
  cabin_class: 'economy'
});
```

## Testing

To test the Duffel integration, you can use the test script:

```typescript
import { testDuffelConnection } from '@/lib/test-duffel';

// Run the test
const result = await testDuffelConnection();
console.log(result);
```

## Environment Variables

For production deployment, you should use environment variables instead of hardcoding the token:

1. Create a `.env.local` file:
```
DUFFEL_ACCESS_TOKEN=your_duffel_token_here
```

2. Update `src/lib/duffel-config.ts`:
```typescript
export const DUFFEL_ACCESS_TOKEN = process.env.DUFFEL_ACCESS_TOKEN || '';
```

## Error Handling

The integration includes comprehensive error handling:

- **Token Validation**: Checks if the Duffel token is configured
- **API Errors**: Handles Duffel API errors gracefully
- **Network Issues**: Manages connection problems
- **User Feedback**: Provides clear error messages to users

## Supported Features

- ✅ One-way and round-trip flights
- ✅ Multiple passenger support
- ✅ All cabin classes
- ✅ Real-time pricing
- ✅ Flight duration and timing
- ✅ Airline information
- ✅ Airport codes and city names

## Limitations

- Test token has limited API calls
- Some airlines may not be available in test mode
- Real-time booking requires additional Duffel setup

## Next Steps

1. **Production Token**: Get a production Duffel token for live bookings
2. **Booking Integration**: Implement actual flight booking functionality
3. **Payment Processing**: Add payment handling for bookings
4. **Confirmation System**: Create booking confirmation and management
