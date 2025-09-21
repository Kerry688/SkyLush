'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Plane, 
  TrendingUp, 
  Clock, 
  DollarSign,
  ArrowRight,
  Star,
  MapPin
} from 'lucide-react';
import Image from 'next/image';

interface PopularRoute {
  id: string;
  from: {
    code: string;
    city: string;
    country: string;
  };
  to: {
    code: string;
    city: string;
    country: string;
  };
  price: number;
  duration: string;
  popularity: number;
  image: string;
  description: string;
}

interface PopularRoutesProps {
  onRouteSelect: (from: string, to: string) => void;
}

const popularRoutes: PopularRoute[] = [
  {
    id: 'nyc-london',
    from: { code: 'JFK', city: 'New York', country: 'USA' },
    to: { code: 'LHR', city: 'London', country: 'UK' },
    price: 650,
    duration: '7h 30m',
    popularity: 95,
    image: 'https://picsum.photos/seed/nyc-london/400/200',
    description: 'Transatlantic classic'
  },
  {
    id: 'sf-tokyo',
    from: { code: 'SFO', city: 'San Francisco', country: 'USA' },
    to: { code: 'HND', city: 'Tokyo', country: 'Japan' },
    price: 1100,
    duration: '11h 15m',
    popularity: 88,
    image: 'https://picsum.photos/seed/sf-tokyo/400/200',
    description: 'Pacific adventure'
  },
  {
    id: 'paris-rome',
    from: { code: 'CDG', city: 'Paris', country: 'France' },
    to: { code: 'FCO', city: 'Rome', country: 'Italy' },
    price: 150,
    duration: '2h 05m',
    popularity: 92,
    image: 'https://picsum.photos/seed/paris-rome/400/200',
    description: 'European romance'
  },
  {
    id: 'lax-sydney',
    from: { code: 'LAX', city: 'Los Angeles', country: 'USA' },
    to: { code: 'SYD', city: 'Sydney', country: 'Australia' },
    price: 1200,
    duration: '14h 30m',
    popularity: 85,
    image: 'https://picsum.photos/seed/lax-sydney/400/200',
    description: 'Down under journey'
  },
  {
    id: 'dubai-singapore',
    from: { code: 'DXB', city: 'Dubai', country: 'UAE' },
    to: { code: 'SIN', city: 'Singapore', country: 'Singapore' },
    price: 280,
    duration: '7h 20m',
    popularity: 90,
    image: 'https://picsum.photos/seed/dubai-singapore/400/200',
    description: 'Asian connection'
  },
  {
    id: 'miami-barcelona',
    from: { code: 'MIA', city: 'Miami', country: 'USA' },
    to: { code: 'BCN', city: 'Barcelona', country: 'Spain' },
    price: 450,
    duration: '8h 45m',
    popularity: 87,
    image: 'https://picsum.photos/seed/miami-barcelona/400/200',
    description: 'Mediterranean escape'
  }
];

export function PopularRoutes({ onRouteSelect }: PopularRoutesProps) {
  const handleRouteClick = (route: PopularRoute) => {
    onRouteSelect(route.from.code, route.to.code);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <TrendingUp className="h-5 w-5 text-primary" />
        <h2 className="text-xl font-semibold">Popular Routes</h2>
        <Badge variant="secondary" className="ml-2">
          <Star className="h-3 w-3 mr-1" />
          Trending
        </Badge>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {popularRoutes.map((route) => (
          <Card 
            key={route.id} 
            className="group cursor-pointer hover:shadow-lg transition-all duration-300 overflow-hidden"
            onClick={() => handleRouteClick(route)}
          >
            <div className="relative h-32">
              <Image
                src={route.image}
                alt={`${route.from.city} to ${route.to.city}`}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute top-2 right-2">
                <Badge variant="secondary" className="bg-white/90 text-black">
                  {route.popularity}% popular
                </Badge>
              </div>
            </div>
            
            <CardContent className="p-4">
              <div className="space-y-3">
                {/* Route */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="text-center">
                      <p className="font-bold text-lg">{route.from.code}</p>
                      <p className="text-xs text-muted-foreground">{route.from.city}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground mx-2" />
                    <div className="text-center">
                      <p className="font-bold text-lg">{route.to.code}</p>
                      <p className="text-xs text-muted-foreground">{route.to.city}</p>
                    </div>
                  </div>
                </div>
                
                {/* Description */}
                <p className="text-sm text-muted-foreground italic">
                  {route.description}
                </p>
                
                {/* Price and Duration */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 text-sm">
                      <DollarSign className="h-4 w-4 text-green-600" />
                      <span className="font-bold text-lg">${route.price}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{route.duration}</span>
                    </div>
                  </div>
                </div>
                
                {/* Action */}
                <Button 
                  size="sm" 
                  className="w-full group-hover:bg-primary/90"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRouteClick(route);
                  }}
                >
                  <Plane className="h-4 w-4 mr-2" />
                  Search Flights
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
