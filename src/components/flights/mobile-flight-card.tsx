'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Plane, 
  Clock, 
  Heart, 
  Share2, 
  ChevronDown, 
  ChevronUp,
  Wifi,
  Utensils,
  BaggageClaim,
  Star
} from 'lucide-react';
import type { Flight } from '@/lib/types';

interface MobileFlightCardProps {
  flight: Flight;
  onSelect: (flight: Flight) => void;
  formatPrice: (price: number) => string;
}

export function MobileFlightCard({ flight, onSelect, formatPrice }: MobileFlightCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Share functionality
    console.log('Sharing flight:', flight.id);
  };

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <Plane className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-sm">{flight.operator}</p>
              <p className="text-xs text-muted-foreground">{flight.flightNumber}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleFavorite}
              className={`p-2 ${isFavorite ? 'text-red-500' : ''}`}
            >
              <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleShare}
              className="p-2"
            >
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Route */}
        <div className="flex items-center justify-between mb-4">
          <div className="text-center">
            <p className="text-xl font-bold">{flight.origin.code}</p>
            <p className="text-xs text-muted-foreground">{flight.origin.city}</p>
            <p className="text-sm font-medium">{flight.origin.time}</p>
            <p className="text-xs text-muted-foreground">{flight.origin.date}</p>
          </div>
          
          <div className="flex-1 mx-4">
            {/* Multi-stop route visualization */}
            <div className="flex items-center justify-center mb-1">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              <div className="flex-grow border-t-2 border-dotted border-border mx-2"></div>
              
              {/* Show stops if any */}
              {flight.stops > 0 && flight.stopDetails && flight.stopDetails.length > 0 ? (
                <>
                  {flight.stopDetails.map((stop, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                      <div className="flex-grow border-t-2 border-dotted border-orange-300 mx-2"></div>
                    </div>
                  ))}
                </>
              ) : (
                <div className="flex-grow border-t-2 border-dotted border-border mx-2"></div>
              )}
              
              <Plane className="w-4 h-4 text-primary" />
              <div className="flex-grow border-t-2 border-dotted border-border mx-2"></div>
              <div className="w-2 h-2 rounded-full bg-primary"></div>
            </div>
            <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground">
              <Clock className="w-3 h-3" />
              {flight.duration}
              {flight.stops > 0 && (
                <span className="ml-2 text-orange-600 font-medium">
                  {flight.stops} stop{flight.stops > 1 ? 's' : ''}
                </span>
              )}
            </div>
          </div>
          
          <div className="text-center">
            <p className="text-xl font-bold">{flight.destination.code}</p>
            <p className="text-xs text-muted-foreground">{flight.destination.city}</p>
            <p className="text-sm font-medium">{flight.destination.time}</p>
            <p className="text-xs text-muted-foreground">{flight.destination.date}</p>
          </div>
        </div>

        {/* Round Trip Indicator */}
        {flight.isRoundTrip && (
          <div className="mb-4 p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-xs font-bold text-blue-600">↔</span>
              </div>
              <span className="text-sm font-semibold text-blue-800">Round Trip</span>
              <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-700">
                Return: {flight.returnFlight?.destination.date}
              </Badge>
            </div>
            <div className="text-xs text-blue-600">
              Outbound: {flight.origin.code} → {flight.destination.code} • 
              Return: {flight.returnFlight?.origin.code} → {flight.returnFlight?.destination.code}
            </div>
          </div>
        )}

        {/* Price and Actions */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-primary">{formatPrice(flight.price)}</p>
            <p className="text-xs text-muted-foreground">per person</p>
          </div>
          
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              Details
            </Button>
            <Button
              size="sm"
              onClick={() => onSelect(flight)}
              className="bg-primary hover:bg-primary/90"
            >
              Select
            </Button>
          </div>
        </div>

        {/* Expanded Details */}
        {isExpanded && (
          <div className="mt-4 pt-4 border-t border-border space-y-4">
            {/* Amenities */}
            <div>
              <p className="text-sm font-medium mb-2">Included Amenities:</p>
              <div className="flex flex-wrap gap-2">
                {flight.amenities.wifi && (
                  <Badge variant="secondary" className="text-xs">
                    <Wifi className="h-3 w-3 mr-1" />
                    Wi-Fi
                  </Badge>
                )}
                {flight.amenities.meals && (
                  <Badge variant="secondary" className="text-xs">
                    <Utensils className="h-3 w-3 mr-1" />
                    Meals
                  </Badge>
                )}
                {flight.amenities.entertainment && (
                  <Badge variant="secondary" className="text-xs">
                    <Star className="h-3 w-3 mr-1" />
                    Entertainment
                  </Badge>
                )}
                {flight.amenities.powerOutlets && (
                  <Badge variant="secondary" className="text-xs">
                    Power Outlets
                  </Badge>
                )}
                {flight.amenities.usbPorts && (
                  <Badge variant="secondary" className="text-xs">
                    USB Ports
                  </Badge>
                )}
                {flight.amenities.baggage.carryOn && (
                  <Badge variant="secondary" className="text-xs">
                    <BaggageClaim className="h-3 w-3 mr-1" />
                    Carry-on
                  </Badge>
                )}
                {flight.amenities.baggage.checked && (
                  <Badge variant="secondary" className="text-xs">
                    <BaggageClaim className="h-3 w-3 mr-1" />
                    Checked Bag
                  </Badge>
                )}
              </div>
            </div>

            {/* Additional Info */}
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Aircraft Type</p>
                <p className="font-medium">{flight.aircraft?.type || 'Unknown'}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Seat Pitch</p>
                <p className="font-medium">{flight.seatInfo?.pitch || 'Standard'}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Stops</p>
                <p className="font-medium">{flight.stops === 0 ? 'Non-stop' : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}`}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Cabin Class</p>
                <p className="font-medium capitalize">{flight.cabinClass.replace('_', ' ')}</p>
              </div>
            </div>

            {/* Stop Details */}
            {flight.stops > 0 && flight.stopDetails && flight.stopDetails.length > 0 && (
              <div>
                <p className="text-sm font-medium mb-2">Stop Details:</p>
                <div className="space-y-2">
                  {flight.stopDetails.map((stop, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-xs font-bold text-blue-600">{index + 1}</span>
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{stop.airport} - {stop.city}, {stop.country}</p>
                        <p className="text-xs text-muted-foreground">
                          Layover: {stop.layoverTime}
                          {stop.terminal && ` • Terminal: ${stop.terminal}`}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Round Trip Details */}
            {flight.isRoundTrip && flight.returnFlight && (
              <div>
                <p className="text-sm font-medium mb-3">Return Flight Details:</p>
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-xs font-bold text-blue-600">↔</span>
                      </div>
                      <span className="font-semibold text-sm">{flight.returnFlight.flightNumber}</span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {flight.returnFlight.stops === 0 ? 'Non-stop' : `${flight.returnFlight.stops} stop${flight.returnFlight.stops > 1 ? 's' : ''}`}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-center">
                      <p className="text-lg font-bold text-blue-800">{flight.returnFlight.origin.code}</p>
                      <p className="text-xs text-blue-600">{flight.returnFlight.origin.city}</p>
                      <p className="text-sm font-medium">{flight.returnFlight.origin.time}</p>
                      <p className="text-xs text-blue-500">{flight.returnFlight.origin.date}</p>
                    </div>
                    
                    <div className="flex-1 mx-3">
                      <div className="flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                        <div className="flex-grow border-t-2 border-dotted border-blue-300 mx-2"></div>
                        <Plane className="w-4 h-4 text-blue-500" />
                        <div className="flex-grow border-t-2 border-dotted border-blue-300 mx-2"></div>
                        <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                      </div>
                      <div className="flex items-center justify-center gap-1 text-xs text-blue-600 mt-1">
                        <Clock className="w-3 h-3" />
                        {flight.returnFlight.duration}
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <p className="text-lg font-bold text-blue-800">{flight.returnFlight.destination.code}</p>
                      <p className="text-xs text-blue-600">{flight.returnFlight.destination.city}</p>
                      <p className="text-sm font-medium">{flight.returnFlight.destination.time}</p>
                      <p className="text-xs text-blue-500">{flight.returnFlight.destination.date}</p>
                    </div>
                  </div>
                  
                  {/* Return flight stop details */}
                  {flight.returnFlight.stops > 0 && flight.returnFlight.stopDetails && flight.returnFlight.stopDetails.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-blue-200">
                      <p className="text-xs font-medium text-blue-700 mb-2">Return Stops:</p>
                      <div className="space-y-2">
                        {flight.returnFlight.stopDetails.map((stop, index) => (
                          <div key={index} className="flex items-center gap-2 p-2 bg-white rounded border border-blue-100">
                            <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                              <span className="text-xs font-bold text-blue-600">{index + 1}</span>
                            </div>
                            <div className="flex-1">
                              <p className="font-medium text-xs">{stop.airport} - {stop.city}</p>
                              <p className="text-xs text-blue-500">
                                Layover: {stop.layoverTime}
                                {stop.terminal && ` • Terminal: ${stop.terminal}`}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Baggage Information */}
            <div>
              <p className="text-sm font-medium mb-2">Baggage Allowance:</p>
              <div className="flex flex-wrap gap-2">
                {flight.amenities.baggage.carryOn && (
                  <Badge variant="outline" className="text-xs">
                    Carry-on included
                  </Badge>
                )}
                {flight.amenities.baggage.checked && (
                  <Badge variant="outline" className="text-xs">
                    Checked bag: {flight.amenities.baggage.weightLimit}
                  </Badge>
                )}
              </div>
            </div>

            {/* Fare Information */}
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Fare Type</p>
                <p className="font-medium">{flight.fareType}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Refundable</p>
                <p className="font-medium">{flight.refundable ? 'Yes' : 'No'}</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                className="flex-1"
                onClick={() => onSelect(flight)}
              >
                View Full Details
              </Button>
              <Button 
                size="sm" 
                className="flex-1 bg-primary hover:bg-primary/90"
                onClick={() => onSelect(flight)}
              >
                Book Now
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
