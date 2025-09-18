import type { Flight, Hotel, Trip, UserProfile } from '@/lib/types';

export const flights: Flight[] = [
  {
    id: 'fl-1',
    flightNumber: 'SB2024',
    operator: 'SkyBooker Airlines',
    origin: { code: 'JFK', city: 'New York', time: '08:00' },
    destination: { code: 'LHR', city: 'London', time: '20:00' },
    duration: '8h 00m',
    price: 650,
  },
  {
    id: 'fl-2',
    flightNumber: 'SB2025',
    operator: 'SkyBooker Airlines',
    origin: { code: 'SFO', city: 'San Francisco', time: '22:00' },
    destination: { code: 'HND', city: 'Tokyo', time: '05:00' },
    duration: '11h 00m',
    price: 1100,
  },
  {
    id: 'fl-3',
    flightNumber: 'SB2026',
    operator: 'SkyBooker Connect',
    origin: { code: 'CDG', city: 'Paris', time: '11:30' },
    destination: { code: 'FCO', city: 'Rome', time: '13:35' },
    duration: '2h 05m',
    price: 150,
  },
];

export const hotels: Hotel[] = [
  {
    id: 'ho-1',
    name: 'The Parisian Dream',
    location: 'Paris, France',
    rating: 4.8,
    pricePerNight: 320,
    imageUrl: 'https://picsum.photos/seed/paris/600/400',
    imageHint: 'Paris hotel',
  },
  {
    id: 'ho-2',
    name: 'Tokyo Metro Tower',
    location: 'Tokyo, Japan',
    rating: 4.6,
    pricePerNight: 280,
    imageUrl: 'https://picsum.photos/seed/tokyo/600/400',
    imageHint: 'Tokyo hotel',
  },
  {
    id: 'ho-3',
    name: 'Bali Beachfront Villa',
    location: 'Bali, Indonesia',
    rating: 4.9,
    pricePerNight: 450,
    imageUrl: 'https://picsum.photos/seed/bali/600/400',
    imageHint: 'Bali resort',
  },
  {
    id: 'ho-4',
    name: 'Santorini Blue Domes',
    location: 'Santorini, Greece',
    rating: 4.7,
    pricePerNight: 400,
    imageUrl: 'https://picsum.photos/seed/santorini/600/400',
    imageHint: 'Santorini hotel',
  },
];

export const trips: Trip[] = [
  {
    id: 'trip-1',
    name: 'Romantic Getaway to Paris',
    flightBooking: {
      id: 'b-fl-1',
      type: 'flight',
      details: {
        id: 'fl-4',
        flightNumber: 'SB1789',
        operator: 'SkyBooker Airlines',
        origin: { code: 'JFK', city: 'New York', time: '19:00' },
        destination: { code: 'CDG', city: 'Paris', time: '08:30' },
        duration: '7h 30m',
        price: 720,
      },
      bookingDate: '2024-08-15',
      confirmationNumber: 'SKYFL843B',
    },
    hotelBooking: {
      id: 'b-ho-1',
      type: 'hotel',
      details: hotels[0],
      bookingDate: '2024-08-15',
      confirmationNumber: 'SKYHO129A',
    },
  },
  {
    id: 'trip-2',
    name: 'Tokyo Adventure',
    flightBooking: {
      id: 'b-fl-2',
      type: 'flight',
      details: flights[1],
      bookingDate: '2024-09-01',
      confirmationNumber: 'SKYFL912C',
    },
    hotelBooking: {
      id: 'b-ho-2',
      type: 'hotel',
      details: hotels[1],
      bookingDate: '2024-09-01',
      confirmationNumber: 'SKYHO482D',
    },
  },
];

export const userProfile: UserProfile = {
  travelHistory:
    'Last year: 2 weeks in Italy (Rome, Florence, Venice), focused on historical sites and food. Six months ago: 4 days in New York, stayed in a boutique hotel in SoHo, visited museums and watched a Broadway show. Past trips to Japan (Kyoto) and Spain (Barcelona).',
  preferences:
    'Prefers boutique hotels over large chains. Enjoys cultural tourism, food tours, and walking around cities. Budget is flexible for good experiences but looks for value in flights. Preferred airlines are those with good service. Likes direct flights. Not interested in nightlife or adventure sports.',
};
