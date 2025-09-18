export type Flight = {
  id: string;
  flightNumber: string;
  operator: string;
  origin: {
    code: string;
    city: string;
    time: string;
  };
  destination: {
    code: string;
    city: string;
    time: string;
  };
  duration: string;
  price: number;
};

export type Hotel = {
  id: string;
  name: string;
  location: string;
  rating: number;
  pricePerNight: number;
  imageUrl: string;
  imageHint: string;
};

export type Booking = {
  id: string;
  type: 'flight' | 'hotel';
  details: Flight | Hotel;
  bookingDate: string;
  confirmationNumber: string;
};

export type Trip = {
  id: string;
  name: string;
  flightBooking: Booking;
  hotelBooking: Booking;
};

export type UserProfile = {
  travelHistory: string;
  preferences: string;
};

export type CabinClass = 'economy' | 'premium_economy' | 'business' | 'first';
