'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Plane, 
  Clock, 
  DollarSign, 
  Star, 
  Wifi, 
  Utensils, 
  BaggageClaim,
  X,
  GitCompare,
  CheckCircle,
  XCircle
} from 'lucide-react';
import type { Flight } from '@/lib/types';

interface FlightComparisonProps {
  flights: Flight[];
  onClose: () => void;
  formatPrice: (price: number) => string;
}

export function FlightComparison({ flights, onClose, formatPrice }: FlightComparisonProps) {
  const [selectedFlights, setSelectedFlights] = useState<Set<string>>(new Set());

  const toggleFlight = (flightId: string) => {
    const newSelected = new Set(selectedFlights);
    if (newSelected.has(flightId)) {
      newSelected.delete(flightId);
    } else {
      newSelected.add(flightId);
    }
    setSelectedFlights(newSelected);
  };

  const compareFlights = () => {
    // Implementation for flight comparison
    console.log('Comparing flights:', Array.from(selectedFlights));
  };

  const getFlightFeatures = (flight: Flight) => {
    return [
      { name: 'Wi-Fi', available: true, icon: Wifi },
      { name: 'Meals', available: true, icon: Utensils },
      { name: 'Baggage', available: true, icon: BaggageClaim },
      { name: 'Entertainment', available: true, icon: Star },
    ];
  };

  const parseDuration = (duration: string): number => {
    const match = duration.match(/(\d+)h\s*(\d+)?m?/);
    if (!match) return 0;
    const hours = parseInt(match[1]);
    const minutes = parseInt(match[2] || '0');
    return hours + minutes / 60;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Compare Flights</h2>
          <p className="text-muted-foreground">
            Select up to 3 flights to compare features and prices
          </p>
        </div>
        <Button variant="outline" onClick={onClose}>
          <X className="h-4 w-4 mr-2" />
          Close
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {flights.map((flight) => {
          const isSelected = selectedFlights.has(flight.id);
          const features = getFlightFeatures(flight);
          
          return (
            <Card 
              key={flight.id} 
              className={`cursor-pointer transition-all duration-200 ${
                isSelected ? 'ring-2 ring-primary shadow-lg' : 'hover:shadow-md'
              }`}
              onClick={() => toggleFlight(flight.id)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <Plane className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{flight.operator}</p>
                      <p className="text-xs text-muted-foreground">{flight.flightNumber}</p>
                    </div>
                  </div>
                  {isSelected && (
                    <CheckCircle className="h-5 w-5 text-primary" />
                  )}
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Route */}
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <span className="text-lg font-bold">{flight.origin.code}</span>
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-primary"></div>
                      <div className="w-8 border-t border-dashed border-border mx-1"></div>
                      <Plane className="w-3 h-3 text-primary" />
                      <div className="w-8 border-t border-dashed border-border mx-1"></div>
                      <div className="w-2 h-2 rounded-full bg-primary"></div>
                    </div>
                    <span className="text-lg font-bold">{flight.destination.code}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {flight.origin.time} - {flight.destination.time}
                  </p>
                </div>

                <Separator />

                {/* Price */}
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">{formatPrice(flight.price)}</p>
                  <p className="text-xs text-muted-foreground">per person</p>
                </div>

                <Separator />

                {/* Features */}
                <div className="space-y-2">
                  <p className="text-sm font-medium">Included Features:</p>
                  <div className="grid grid-cols-2 gap-2">
                    {features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2 text-xs">
                        <feature.icon className="h-3 w-3 text-green-500" />
                        <span>{feature.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Duration */}
                <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {flight.duration}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {selectedFlights.size > 0 && (
        <div className="flex justify-center">
          <Button 
            onClick={compareFlights}
            className="bg-primary hover:bg-primary/90"
            disabled={selectedFlights.size < 2}
          >
            <GitCompare className="h-4 w-4 mr-2" />
            Compare {selectedFlights.size} Flight{selectedFlights.size > 1 ? 's' : ''}
          </Button>
        </div>
      )}
    </div>
  );
}
