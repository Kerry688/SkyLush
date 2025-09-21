// Hotelbeds API Types
export interface HotelbedsHotel {
  code: string;
  name: string;
  category: string;
  destinationCode: string;
  destinationName: string;
  zoneCode: string;
  zoneName: string;
  latitude: number;
  longitude: number;
  minRate: number;
  maxRate: number;
  currency: string;
  rooms: HotelbedsRoom[];
  images: HotelbedsImage[];
  facilities: HotelbedsFacility[];
  descriptions: HotelbedsDescription[];
}

export interface HotelbedsRoom {
  code: string;
  name: string;
  rates: HotelbedsRate[];
}

export interface HotelbedsRate {
  rateKey: string;
  rateClass: string;
  rateType: string;
  net: number;
  allotment: number;
  paymentType: string;
  packaging: boolean;
  boardType: string;
  boardName: string;
  cancellationPolicies: HotelbedsCancellationPolicy[];
}

export interface HotelbedsImage {
  path: string;
  order: number;
  visualOrder: number;
  roomCode?: string;
  roomType?: string;
}

export interface HotelbedsFacility {
  facilityCode: number;
  facilityGroupCode: number;
  facilityGroupName: string;
  facilityName: string;
  order: number;
  number: number;
  voucher: boolean;
}

export interface HotelbedsDescription {
  type: string;
  content: string;
}

export interface HotelbedsCancellationPolicy {
  amount: number;
  from: string;
  to: string;
  type: string;
}

export interface HotelbedsSearchRequest {
  stay: {
    checkIn: string;
    checkOut: string;
    shiftDays?: number;
  };
  occupancies: {
    rooms: number;
    adults: number;
    paxes: Array<{
      type: string;
      age: number;
    }>;
  }[];
  geolocation?: {
    longitude: number;
    latitude: number;
    radius: number;
    unit: string;
  };
  keywords?: string[];
  hotels?: {
    hotel: number[];
  };
  boards?: string[];
  categories?: string[];
  minRate?: number;
  maxRate?: number;
  maxHotels?: number;
  maxRooms?: number;
  packaging?: boolean;
  language: string;
  currency: string;
}

export interface HotelbedsSearchResponse {
  auditData: {
    processTime: number;
    timestamp: string;
    requestHost: string;
    serverId: string;
    environment: string;
    release: string;
    token: string;
    internal: string;
  };
  hotels: {
    hotels: HotelbedsHotel[];
  };
}

