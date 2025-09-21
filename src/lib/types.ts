export type Flight = {
  id: string;
  flightNumber: string;
  operator: string;
  origin: {
    code: string;
    city: string;
    time: string;
    date: string;
    terminal?: string;
    gate?: string;
  };
  destination: {
    code: string;
    city: string;
    time: string;
    date: string;
    terminal?: string;
    gate?: string;
  };
  duration: string;
  price: number;
  isRoundTrip?: boolean;
  returnFlight?: {
    flightNumber: string;
    operator: string;
    origin: {
      code: string;
      city: string;
      time: string;
      date: string;
      terminal?: string;
      gate?: string;
    };
    destination: {
      code: string;
      city: string;
      time: string;
      date: string;
      terminal?: string;
      gate?: string;
    };
    duration: string;
    stops: number;
    stopDetails?: {
      airport: string;
      city: string;
      country: string;
      layoverTime: string;
      terminal?: string;
    }[];
  };
  aircraft?: {
    type: string;
    manufacturer: string;
    model: string;
  };
  cabinClass: CabinClass;
  amenities: {
    wifi: boolean;
    meals: boolean;
    entertainment: boolean;
    powerOutlets: boolean;
    usbPorts: boolean;
    baggage: {
      carryOn: boolean;
      checked: boolean;
      weightLimit?: string;
    };
  };
  seatInfo?: {
    pitch: string;
    width: string;
    recline: string;
    legroom: string;
  };
  stops: number;
  layoverTime?: string;
  stopDetails?: {
    airport: string;
    city: string;
    country: string;
    layoverTime: string;
    terminal?: string;
  }[];
  bookingClass?: string;
  fareType?: string;
  refundable: boolean;
  changeable: boolean;
  cancellationPolicy?: string;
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
