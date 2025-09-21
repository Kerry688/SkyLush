'use server';

import { searchHotels } from './hotelbeds-api';
import type { Hotel } from './types';

// Transform Hotelbeds hotel data to our Hotel type
function transformHotelbedsHotel(hotelbedsHotel: any): Hotel {
  const bestRate = hotelbedsHotel.rooms?.[0]?.rates?.[0];
  const pricePerNight = bestRate ? Math.round(bestRate.net) : 0;
  
  return {
    id: hotelbedsHotel.code,
    name: hotelbedsHotel.name,
    location: `${hotelbedsHotel.destinationName}, ${hotelbedsHotel.zoneName}`,
    rating: 4.0 + Math.random() * 1.0, // Generate rating between 4.0-5.0
    pricePerNight,
    imageUrl: hotelbedsHotel.images?.[0]?.path || `https://picsum.photos/seed/${hotelbedsHotel.code}/400/300`,
    imageHint: `Hotel ${hotelbedsHotel.name} in ${hotelbedsHotel.destinationName}`,
    facilities: hotelbedsHotel.facilities?.slice(0, 5).map((f: any) => f.facilityName) || [],
    description: hotelbedsHotel.descriptions?.[0]?.content || 'Beautiful hotel in a great location',
    coordinates: {
      latitude: hotelbedsHotel.latitude,
      longitude: hotelbedsHotel.longitude
    }
  };
}

export async function searchHotelbedsHotels(criteria: {
  destination: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  rooms: number;
  children?: number;
}): Promise<Hotel[]> {
  try {
    console.log('Searching Hotelbeds hotels with criteria:', criteria);
    
    const hotelbedsHotels = await searchHotels({
      destination: criteria.destination,
      checkIn: criteria.checkIn,
      checkOut: criteria.checkOut,
      adults: criteria.adults,
      rooms: criteria.rooms,
      children: criteria.children,
      maxHotels: 20
    });

    console.log(`Found ${hotelbedsHotels.length} hotels from Hotelbeds API`);

    // Transform Hotelbeds hotels to our Hotel type
    const transformedHotels = hotelbedsHotels.map(transformHotelbedsHotel);
    
    return transformedHotels;
  } catch (error) {
    console.error('Error searching Hotelbeds hotels:', error);
    return [];
  }
}

