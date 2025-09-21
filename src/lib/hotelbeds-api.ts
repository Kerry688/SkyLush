'use server';

import { HOTELBEDS_API_KEY, HOTELBEDS_SECRET, HOTELBEDS_BASE_URL, HOTELBEDS_ENDPOINTS } from './hotelbeds-config';
import type { 
  HotelbedsSearchRequest, 
  HotelbedsSearchResponse, 
  HotelbedsHotel 
} from './hotelbeds-types';
import crypto from 'crypto';

// Generate Hotelbeds API signature
function generateSignature(apiKey: string, secret: string, timestamp: string): string {
  const message = apiKey + secret + timestamp;
  return crypto.createHash('sha256').update(message).digest('hex');
}

// Hotelbeds uses direct signature authentication - no separate token needed

// Search hotels using Hotelbeds API
export async function searchHotels(criteria: {
  destination: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  rooms: number;
  children?: number;
  maxHotels?: number;
}): Promise<HotelbedsHotel[]> {
  if (!HOTELBEDS_API_KEY || HOTELBEDS_API_KEY === 'your-api-key-here') {
    console.warn("Hotelbeds API key is not configured. Please check your Hotelbeds configuration.");
    return [];
  }

  try {
    console.log('Searching hotels with Hotelbeds API:', criteria);

    // Generate timestamp and signature for this request
    const timestamp = Math.floor(Date.now() / 1000).toString();
    const signature = generateSignature(HOTELBEDS_API_KEY, HOTELBEDS_SECRET, timestamp);

    // Prepare search request - Hotelbeds uses different structure
    const searchRequest = {
      stay: {
        checkIn: criteria.checkIn,
        checkOut: criteria.checkOut,
      },
      occupancies: [{
        rooms: criteria.rooms,
        adults: criteria.adults,
        children: criteria.children || 0,
        paxes: [
          ...Array(criteria.adults).fill({ type: 'AD', age: 30 }),
          ...(criteria.children ? Array(criteria.children).fill({ type: 'CH', age: 8 }) : [])
        ]
      }],
      currency: 'USD',
      maxHotels: criteria.maxHotels || 20,
      packaging: false
    };

    // Add destination filter using the correct format
    if (criteria.destination) {
      // Use destination code for major cities
      const destinationCodes: { [key: string]: string } = {
        'paris': 'PAR',
        'london': 'LON', 
        'new york': 'NYC',
        'tokyo': 'TYO',
        'cairo': 'CAI',
        'madrid': 'MAD',
        'rome': 'ROM',
        'berlin': 'BER',
        'amsterdam': 'AMS',
        'barcelona': 'BCN'
      };
      
      const destinationKey = criteria.destination.toLowerCase();
      const destinationCode = destinationCodes[destinationKey];
      
      if (destinationCode) {
        searchRequest.destination = {
          code: destinationCode
        };
        console.log('Using destination code:', destinationCode, 'for', criteria.destination);
      } else {
        console.log('No destination code found for:', criteria.destination, '- searching without destination filter');
      }
    }

    console.log('Making POST request to Hotelbeds availability API');
    console.log('Request data:', JSON.stringify(searchRequest, null, 2));
    console.log('API Key:', HOTELBEDS_API_KEY);
    console.log('Signature:', signature);
    console.log('Timestamp:', timestamp);

    const response = await fetch(`${HOTELBEDS_BASE_URL}${HOTELBEDS_ENDPOINTS.AVAILABILITY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Api-key': HOTELBEDS_API_KEY,
        'X-Signature': signature,
        'Accept-Encoding': 'gzip',
      },
      body: JSON.stringify(searchRequest)
    });

    console.log('Response status:', response.status);
    console.log('Response headers:', Object.fromEntries(response.headers.entries()));

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Hotelbeds API Error Response:', errorText);
      console.error('Error status:', response.status);
      console.error('Error statusText:', response.statusText);
      throw new Error(`Hotelbeds API failed: ${response.status} ${response.statusText} - ${errorText}`);
    }

    const data = await response.json();
    console.log('Found', data.hotels?.hotels?.length || 0, 'hotels from Hotelbeds');
    console.log('Response data:', JSON.stringify(data, null, 2));

    return data.hotels?.hotels || [];

  } catch (error: any) {
    console.error('Hotelbeds API Error:', error);
    
    const errorMessage = error.message || 'Failed to fetch hotels from Hotelbeds API';
    console.warn('Hotelbeds API failed, returning empty results. Check API configuration.');
    return [];
  }
}

// Get hotel content (images, descriptions, facilities)
export async function getHotelContent(hotelCode: string): Promise<any> {
  if (!HOTELBEDS_API_KEY || HOTELBEDS_API_KEY === 'your-api-key-here') {
    return null;
  }

  try {
    // Generate timestamp and signature for this request
    const timestamp = Math.floor(Date.now() / 1000).toString();
    const signature = generateSignature(HOTELBEDS_API_KEY, HOTELBEDS_SECRET, timestamp);
    
    const response = await fetch(`${HOTELBEDS_BASE_URL}${HOTELBEDS_ENDPOINTS.CONTENT}/hotels/${hotelCode}`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Api-key': HOTELBEDS_API_KEY,
        'X-Signature': signature,
        'Accept-Encoding': 'gzip',
      }
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Hotelbeds content API error:', errorText);
      throw new Error(`Hotelbeds content API failed: ${response.status} ${response.statusText} - ${errorText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Hotelbeds content API error:', error);
    return null;
  }
}
