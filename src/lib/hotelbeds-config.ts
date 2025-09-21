// Hotelbeds API Configuration
export const HOTELBEDS_API_KEY = '';
export const HOTELBEDS_SECRET = '';
export const HOTELBEDS_BASE_URL = 'https://api.test.hotelbeds.com';

// API Endpoints
export const HOTELBEDS_ENDPOINTS = {
  AVAILABILITY: '/hotel-api/1.0/hotels',
  BOOKING: '/hotel-api/1.0/bookings',
  CONTENT: '/hotel-content-api/1.0',
  CACHE: '/hotel-cache-api/1.0',
  STATUS: '/hotel-api/1.0/status'
} as const;
