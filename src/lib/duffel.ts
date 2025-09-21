
'use server';

import { Duffel } from '@duffel/api';
import type { Flight, CabinClass } from './types';
import { format, parseISO } from 'date-fns';
import { DUFFEL_ACCESS_TOKEN } from './duffel-config';

// Create a custom Duffel client with proper headers
const duffel = DUFFEL_ACCESS_TOKEN
  ? new Duffel({
      token: DUFFEL_ACCESS_TOKEN,
      // Try to set headers globally if supported
      ...(typeof window === 'undefined' && {
        // Server-side only: try to set default headers
        defaultHeaders: {
          'Duffel-Version': 'v2',
          'Accept': 'application/json',
          'Accept-Encoding': 'gzip'
        }
      })
    })
  : null;

function formatDuration(isoDuration: string | null | undefined): string {
    if (!isoDuration) return '';
    // PT8H30M -> 8h 30m
    const matches = isoDuration.match(/PT(\d+H)?(\d+M)?/);
    if (!matches) return '';
  
    const hours = matches[1] ? parseInt(matches[1].slice(0, -1)) : 0;
    const minutes = matches[2] ? parseInt(matches[2].slice(0, -1)) : 0;
  
    let durationString = '';
    if (hours > 0) {
      durationString += `${hours}h `;
    }
    if (minutes > 0) {
      durationString += `${minutes}m`;
    }
  
    return durationString.trim();
  }

export async function searchFlights(criteria: {
  origin: string;
  destination: string;
  departure_date: string;
  return_date?: string;
  passengers: number;
  cabin_class: CabinClass;
}): Promise<Flight[]> {
  if (!duffel) {
    console.warn("Duffel access token is not configured. Please check your Duffel configuration.");
    return [];
  }
  
  // Validate airport codes
  if (!criteria.origin || !criteria.destination) {
    throw new Error('Origin and destination are required');
  }
  
  if (criteria.origin.length !== 3 || criteria.destination.length !== 3) {
    throw new Error('Airport codes must be 3 characters long');
  }
  
  try {
    console.log('Searching flights with Duffel API:', {
      origin: criteria.origin,
      destination: criteria.destination,
      departure_date: criteria.departure_date,
      passengers: criteria.passengers,
      cabin_class: criteria.cabin_class
    });

    const slices: any[] = [
      {
        origin: criteria.origin,
        destination: criteria.destination,
        departure_date: criteria.departure_date,
      },
    ];

    if (criteria.return_date) {
      slices.push({
        origin: criteria.destination,
        destination: criteria.origin,
        departure_date: criteria.return_date,
      });
    }

    const passengers = Array(criteria.passengers).fill({ type: 'adult' });

    const offerRequest = await duffel.offerRequests.create({
      slices,
      passengers,
      cabin_class: criteria.cabin_class,
      return_offers: true,
    }, {
      headers: {
        'Duffel-Version': 'v2'
      }
    });

    const offers = await duffel.offers.list({
      offer_request_id: offerRequest.id,
      sort: 'total_amount',
      limit: 10,
    }, {
      headers: {
        'Duffel-Version': 'v2'
      }
    });

    const flights: Flight[] = offers.data.map(offer => {
      // For now, we only display the first leg of the journey.
      // A more complex UI would be needed to show round trips correctly.
      const firstSlice = offer.slices[0];
      const segment = firstSlice.segments[0];
      const departureTime = parseISO(segment.departing_at);
      const arrivalTime = parseISO(segment.arriving_at);

      return {
        id: offer.id,
        flightNumber: `${segment.operating_carrier.iata_code}${segment.operating_carrier_flight_number}`,
        operator: segment.operating_carrier.name,
        origin: {
          code: segment.origin.iata_code,
          city: segment.origin.city_name || 'N/A',
          time: format(departureTime, 'HH:mm'),
        },
        destination: {
          code: segment.destination.iata_code,
          city: segment.destination.city_name || 'N/A',
          time: format(arrivalTime, 'HH:mm'),
        },
        duration: formatDuration(firstSlice.duration),
        price: parseFloat(offer.total_amount),
      };
    });

    return flights;
  } catch (error: any) {
    console.error('Duffel API Error:', error);
    
    // Log detailed error information
    if (error.errors && Array.isArray(error.errors)) {
      console.error('Duffel API Errors:', error.errors);
      error.errors.forEach((err: any, index: number) => {
        console.error(`Error ${index + 1}:`, {
          type: err.type,
          message: err.message,
          code: err.code,
          source: err.source
        });
      });
    }
    
    if (error.meta) {
      console.error('Duffel API Meta:', error.meta);
    }
    
    // Return a more specific error message
    const errorMessage = error.errors && error.errors.length > 0 
      ? `Duffel API Error: ${error.errors[0].message || 'Unknown error'}`
      : 'Failed to fetch flights from Duffel API';
      
    // For now, return empty array instead of throwing to allow fallback to featured flights
    console.warn('Duffel API failed, returning empty results. Check airport codes and API configuration.');
    return [];
  }
}
