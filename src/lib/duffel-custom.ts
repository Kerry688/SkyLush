'use server';

import type { Flight, CabinClass } from './types';
import { format, parseISO } from 'date-fns';
import { DUFFEL_ACCESS_TOKEN } from './duffel-config';

const DUFFEL_API_BASE = 'https://api.duffel.com';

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

function generateAmenities(cabinClass: CabinClass, airline: string): Flight['amenities'] {
  const baseAmenities = {
    wifi: false,
    meals: false,
    entertainment: false,
    powerOutlets: false,
    usbPorts: false,
    baggage: {
      carryOn: true,
      checked: false,
      weightLimit: '7kg',
    },
  };

  // Premium airlines get better amenities
  const premiumAirlines = ['Emirates', 'Singapore Airlines', 'Qatar Airways', 'Cathay Pacific', 'ANA', 'JAL'];
  const isPremiumAirline = premiumAirlines.some(airlineName => airline.includes(airlineName));

  switch (cabinClass) {
    case 'economy':
      return {
        ...baseAmenities,
        wifi: isPremiumAirline,
        meals: true,
        entertainment: true,
        powerOutlets: isPremiumAirline,
        usbPorts: isPremiumAirline,
        baggage: {
          carryOn: true,
          checked: isPremiumAirline,
          weightLimit: isPremiumAirline ? '23kg' : '7kg',
        },
      };
    case 'premium_economy':
      return {
        ...baseAmenities,
        wifi: true,
        meals: true,
        entertainment: true,
        powerOutlets: true,
        usbPorts: true,
        baggage: {
          carryOn: true,
          checked: true,
          weightLimit: '23kg',
        },
      };
    case 'business':
      return {
        ...baseAmenities,
        wifi: true,
        meals: true,
        entertainment: true,
        powerOutlets: true,
        usbPorts: true,
        baggage: {
          carryOn: true,
          checked: true,
          weightLimit: '32kg',
        },
      };
    case 'first':
      return {
        ...baseAmenities,
        wifi: true,
        meals: true,
        entertainment: true,
        powerOutlets: true,
        usbPorts: true,
        baggage: {
          carryOn: true,
          checked: true,
          weightLimit: '40kg',
        },
      };
    default:
      return baseAmenities;
  }
}

function generateSeatInfo(cabinClass: CabinClass): Flight['seatInfo'] {
  switch (cabinClass) {
    case 'economy':
      return {
        pitch: '31-32 inches',
        width: '17-18 inches',
        recline: '2-3 inches',
        legroom: 'Standard',
      };
    case 'premium_economy':
      return {
        pitch: '35-38 inches',
        width: '18-19 inches',
        recline: '4-5 inches',
        legroom: 'Extra',
      };
    case 'business':
      return {
        pitch: '60-78 inches',
        width: '20-24 inches',
        recline: 'Fully flat',
        legroom: 'Generous',
      };
    case 'first':
      return {
        pitch: '78+ inches',
        width: '24+ inches',
        recline: 'Fully flat suite',
        legroom: 'Spacious',
      };
    default:
      return {
        pitch: '31 inches',
        width: '17 inches',
        recline: '2 inches',
        legroom: 'Standard',
      };
  }
}

function calculateLayoverTime(segments: any[]): string {
  if (segments.length < 2) return '';
  
  const firstArrival = parseISO(segments[0].arriving_at);
  const secondDeparture = parseISO(segments[1].departing_at);
  const layoverMinutes = Math.floor((secondDeparture.getTime() - firstArrival.getTime()) / (1000 * 60));
  
  if (layoverMinutes < 60) {
    return `${layoverMinutes}m`;
  } else {
    const hours = Math.floor(layoverMinutes / 60);
    const minutes = layoverMinutes % 60;
    return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;
  }
}

function generateCancellationPolicy(refundable: boolean): string {
  if (refundable) {
    return 'Free cancellation up to 24 hours before departure';
  } else {
    return 'Non-refundable. Changes may be permitted with fees';
  }
}

async function makeDuffelRequest(endpoint: string, method: 'GET' | 'POST' = 'GET', data?: any) {
  if (!DUFFEL_ACCESS_TOKEN) {
    throw new Error('Duffel access token is not configured');
  }

  const url = `${DUFFEL_API_BASE}${endpoint}`;
  
  const headers = {
    'Accept-Encoding': 'gzip',
    'Accept': 'application/json',
    'Duffel-Version': 'v2',
    'Authorization': `Bearer ${DUFFEL_ACCESS_TOKEN}`,
    'Content-Type': 'application/json'
  };

  console.log(`Making ${method} request to: ${url}`);
  console.log('Headers:', headers);

  const response = await fetch(url, {
    method,
    headers,
    body: data ? JSON.stringify(data) : undefined,
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error(`Duffel API Error (${response.status}):`, errorText);
    
    let errorData;
    try {
      errorData = JSON.parse(errorText);
    } catch {
      errorData = { message: errorText };
    }
    
    throw new Error(`Duffel API Error: ${errorData.message || response.statusText}`);
  }

  return await response.json();
}

export async function searchFlights(criteria: {
  origin: string;
  destination: string;
  departure_date: string;
  return_date?: string;
  passengers: number;
  cabin_class: CabinClass;
}): Promise<Flight[]> {
  if (!DUFFEL_ACCESS_TOKEN) {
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

    // Create offer request
    const offerRequestData = {
      data: {
        slices,
        passengers,
        cabin_class: criteria.cabin_class,
        return_offers: true,
      }
    };

    console.log('Creating offer request with data:', offerRequestData);
    
    const offerRequestResponse = await makeDuffelRequest('/air/offer_requests', 'POST', offerRequestData);
    const offerRequest = offerRequestResponse.data;
    
    console.log('Offer request created:', offerRequest.id);

    // Get offers
    const offersResponse = await makeDuffelRequest(
      `/air/offers?offer_request_id=${offerRequest.id}&sort=total_amount&limit=10`
    );
    const offers = offersResponse.data;

    console.log(`Found ${offers.length} offers`);

    const flights: Flight[] = offers.map(offer => {
      // For now, we only display the first leg of the journey.
      // A more complex UI would be needed to show round trips correctly.
      const firstSlice = offer.slices[0];
      const segment = firstSlice.segments[0];
      const departureTime = parseISO(segment.departing_at);
      const arrivalTime = parseISO(segment.arriving_at);

      // Calculate stops
      const stops = firstSlice.segments.length - 1;
      
      // Determine aircraft type from segment data
      const aircraftType = segment.aircraft?.name || 'Unknown';
      const aircraftManufacturer = segment.aircraft?.manufacturer || 'Unknown';
      const aircraftModel = segment.aircraft?.model || 'Unknown';

      // Generate realistic amenities based on cabin class and airline
      const amenities = generateAmenities(criteria.cabin_class, segment.operating_carrier.name);
      
      // Generate seat information
      const seatInfo = generateSeatInfo(criteria.cabin_class);

      return {
        id: offer.id,
        flightNumber: `${segment.operating_carrier.iata_code}${segment.operating_carrier_flight_number}`,
        operator: segment.operating_carrier.name,
        origin: {
          code: segment.origin.iata_code,
          city: segment.origin.city_name || 'N/A',
          time: format(departureTime, 'HH:mm'),
          terminal: segment.origin.terminal || undefined,
          gate: segment.origin.gate || undefined,
        },
        destination: {
          code: segment.destination.iata_code,
          city: segment.destination.city_name || 'N/A',
          time: format(arrivalTime, 'HH:mm'),
          terminal: segment.destination.terminal || undefined,
          gate: segment.destination.gate || undefined,
        },
        duration: formatDuration(firstSlice.duration),
        price: parseFloat(offer.total_amount),
        aircraft: {
          type: aircraftType,
          manufacturer: aircraftManufacturer,
          model: aircraftModel,
        },
        cabinClass: criteria.cabin_class,
        amenities,
        seatInfo,
        stops,
        layoverTime: stops > 0 ? calculateLayoverTime(firstSlice.segments) : undefined,
        bookingClass: offer.passengers[0]?.cabin_class_marketing_name || criteria.cabin_class,
        fareType: offer.passengers[0]?.fare_type || 'Standard',
        refundable: offer.passengers[0]?.refundable || false,
        changeable: offer.passengers[0]?.changeable || false,
        cancellationPolicy: generateCancellationPolicy(offer.passengers[0]?.refundable || false),
      };
    });

    return flights;
  } catch (error: any) {
    console.error('Duffel API Error:', error);
    
    // Return empty array instead of throwing to allow fallback to featured flights
    console.warn('Duffel API failed, returning empty results. Check airport codes and API configuration.');
    return [];
  }
}
