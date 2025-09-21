import type { Flight, Hotel, Trip, UserProfile } from '@/lib/types';

export const flights: Flight[] = [
  {
    id: 'fl-1',
    flightNumber: 'SB2024',
    operator: 'SkyBooker Airlines',
    origin: { 
      code: 'JFK', 
      city: 'New York', 
      time: '08:00',
      date: '2024-03-15',
      terminal: 'Terminal 4',
      gate: 'A12'
    },
    destination: { 
      code: 'LHR', 
      city: 'London', 
      time: '20:00',
      date: '2024-03-15',
      terminal: 'Terminal 5',
      gate: 'B8'
    },
    duration: '8h 00m',
    price: 650,
    aircraft: {
      type: 'Boeing 777-300ER',
      manufacturer: 'Boeing',
      model: '777-300ER'
    },
    cabinClass: 'economy',
    amenities: {
      wifi: true,
      meals: true,
      entertainment: true,
      powerOutlets: true,
      usbPorts: true,
      baggage: {
        carryOn: true,
        checked: true,
        weightLimit: '23kg'
      }
    },
    seatInfo: {
      pitch: '31-32 inches',
      width: '17-18 inches',
      recline: '2-3 inches',
      legroom: 'Standard'
    },
    stops: 0,
    stopDetails: [],
    bookingClass: 'economy',
    fareType: 'Standard',
    refundable: true,
    changeable: true,
    cancellationPolicy: 'Free cancellation up to 24 hours before departure'
  },
  {
    id: 'fl-2',
    flightNumber: 'SB2025',
    operator: 'SkyBooker Airlines',
    origin: { 
      code: 'SFO', 
      city: 'San Francisco', 
      time: '22:00',
      date: '2024-03-20',
      terminal: 'International Terminal',
      gate: 'A15'
    },
    destination: { 
      code: 'HND', 
      city: 'Tokyo', 
      time: '05:00',
      date: '2024-03-21',
      terminal: 'Terminal 3',
      gate: 'C22'
    },
    duration: '11h 00m',
    price: 1100,
    aircraft: {
      type: 'Boeing 787-9 Dreamliner',
      manufacturer: 'Boeing',
      model: '787-9'
    },
    cabinClass: 'premium_economy',
    amenities: {
      wifi: true,
      meals: true,
      entertainment: true,
      powerOutlets: true,
      usbPorts: true,
      baggage: {
        carryOn: true,
        checked: true,
        weightLimit: '23kg'
      }
    },
    seatInfo: {
      pitch: '35-38 inches',
      width: '18-19 inches',
      recline: '4-5 inches',
      legroom: 'Extra'
    },
    stops: 0,
    stopDetails: [],
    bookingClass: 'premium_economy',
    fareType: 'Flexible',
    refundable: true,
    changeable: true,
    cancellationPolicy: 'Free cancellation up to 24 hours before departure'
  },
  {
    id: 'fl-3',
    flightNumber: 'SB2026',
    operator: 'SkyBooker Connect',
    origin: { 
      code: 'CDG', 
      city: 'Paris', 
      time: '11:30',
      date: '2024-03-25',
      terminal: 'Terminal 2E',
      gate: 'K12'
    },
    destination: { 
      code: 'FCO', 
      city: 'Rome', 
      time: '13:35',
      date: '2024-03-25',
      terminal: 'Terminal 3',
      gate: 'A8'
    },
    duration: '2h 05m',
    price: 150,
    aircraft: {
      type: 'Airbus A320',
      manufacturer: 'Airbus',
      model: 'A320'
    },
    cabinClass: 'economy',
    amenities: {
      wifi: false,
      meals: false,
      entertainment: true,
      powerOutlets: false,
      usbPorts: false,
      baggage: {
        carryOn: true,
        checked: false,
        weightLimit: '7kg'
      }
    },
    seatInfo: {
      pitch: '30 inches',
      width: '17 inches',
      recline: '2 inches',
      legroom: 'Standard'
    },
    stops: 0,
    stopDetails: [],
    bookingClass: 'economy',
    fareType: 'Basic',
    refundable: false,
    changeable: false,
    cancellationPolicy: 'Non-refundable. Changes may be permitted with fees'
  },
  {
    id: 'fl-4',
    flightNumber: 'SB2027',
    operator: 'SkyBooker Connect',
    origin: { 
      code: 'JFK', 
      city: 'New York', 
      time: '08:00',
      date: '2024-03-30',
      terminal: 'Terminal 4',
      gate: 'A12'
    },
    destination: { 
      code: 'SYD', 
      city: 'Sydney', 
      time: '18:00',
      date: '2024-03-31',
      terminal: 'Terminal 1',
      gate: 'B15'
    },
    duration: '22h 00m',
    price: 1200,
    aircraft: {
      type: 'Boeing 777-300ER',
      manufacturer: 'Boeing',
      model: '777-300ER'
    },
    cabinClass: 'economy',
    amenities: {
      wifi: true,
      meals: true,
      entertainment: true,
      powerOutlets: true,
      usbPorts: true,
      baggage: {
        carryOn: true,
        checked: true,
        weightLimit: '23kg'
      }
    },
    seatInfo: {
      pitch: '31-32 inches',
      width: '17-18 inches',
      recline: '2-3 inches',
      legroom: 'Standard'
    },
    stops: 1,
    layoverTime: '2h 30m',
    stopDetails: [
      {
        airport: 'LAX',
        city: 'Los Angeles',
        country: 'United States',
        layoverTime: '2h 30m',
        terminal: 'Terminal 1'
      }
    ],
    bookingClass: 'economy',
    fareType: 'Standard',
    refundable: true,
    changeable: true,
    cancellationPolicy: 'Free cancellation up to 24 hours before departure'
  },
  {
    id: 'fl-5',
    flightNumber: 'SB2028',
    operator: 'SkyBooker Airlines',
    origin: { 
      code: 'NYC', 
      city: 'New York', 
      time: '09:00',
      date: '2024-04-01',
      terminal: 'Terminal 4',
      gate: 'A15'
    },
    destination: { 
      code: 'LON', 
      city: 'London', 
      time: '21:00',
      date: '2024-04-01',
      terminal: 'Terminal 5',
      gate: 'B12'
    },
    duration: '7h 00m',
    price: 850,
    isRoundTrip: true,
    returnFlight: {
      flightNumber: 'SB2029',
      operator: 'SkyBooker Airlines',
      origin: { 
        code: 'LON', 
        city: 'London', 
        time: '14:00',
        date: '2024-04-08',
        terminal: 'Terminal 5',
        gate: 'B12'
      },
      destination: { 
        code: 'NYC', 
        city: 'New York', 
        time: '17:00',
        date: '2024-04-08',
        terminal: 'Terminal 4',
        gate: 'A15'
      },
      duration: '8h 00m',
      stops: 0,
      stopDetails: []
    },
    aircraft: {
      type: 'Boeing 777-300ER',
      manufacturer: 'Boeing',
      model: '777-300ER'
    },
    cabinClass: 'business',
    amenities: {
      wifi: true,
      meals: true,
      entertainment: true,
      powerOutlets: true,
      usbPorts: true,
      baggage: {
        carryOn: true,
        checked: true,
        weightLimit: '32kg'
      }
    },
    seatInfo: {
      pitch: '60-62 inches',
      width: '20-22 inches',
      recline: '6-8 inches',
      legroom: 'Extra'
    },
    stops: 0,
    stopDetails: [],
    bookingClass: 'business',
    fareType: 'Flexible',
    refundable: true,
    changeable: true,
    cancellationPolicy: 'Free cancellation up to 48 hours before departure'
  },
  {
    id: 'fl-6',
    flightNumber: 'SB2030',
    operator: 'SkyBooker Connect',
    origin: { 
      code: 'LAX', 
      city: 'Los Angeles', 
      time: '08:00',
      date: '2024-04-05',
      terminal: 'Terminal 1',
      gate: 'C8'
    },
    destination: { 
      code: 'TOK', 
      city: 'Tokyo', 
      time: '14:00',
      date: '2024-04-06',
      terminal: 'Terminal 1',
      gate: 'A25'
    },
    duration: '12h 00m',
    price: 950,
    isRoundTrip: true,
    returnFlight: {
      flightNumber: 'SB2031',
      operator: 'SkyBooker Connect',
      origin: { 
        code: 'TOK', 
        city: 'Tokyo', 
        time: '16:00',
        date: '2024-04-12',
        terminal: 'Terminal 1',
        gate: 'A25'
      },
      destination: { 
        code: 'LAX', 
        city: 'Los Angeles', 
        time: '11:00',
        date: '2024-04-12',
        terminal: 'Terminal 1',
        gate: 'C8'
      },
      duration: '10h 00m',
      stops: 1,
      stopDetails: [
        {
          airport: 'HNL',
          city: 'Honolulu',
          country: 'United States',
          layoverTime: '1h 45m',
          terminal: 'Terminal 2'
        }
      ]
    },
    aircraft: {
      type: 'Boeing 787-9 Dreamliner',
      manufacturer: 'Boeing',
      model: '787-9'
    },
    cabinClass: 'premium_economy',
    amenities: {
      wifi: true,
      meals: true,
      entertainment: true,
      powerOutlets: true,
      usbPorts: true,
      baggage: {
        carryOn: true,
        checked: true,
        weightLimit: '23kg'
      }
    },
    seatInfo: {
      pitch: '35-38 inches',
      width: '18-19 inches',
      recline: '4-5 inches',
      legroom: 'Extra'
    },
    stops: 1,
    layoverTime: '2h 15m',
    stopDetails: [
      {
        airport: 'HNL',
        city: 'Honolulu',
        country: 'United States',
        layoverTime: '2h 15m',
        terminal: 'Terminal 2'
      }
    ],
    bookingClass: 'premium_economy',
    fareType: 'Standard',
    refundable: true,
    changeable: true,
    cancellationPolicy: 'Free cancellation up to 24 hours before departure'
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
        origin: { 
          code: 'JFK', 
          city: 'New York', 
          time: '19:00',
          terminal: 'Terminal 4',
          gate: 'B15'
        },
        destination: { 
          code: 'CDG', 
          city: 'Paris', 
          time: '08:30',
          terminal: 'Terminal 2E',
          gate: 'K8'
        },
        duration: '7h 30m',
        price: 720,
        aircraft: {
          type: 'Boeing 777-300ER',
          manufacturer: 'Boeing',
          model: '777-300ER'
        },
        cabinClass: 'business',
        amenities: {
          wifi: true,
          meals: true,
          entertainment: true,
          powerOutlets: true,
          usbPorts: true,
          baggage: {
            carryOn: true,
            checked: true,
            weightLimit: '32kg'
          }
        },
        seatInfo: {
          pitch: '60-78 inches',
          width: '20-24 inches',
          recline: 'Fully flat',
          legroom: 'Generous'
        },
        stops: 0,
        bookingClass: 'business',
        fareType: 'Flexible',
        refundable: true,
        changeable: true,
        cancellationPolicy: 'Free cancellation up to 24 hours before departure'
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
