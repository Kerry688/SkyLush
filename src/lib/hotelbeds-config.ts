// Hotelbeds API Configuration
export const HOTELBEDS_API_KEY = process.env.HOTELBEDS_API_KEY || 'aeec4d01b3ebae8f44835a223702c36b';
export const HOTELBEDS_SECRET = process.env.HOTELBEDS_SECRET || '5e720c6cfb';
export const HOTELBEDS_BASE_URL = 'https://api.test.hotelbeds.com';

// API Endpoints
export const HOTELBEDS_ENDPOINTS = {
  AVAILABILITY: '/hotel-api/1.0/hotels',
  BOOKING: '/hotel-api/1.0/bookings',
  CONTENT: '/hotel-content-api/1.0',
  CACHE: '/hotel-cache-api/1.0',
  STATUS: '/hotel-api/1.0/status'
} as const;
