'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { flights as featuredFlights } from '@/lib/data';
import type { Flight, CabinClass } from '@/lib/types';
import { AirportInput } from '@/components/flights/airport-input';
import { FlightComparison } from '@/components/flights/flight-comparison';
import { MobileFlightCard } from '@/components/flights/mobile-flight-card';
import { PopularRoutes } from '@/components/flights/popular-routes';
import { SearchSuggestions } from '@/components/flights/search-suggestions';
import { useIsMobile } from '@/hooks/use-mobile';
import {
  ArrowRight,
  CalendarIcon,
  MapPin,
  Plane,
  Clock,
  Loader2,
  Users,
  Armchair,
  Filter,
  SortAsc,
  SortDesc,
  Star,
  TrendingUp,
  ChevronDown,
  ChevronUp,
  Wifi,
  Utensils,
  BaggageClaim,
  X,
  Search,
  Heart,
  Share2,
  GitCompare,
  Grid3X3,
  List,
  Zap,
  Shield,
  Award,
  Sparkles,
  Globe,
  Navigation,
  Compass,
} from 'lucide-react';
import { format } from 'date-fns';
import { useState, useEffect, useMemo } from 'react';
import { searchDuffelFlights } from '@/lib/actions';
import type { DateRange } from 'react-day-picker';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';

type SortOption = 'price' | 'duration' | 'departure' | 'arrival';
type FilterOptions = {
  priceRange: [number, number];
  duration: number | null;
  stops: number | null;
  airlines: string[];
};

const popularDestinations = [
  { code: 'NYC', city: 'New York', country: 'USA', image: 'https://picsum.photos/seed/nyc/300/200' },
  { code: 'LON', city: 'London', country: 'UK', image: 'https://picsum.photos/seed/london/300/200' },
  { code: 'PAR', city: 'Paris', country: 'France', image: 'https://picsum.photos/seed/paris/300/200' },
  { code: 'TOK', city: 'Tokyo', country: 'Japan', image: 'https://picsum.photos/seed/tokyo/300/200' },
  { code: 'SYD', city: 'Sydney', country: 'Australia', image: 'https://picsum.photos/seed/sydney/300/200' },
  { code: 'ROM', city: 'Rome', country: 'Italy', image: 'https://picsum.photos/seed/rome/300/200' },
];

export default function FlightsPage() {
  const { toast } = useToast();
  const [flights, setFlights] = useState<Flight[]>(featuredFlights);
  const [isLoading, setIsLoading] = useState(false);
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [dates, setDates] = useState<DateRange | undefined>(undefined);
  const [passengers, setPassengers] = useState(1);
  const [cabinClass, setCabinClass] = useState<CabinClass>('economy');
  const [sortBy, setSortBy] = useState<SortOption>('price');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({
    priceRange: [0, 2000],
    duration: null,
    stops: null,
    airlines: [],
  });
  const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null);
  const [showComparison, setShowComparison] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [searchMode, setSearchMode] = useState<'simple' | 'advanced'>('simple');
  const [tripType, setTripType] = useState<'one-way' | 'round-trip' | 'multi-city'>('round-trip');
  const isMobile = useIsMobile();

  // Handle trip type change
  const handleTripTypeChange = (newTripType: 'one-way' | 'round-trip' | 'multi-city') => {
    setTripType(newTripType);
    
    // Clear return date when switching to one-way
    if (newTripType === 'one-way' && dates?.to) {
      setDates({ from: dates.from, to: undefined });
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!origin || !destination || !dates?.from) {
      toast({
        title: 'Missing Information',
        description: 'Please enter an origin, destination, and departure date.',
        variant: 'destructive',
      });
      return;
    }

    // Validate return date for round-trip
    if (tripType === 'round-trip' && !dates?.to) {
      toast({
        title: 'Missing Return Date',
        description: 'Please select a return date for round-trip flights.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setFlights([]);
    try {
      const results = await searchDuffelFlights({
        origin,
        destination,
        departure_date: format(dates.from, 'yyyy-MM-dd'),
        return_date: tripType === 'round-trip' && dates.to ? format(dates.to, 'yyyy-MM-dd') : undefined,
        passengers,
        cabin_class: cabinClass,
      });
      
      if (results.length > 0) {
        setFlights(results);
      } else {
        // If no results from Duffel, show featured flights as fallback
        setFlights(featuredFlights);
        toast({
          title: 'Limited Results',
          description: 'Showing sample flights. Try using valid airport codes like JFK, LHR, CDG, or SFO.',
          variant: 'default',
        });
      }
    } catch (error) {
      console.error('Flight search error:', error);
      // Show featured flights as fallback
      setFlights(featuredFlights);
      toast({
        title: 'Using Sample Data',
        description: 'Duffel API unavailable. Showing sample flights for demonstration.',
        variant: 'default',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const filteredAndSortedFlights = useMemo(() => {
    let filtered = flights.filter(flight => {
      // Price filter
      if (flight.price < filters.priceRange[0] || flight.price > filters.priceRange[1]) {
        return false;
      }
      
      // Duration filter (in hours)
      if (filters.duration && parseDuration(flight.duration) > filters.duration) {
        return false;
      }
      
      // Airlines filter
      if (filters.airlines.length > 0 && !filters.airlines.includes(flight.operator)) {
        return false;
      }
      
      return true;
    });

    // Sort flights
    filtered.sort((a, b) => {
      let comparison = 0;
      switch (sortBy) {
        case 'price':
          comparison = a.price - b.price;
          break;
        case 'duration':
          comparison = parseDuration(a.duration) - parseDuration(b.duration);
          break;
        case 'departure':
          comparison = a.origin.time.localeCompare(b.origin.time);
          break;
        case 'arrival':
          comparison = a.destination.time.localeCompare(b.destination.time);
          break;
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [flights, filters, sortBy, sortOrder]);

  const parseDuration = (duration: string): number => {
    const match = duration.match(/(\d+)h\s*(\d+)?m?/);
    if (!match) return 0;
    const hours = parseInt(match[1]);
    const minutes = parseInt(match[2] || '0');
    return hours + minutes / 60;
  };

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleQuickSearch = (destCode: string) => {
    setDestination(destCode);
  };

  const handleRouteSelect = (fromCode: string, toCode: string) => {
    setOrigin(fromCode);
    setDestination(toCode);
    // Auto-focus on the search button or trigger search
    setTimeout(() => {
      const searchButton = document.querySelector('button[type="submit"]') as HTMLButtonElement;
      if (searchButton) {
        searchButton.focus();
      }
    }, 100);
  };

  const handleSuggestionClick = (suggestion: string) => {
    // Handle different suggestion types
    switch (suggestion) {
      case 'weekend':
        // Set dates for next weekend
        const nextWeekend = new Date();
        nextWeekend.setDate(nextWeekend.getDate() + (5 - nextWeekend.getDay()) % 7);
        setDates({ from: nextWeekend, to: new Date(nextWeekend.getTime() + 2 * 24 * 60 * 60 * 1000) });
        break;
      case 'business':
        // Set business class
        setCabinClass('business');
        break;
      case 'summer':
        // Set summer dates
        const summerStart = new Date('2024-06-01');
        const summerEnd = new Date('2024-08-31');
        setDates({ from: summerStart, to: summerEnd });
        break;
      case 'budget':
        // Set economy class
        setCabinClass('economy');
        break;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Modern Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600" />
        <div className="absolute inset-0 bg-black/20" />
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-300/20 rounded-full blur-3xl animate-pulse delay-2000" />
        </div>
        
        {/* Hero Content */}
        <div className="relative z-10 pt-20 pb-16 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                <Sparkles className="h-4 w-4 text-white" />
                <span className="text-white/90 text-sm font-medium">Discover Amazing Destinations</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                Find Your Perfect
                <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                  Flight Experience
                </span>
              </h1>
              
              <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
                Compare prices, find the best deals, and book your next adventure with confidence. 
                Your journey starts here.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4 text-white/80">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  <span className="text-sm">Secure Booking</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4" />
                  <span className="text-sm">Best Prices</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4" />
                  <span className="text-sm">Instant Confirmation</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modern Search Form */}
      <div className="relative -mt-20 z-20 px-6 max-w-7xl mx-auto">
        <Card className="bg-white/95 backdrop-blur-sm shadow-2xl border-0 rounded-3xl overflow-hidden">
          <CardContent className="p-0">
            {/* Search Mode Toggle */}
            <div className="flex bg-slate-100 p-2 rounded-t-3xl">
              <Button
                variant={searchMode === 'simple' ? 'default' : 'ghost'}
                onClick={() => setSearchMode('simple')}
                className="flex-1 rounded-2xl"
              >
                <Navigation className="h-4 w-4 mr-2" />
                Quick Search
              </Button>
              <Button
                variant={searchMode === 'advanced' ? 'default' : 'ghost'}
                onClick={() => setSearchMode('advanced')}
                className="flex-1 rounded-2xl"
              >
                <Compass className="h-4 w-4 mr-2" />
                Advanced Search
              </Button>
            </div>

            <div className="p-8">
              <form onSubmit={handleSearch} className="space-y-6">
                {/* Trip Type Selector */}
                <div className="flex gap-3 mb-8">
                  <Button 
                    type="button" 
                    onClick={() => handleTripTypeChange('round-trip')}
                    variant={tripType === 'round-trip' ? 'default' : 'outline'}
                    className={`px-8 py-3 rounded-2xl transition-all duration-200 ${
                      tripType === 'round-trip' 
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg' 
                        : 'text-slate-700 border-slate-300 hover:bg-slate-50 hover:border-blue-300'
                    }`}
                  >
                    <Globe className="h-4 w-4 mr-2" />
                    Roundtrip
                  </Button>
                  <Button 
                    type="button" 
                    onClick={() => handleTripTypeChange('one-way')}
                    variant={tripType === 'one-way' ? 'default' : 'outline'}
                    className={`px-8 py-3 rounded-2xl transition-all duration-200 ${
                      tripType === 'one-way' 
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg' 
                        : 'text-slate-700 border-slate-300 hover:bg-slate-50 hover:border-blue-300'
                    }`}
                  >
                    <ArrowRight className="h-4 w-4 mr-2" />
                    One-way
                  </Button>
                  <Button 
                    type="button" 
                    onClick={() => handleTripTypeChange('multi-city')}
                    variant={tripType === 'multi-city' ? 'default' : 'outline'}
                    className={`px-8 py-3 rounded-2xl transition-all duration-200 ${
                      tripType === 'multi-city' 
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg' 
                        : 'text-slate-700 border-slate-300 hover:bg-slate-50 hover:border-blue-300'
                    }`}
                  >
                    <Navigation className="h-4 w-4 mr-2" />
                    Multi-city
                  </Button>
                </div>

                {/* Main Search Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 items-end">
                  <div className="lg:col-span-1">
                    <label className="text-sm font-semibold text-slate-800 mb-3 block flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-blue-600" />
                      From
                    </label>
                    <div className="relative group">
                      <AirportInput
                        value={origin}
                        onChange={setOrigin}
                        placeholder="City or Airport"
                        className="w-full h-14 text-lg bg-white border-2 border-slate-200 text-slate-800 placeholder:text-slate-500 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 group-hover:border-slate-300"
                      />
                      {origin && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="absolute right-3 top-1/2 -translate-y-1/2 h-8 w-8 p-0 text-slate-500 hover:bg-slate-100 rounded-full"
                          onClick={() => setOrigin('')}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      <input type="checkbox" id="nearby-from" className="rounded border-slate-300 focus:ring-blue-500" />
                      <label htmlFor="nearby-from" className="text-sm text-slate-600">Include nearby airports</label>
                    </div>
                  </div>

                  <div className="lg:col-span-1 flex justify-center">
                    <Button
                      type="button"
                      variant="outline"
                      size="lg"
                      className="w-14 h-14 rounded-full border-2 border-slate-300 text-slate-600 hover:bg-slate-50 bg-white shadow-lg hover:shadow-xl transition-all duration-200"
                      onClick={() => {
                        const temp = origin;
                        setOrigin(destination);
                        setDestination(temp);
                      }}
                      disabled={!origin && !destination}
                    >
                      <ArrowRight className="h-5 w-5 rotate-90" />
                    </Button>
                  </div>
                  
                  <div className="lg:col-span-1">
                    <label className="text-sm font-semibold text-slate-800 mb-3 block flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-green-600" />
                      To
                    </label>
                    <div className="relative group">
                      <AirportInput
                        value={destination}
                        onChange={setDestination}
                        placeholder="City or Airport"
                        className="w-full h-14 text-lg bg-white border-2 border-slate-200 text-slate-800 placeholder:text-slate-500 rounded-2xl focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all duration-200 group-hover:border-slate-300"
                      />
                      {destination && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="absolute right-3 top-1/2 -translate-y-1/2 h-8 w-8 p-0 text-slate-500 hover:bg-slate-100 rounded-full"
                          onClick={() => setDestination('')}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      <input type="checkbox" id="nearby-to" className="rounded border-slate-300 focus:ring-green-500" />
                      <label htmlFor="nearby-to" className="text-sm text-slate-600">Include nearby airports</label>
                    </div>
                  </div>
                
                  <div className="lg:col-span-1">
                    <label className="text-sm font-semibold text-slate-800 mb-3 block flex items-center gap-2">
                      <CalendarIcon className="h-4 w-4 text-purple-600" />
                      Departure
                    </label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full h-14 justify-start text-left font-normal text-lg bg-white border-2 border-slate-200 text-slate-800 hover:bg-slate-50 rounded-2xl focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all duration-200"
                        >
                          <CalendarIcon className="mr-3 h-5 w-5 text-purple-600" />
                          <span className="font-medium">
                            {dates?.from
                              ? format(dates.from, 'MMM dd, yyyy')
                              : 'Select date'}
                          </span>
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0 rounded-2xl shadow-2xl" align="start">
                        <Calendar
                          mode="range"
                          selected={dates}
                          onSelect={setDates}
                          numberOfMonths={2}
                          initialFocus
                          className="rounded-2xl"
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  {/* Return Date - Only show for round-trip */}
                  {tripType === 'round-trip' && (
                    <div className="lg:col-span-1">
                      <label className="text-sm font-semibold text-slate-800 mb-3 block flex items-center gap-2">
                        <CalendarIcon className="h-4 w-4 text-orange-600" />
                        Return
                      </label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className="w-full h-14 justify-start text-left font-normal text-lg bg-white border-2 border-slate-200 text-slate-800 hover:bg-slate-50 rounded-2xl focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition-all duration-200"
                          >
                            <CalendarIcon className="mr-3 h-5 w-5 text-orange-600" />
                            <span className="font-medium">
                              {dates?.to
                                ? format(dates.to, 'MMM dd, yyyy')
                                : 'Select date'}
                            </span>
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0 rounded-2xl shadow-2xl" align="start">
                          <Calendar
                            mode="range"
                            selected={dates}
                            onSelect={setDates}
                            numberOfMonths={2}
                            initialFocus
                            className="rounded-2xl"
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                  )}

                  <div className="lg:col-span-1">
                    <label className="text-sm font-semibold text-slate-800 mb-3 block flex items-center gap-2">
                      <Users className="h-4 w-4 text-indigo-600" />
                      Travelers & Class
                    </label>
                    <div className="flex gap-3">
                      <Select
                        value={passengers.toString()}
                        onValueChange={(value) => setPassengers(parseInt(value))}
                      >
                        <SelectTrigger className="w-24 h-14 bg-white border-2 border-slate-200 text-slate-800 rounded-2xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="rounded-2xl">
                          {[1,2,3,4,5,6,7,8,9].map(num => (
                            <SelectItem key={num} value={num.toString()} className="rounded-xl">
                              {num} Adult{num > 1 ? 's' : ''}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      
                      <Select
                        value={cabinClass}
                        onValueChange={(value) => setCabinClass(value as CabinClass)}
                      >
                        <SelectTrigger className="flex-1 h-14 bg-white border-2 border-slate-200 text-slate-800 rounded-2xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="rounded-2xl">
                          <SelectItem value="economy" className="rounded-xl">Economy</SelectItem>
                          <SelectItem value="premium_economy" className="rounded-xl">Premium Economy</SelectItem>
                          <SelectItem value="business" className="rounded-xl">Business</SelectItem>
                          <SelectItem value="first" className="rounded-xl">First</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
              </div>

                {/* Additional Options */}
                <div className="flex items-center gap-6 pt-4 border-t border-slate-200">
                  <div className="flex items-center gap-3">
                    <input type="checkbox" id="direct-flights" className="rounded border-slate-300 focus:ring-blue-500" />
                    <label htmlFor="direct-flights" className="text-sm font-medium text-slate-700">Direct flights only</label>
                  </div>
                  <div className="flex items-center gap-3">
                    <input type="checkbox" id="flexible-dates" className="rounded border-slate-300 focus:ring-blue-500" />
                    <label htmlFor="flexible-dates" className="text-sm font-medium text-slate-700">Flexible dates</label>
                  </div>
                </div>

                {/* Search Button */}
                <div className="flex justify-center pt-8">
                  <Button
                    type="submit"
                    size="lg"
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-16 py-4 text-xl font-bold rounded-2xl shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <Loader2 className="h-6 w-6 animate-spin mr-3" />
                    ) : (
                      <Search className="h-6 w-6 mr-3" />
                    )}
                    {isLoading ? 'Searching...' : 'Find Flights'}
                  </Button>
                </div>
              </form>
            </div>
          </CardContent>
        </Card>
      </div>

        {/* Enhanced Search Experience */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-6">
          {/* Popular Routes */}
          <div className="lg:col-span-2">
            <PopularRoutes onRouteSelect={handleRouteSelect} />
          </div>
          
          {/* Search Suggestions */}
          <div>
            <SearchSuggestions onSuggestionClick={handleSuggestionClick} />
          </div>
        </div>

      {/* Modern Results Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-8">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
              {isLoading
                ? 'Searching for flights...'
                : filteredAndSortedFlights.length > 0
                ? `${filteredAndSortedFlights.length} Flights Found`
                : 'No flights found for your search.'}
            </h2>
            {!isLoading && filteredAndSortedFlights.length > 0 && (
              <div className="flex items-center gap-3">
                <p className="text-slate-600 font-medium">
                  Showing flights sorted by {sortBy} ({sortOrder === 'asc' ? 'lowest first' : 'highest first'})
                </p>
                <Badge 
                  variant="secondary" 
                  className={`text-xs px-3 py-1 rounded-full ${
                    tripType === 'one-way' 
                      ? 'bg-orange-100 text-orange-700 border-orange-200' 
                      : tripType === 'round-trip'
                      ? 'bg-blue-100 text-blue-700 border-blue-200'
                      : 'bg-purple-100 text-purple-700 border-purple-200'
                  }`}
                >
                  {tripType === 'one-way' ? 'One-way' : tripType === 'round-trip' ? 'Round-trip' : 'Multi-city'}
                </Badge>
              </div>
            )}
          </div>
          
          {!isLoading && filteredAndSortedFlights.length > 0 && (
            <div className="flex flex-wrap gap-3">
              <Button
                variant="outline"
                size="lg"
                onClick={() => setShowFilters(!showFilters)}
                className="rounded-2xl border-2 hover:bg-slate-50 transition-all duration-200"
              >
                <Filter className="h-5 w-5 mr-2" />
                Filters
                {showFilters ? <ChevronUp className="h-4 w-4 ml-2" /> : <ChevronDown className="h-4 w-4 ml-2" />}
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                onClick={() => setShowComparison(!showComparison)}
                className="rounded-2xl border-2 hover:bg-slate-50 transition-all duration-200"
              >
                <GitCompare className="h-5 w-5 mr-2" />
                Compare
              </Button>
              
              <div className="flex border-2 border-slate-200 rounded-2xl overflow-hidden">
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="lg"
                  onClick={() => setViewMode('list')}
                  className="rounded-none bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  <List className="h-5 w-5" />
                </Button>
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="lg"
                  onClick={() => setViewMode('grid')}
                  className="rounded-none"
                >
                  <Grid3X3 className="h-5 w-5" />
                </Button>
              </div>
              
              <Select value={sortBy} onValueChange={(value: SortOption) => setSortBy(value)}>
                <SelectTrigger className="w-[160px] h-12 rounded-2xl border-2 border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-2xl">
                  <SelectItem value="price" className="rounded-xl">Price</SelectItem>
                  <SelectItem value="duration" className="rounded-xl">Duration</SelectItem>
                  <SelectItem value="departure" className="rounded-xl">Departure</SelectItem>
                  <SelectItem value="arrival" className="rounded-xl">Arrival</SelectItem>
                </SelectContent>
              </Select>
              
              <Button
                variant="outline"
                size="lg"
                onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                className="rounded-2xl border-2 hover:bg-slate-50 transition-all duration-200"
              >
                {sortOrder === 'asc' ? <SortAsc className="h-5 w-5" /> : <SortDesc className="h-5 w-5" />}
              </Button>
            </div>
          )}
        </div>

        {/* Modern Filters */}
        {showFilters && (
          <Card className="mb-8 border-0 shadow-2xl rounded-3xl overflow-hidden">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="space-y-3">
                  <label className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    Price Range
                  </label>
                  <div className="flex gap-3">
                    <Input
                      type="number"
                      placeholder="Min"
                      value={filters.priceRange[0]}
                      onChange={(e) => setFilters(prev => ({
                        ...prev,
                        priceRange: [parseInt(e.target.value) || 0, prev.priceRange[1]]
                      }))}
                      className="rounded-2xl border-2 border-slate-200 focus:border-green-500 focus:ring-4 focus:ring-green-100"
                    />
                    <Input
                      type="number"
                      placeholder="Max"
                      value={filters.priceRange[1]}
                      onChange={(e) => setFilters(prev => ({
                        ...prev,
                        priceRange: [prev.priceRange[0], parseInt(e.target.value) || 2000]
                      }))}
                      className="rounded-2xl border-2 border-slate-200 focus:border-green-500 focus:ring-4 focus:ring-green-100"
                    />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <label className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                    <Clock className="h-4 w-4 text-blue-600" />
                    Max Duration
                  </label>
                  <Input
                    type="number"
                    placeholder="Any hours"
                    value={filters.duration || ''}
                    onChange={(e) => setFilters(prev => ({
                      ...prev,
                      duration: parseInt(e.target.value) || null
                    }))}
                    className="rounded-2xl border-2 border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  />
                </div>
                
                <div className="space-y-3">
                  <label className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                    <Plane className="h-4 w-4 text-purple-600" />
                    Max Stops
                  </label>
                  <Select 
                    value={filters.stops?.toString() || 'any'} 
                    onValueChange={(value) => setFilters(prev => ({
                      ...prev,
                      stops: value === 'any' ? null : parseInt(value)
                    }))}
                  >
                    <SelectTrigger className="rounded-2xl border-2 border-slate-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-100">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-2xl">
                      <SelectItem value="any" className="rounded-xl">Any</SelectItem>
                      <SelectItem value="0" className="rounded-xl">Non-stop</SelectItem>
                      <SelectItem value="1" className="rounded-xl">1 stop</SelectItem>
                      <SelectItem value="2" className="rounded-xl">2+ stops</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-3">
                  <label className="text-sm font-semibold text-slate-800">Actions</label>
                  <Button 
                    variant="outline" 
                    size="lg" 
                    onClick={() => setFilters({
                      priceRange: [0, 2000],
                      duration: null,
                      stops: null,
                      airlines: [],
                    })}
                    className="w-full rounded-2xl border-2 border-slate-200 hover:bg-slate-50 transition-all duration-200"
                  >
                    Clear All Filters
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Modern Flight Results */}
        {isLoading ? (
          <div className="flex justify-center items-center p-16">
            <div className="text-center space-y-6">
              <div className="relative">
                <Loader2 className="h-16 w-16 animate-spin text-blue-600 mx-auto" />
                <div className="absolute inset-0 h-16 w-16 border-4 border-blue-100 rounded-full animate-pulse"></div>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold text-slate-800">Searching for the best flights...</h3>
                <p className="text-slate-600">Finding the most competitive prices and routes for you</p>
              </div>
            </div>
          </div>
        ) : showComparison ? (
          <FlightComparison 
            flights={filteredAndSortedFlights}
            onClose={() => setShowComparison(false)}
            formatPrice={formatPrice}
          />
        ) : (
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-6'}>
            {filteredAndSortedFlights.map(flight => 
              isMobile ? (
                <MobileFlightCard 
                  key={flight.id} 
                  flight={flight} 
                  onSelect={setSelectedFlight}
                  formatPrice={formatPrice}
                />
              ) : (
                <EnhancedFlightCard 
                  key={flight.id} 
                  flight={flight} 
                  onSelect={setSelectedFlight}
                  formatPrice={formatPrice}
                />
              )
            )}
          </div>
        )}
      </section>

      {/* Flight Details Modal */}
      <Dialog open={!!selectedFlight} onOpenChange={() => setSelectedFlight(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedFlight && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Plane className="h-5 w-5" />
                  Flight Details
                </DialogTitle>
                <DialogDescription>
                  Complete information for {selectedFlight.flightNumber}
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-6">
                {/* Flight Overview */}
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-lg">{selectedFlight.operator}</h3>
                        <p className="text-muted-foreground">{selectedFlight.flightNumber}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-3xl font-bold">{formatPrice(selectedFlight.price)}</p>
                        <p className="text-sm text-muted-foreground">per person</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 items-center gap-4">
                      <div className="text-center">
                        <p className="text-2xl font-bold">{selectedFlight.origin.code}</p>
                        <p className="text-sm text-muted-foreground">{selectedFlight.origin.city}</p>
                        <p className="text-sm font-medium">{selectedFlight.origin.time}</p>
                      </div>
                      
                      <div className="text-center">
                        <div className="flex items-center justify-center mb-2">
                          <div className="w-2 h-2 rounded-full bg-primary"></div>
                          <div className="flex-grow border-t-2 border-dotted border-border mx-2"></div>
                          <Plane className="w-5 h-5 text-primary" />
                          <div className="flex-grow border-t-2 border-dotted border-border mx-2"></div>
                          <div className="w-2 h-2 rounded-full bg-primary"></div>
                        </div>
                        <p className="text-sm text-muted-foreground">{selectedFlight.duration}</p>
                      </div>
                      
                      <div className="text-center">
                        <p className="text-2xl font-bold">{selectedFlight.destination.code}</p>
                        <p className="text-sm text-muted-foreground">{selectedFlight.destination.city}</p>
                        <p className="text-sm font-medium">{selectedFlight.destination.time}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Aircraft Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Aircraft Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Aircraft Type</p>
                        <p className="font-medium">{selectedFlight.aircraft?.type || 'Unknown'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Manufacturer</p>
                        <p className="font-medium">{selectedFlight.aircraft?.manufacturer || 'Unknown'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Model</p>
                        <p className="font-medium">{selectedFlight.aircraft?.model || 'Unknown'}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Seat Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Seat Configuration</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Seat Pitch</p>
                        <p className="font-medium">{selectedFlight.seatInfo?.pitch || 'Standard'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Seat Width</p>
                        <p className="font-medium">{selectedFlight.seatInfo?.width || 'Standard'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Recline</p>
                        <p className="font-medium">{selectedFlight.seatInfo?.recline || 'Standard'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Legroom</p>
                        <p className="font-medium">{selectedFlight.seatInfo?.legroom || 'Standard'}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Amenities */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">In-Flight Amenities</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className={`flex items-center gap-2 ${selectedFlight.amenities.wifi ? 'text-green-600' : 'text-gray-400'}`}>
                        <Wifi className="h-4 w-4" />
                        <span className="text-sm">Wi-Fi</span>
                      </div>
                      <div className={`flex items-center gap-2 ${selectedFlight.amenities.meals ? 'text-green-600' : 'text-gray-400'}`}>
                        <Utensils className="h-4 w-4" />
                        <span className="text-sm">Meals</span>
                      </div>
                      <div className={`flex items-center gap-2 ${selectedFlight.amenities.entertainment ? 'text-green-600' : 'text-gray-400'}`}>
                        <Star className="h-4 w-4" />
                        <span className="text-sm">Entertainment</span>
                      </div>
                      <div className={`flex items-center gap-2 ${selectedFlight.amenities.powerOutlets ? 'text-green-600' : 'text-gray-400'}`}>
                        <span className="text-sm">Power Outlets</span>
                      </div>
                      <div className={`flex items-center gap-2 ${selectedFlight.amenities.usbPorts ? 'text-green-600' : 'text-gray-400'}`}>
                        <span className="text-sm">USB Ports</span>
                      </div>
                      <div className={`flex items-center gap-2 ${selectedFlight.amenities.baggage.carryOn ? 'text-green-600' : 'text-gray-400'}`}>
                        <BaggageClaim className="h-4 w-4" />
                        <span className="text-sm">Carry-on</span>
                      </div>
                      <div className={`flex items-center gap-2 ${selectedFlight.amenities.baggage.checked ? 'text-green-600' : 'text-gray-400'}`}>
                        <BaggageClaim className="h-4 w-4" />
                        <span className="text-sm">Checked Bag</span>
                      </div>
                      <div className="flex items-center gap-2 text-green-600">
                        <span className="text-sm">Weight Limit: {selectedFlight.amenities.baggage.weightLimit}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Flight Details */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Flight Details</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Stops</p>
                        <p className="font-medium">{selectedFlight.stops === 0 ? 'Non-stop' : `${selectedFlight.stops} stop${selectedFlight.stops > 1 ? 's' : ''}`}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Cabin Class</p>
                        <p className="font-medium capitalize">{selectedFlight.cabinClass.replace('_', ' ')}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Fare Type</p>
                        <p className="font-medium">{selectedFlight.fareType}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Booking Class</p>
                        <p className="font-medium">{selectedFlight.bookingClass || 'Standard'}</p>
                      </div>
                      {selectedFlight.layoverTime && (
                        <div>
                          <p className="text-sm text-muted-foreground">Layover Time</p>
                          <p className="font-medium">{selectedFlight.layoverTime}</p>
                        </div>
                      )}
                    </div>
                    
                    {/* Stop Details */}
                    {selectedFlight.stops > 0 && selectedFlight.stopDetails && selectedFlight.stopDetails.length > 0 && (
                      <div className="mt-6">
                        <h4 className="text-sm font-medium text-muted-foreground mb-3">Stop Details</h4>
                        <div className="space-y-3">
                          {selectedFlight.stopDetails.map((stop, index) => (
                            <div key={index} className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg">
                              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                <span className="text-sm font-bold text-blue-600">{index + 1}</span>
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
                  </CardContent>
                </Card>

                {/* Fare Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Fare Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Refundable</p>
                        <p className={`font-medium ${selectedFlight.refundable ? 'text-green-600' : 'text-red-600'}`}>
                          {selectedFlight.refundable ? 'Yes' : 'No'}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Changeable</p>
                        <p className={`font-medium ${selectedFlight.changeable ? 'text-green-600' : 'text-red-600'}`}>
                          {selectedFlight.changeable ? 'Yes' : 'No'}
                        </p>
                      </div>
                      <div className="md:col-span-2">
                        <p className="text-sm text-muted-foreground">Cancellation Policy</p>
                        <p className="font-medium">{selectedFlight.cancellationPolicy}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button className="flex-1">
                    <Plane className="h-4 w-4 mr-2" />
                    Book This Flight
                  </Button>
                  <Button variant="outline">
                    <Heart className="h-4 w-4" />
                  </Button>
                  <Button variant="outline">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </>
          )}

          {/* Round Trip Details */}
          {selectedFlight && selectedFlight.isRoundTrip && selectedFlight.returnFlight && (
            <div className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold text-blue-600">↔</span>
                    </div>
                    Return Flight Details
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* Return Flight Route */}
                    <div className="grid grid-cols-3 items-center gap-6">
                      <div className="text-center">
                        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-4">
                          <p className="text-2xl font-bold text-blue-800">{selectedFlight.returnFlight.origin.code}</p>
                          <p className="text-sm text-blue-600 font-medium">{selectedFlight.returnFlight.origin.city}</p>
                          <p className="text-lg font-bold text-blue-800">{selectedFlight.returnFlight.origin.time}</p>
                          <p className="text-xs text-blue-500 font-medium">{selectedFlight.returnFlight.origin.date}</p>
                        </div>
                      </div>
                      
                      <div className="text-center space-y-3">
                        <div className="flex items-center justify-center">
                          <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg"></div>
                          <div className="flex-grow border-t-4 border-dotted border-gradient-to-r from-blue-300 to-purple-300 mx-3"></div>
                          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
                            <Plane className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-grow border-t-4 border-dotted border-gradient-to-r from-blue-300 to-purple-300 mx-3"></div>
                          <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg"></div>
                        </div>
                        <div className="flex items-center justify-center gap-2 text-sm text-slate-600 font-medium">
                          <Clock className="w-4 h-4" />
                          {selectedFlight.returnFlight.duration}
                        </div>
                        {selectedFlight.returnFlight.stops > 0 && (
                          <Badge variant="outline" className="text-xs bg-orange-100 text-orange-700 border-orange-200">
                            {selectedFlight.returnFlight.stops} stop{selectedFlight.returnFlight.stops > 1 ? 's' : ''}
                          </Badge>
                        )}
                      </div>
                      
                      <div className="text-center">
                        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-4">
                          <p className="text-2xl font-bold text-green-800">{selectedFlight.returnFlight.destination.code}</p>
                          <p className="text-sm text-green-600 font-medium">{selectedFlight.returnFlight.destination.city}</p>
                          <p className="text-lg font-bold text-green-800">{selectedFlight.returnFlight.destination.time}</p>
                          <p className="text-xs text-green-500 font-medium">{selectedFlight.returnFlight.destination.date}</p>
                        </div>
                      </div>
                    </div>

                    {/* Return Flight Details */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Flight Number</p>
                        <p className="font-medium">{selectedFlight.returnFlight.flightNumber}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Operator</p>
                        <p className="font-medium">{selectedFlight.returnFlight.operator}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Stops</p>
                        <p className="font-medium">{selectedFlight.returnFlight.stops === 0 ? 'Non-stop' : `${selectedFlight.returnFlight.stops} stop${selectedFlight.returnFlight.stops > 1 ? 's' : ''}`}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Duration</p>
                        <p className="font-medium">{selectedFlight.returnFlight.duration}</p>
                      </div>
                    </div>

                    {/* Return Flight Stop Details */}
                    {selectedFlight.returnFlight.stops > 0 && selectedFlight.returnFlight.stopDetails && selectedFlight.returnFlight.stopDetails.length > 0 && (
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-3">Return Flight Stops</h4>
                        <div className="space-y-3">
                          {selectedFlight.returnFlight.stopDetails.map((stop, index) => (
                            <div key={index} className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg">
                              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                <span className="text-sm font-bold text-blue-600">{index + 1}</span>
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
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function EnhancedFlightCard({ 
  flight, 
  onSelect, 
  formatPrice 
}: { 
  flight: Flight; 
  onSelect: (flight: Flight) => void;
  formatPrice: (price: number) => string;
}) {
  const [isFavorite, setIsFavorite] = useState(false);

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  return (
    <Card className="hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-sm cursor-pointer group border-0 rounded-3xl overflow-hidden transform hover:scale-[1.02] hover:-translate-y-2">
      <CardContent className="p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Airline Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Plane className="h-7 w-7 text-white" />
              </div>
              <div>
                <p className="font-bold text-lg text-slate-800">{flight.operator}</p>
                <p className="text-sm text-slate-600 font-medium">{flight.flightNumber}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Star className="h-3 w-3 text-yellow-500 fill-current" />
                  <Star className="h-3 w-3 text-yellow-500 fill-current" />
                  <Star className="h-3 w-3 text-yellow-500 fill-current" />
                  <Star className="h-3 w-3 text-yellow-500 fill-current" />
                  <Star className="h-3 w-3 text-yellow-500 fill-current" />
                </div>
              </div>
            </div>
          </div>

          {/* Flight Route */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-3 items-center gap-6">
              <div className="text-center space-y-2">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-4">
                  <p className="text-3xl font-bold text-blue-800">{flight.origin.code}</p>
                  <p className="text-sm text-blue-600 font-medium">{flight.origin.city}</p>
                  <p className="text-lg font-bold text-blue-800">{flight.origin.time}</p>
                  <p className="text-xs text-blue-500 font-medium">{flight.origin.date}</p>
                </div>
              </div>
              
              <div className="text-center space-y-3">
                <div className="flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg"></div>
                  
                  {/* Multi-stop visualization */}
                  {flight.stops > 0 && flight.stopDetails && flight.stopDetails.length > 0 ? (
                    <>
                      <div className="flex-grow border-t-4 border-dotted border-gradient-to-r from-blue-300 to-purple-300 mx-2"></div>
                      {flight.stopDetails.map((stop, index) => (
                        <div key={index} className="flex items-center">
                          <div className="w-3 h-3 rounded-full bg-gradient-to-r from-orange-500 to-red-500 shadow-lg"></div>
                          <div className="flex-grow border-t-4 border-dotted border-gradient-to-r from-orange-300 to-red-300 mx-2"></div>
                        </div>
                      ))}
                    </>
                  ) : (
                    <div className="flex-grow border-t-4 border-dotted border-gradient-to-r from-blue-300 to-purple-300 mx-3"></div>
                  )}
                  
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
                    <Plane className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-grow border-t-4 border-dotted border-gradient-to-r from-blue-300 to-purple-300 mx-3"></div>
                  <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg"></div>
                </div>
                <div className="flex items-center justify-center gap-2 text-sm text-slate-600 font-medium">
                  <Clock className="w-4 h-4" />
                  {flight.duration}
                  {flight.stops > 0 && (
                    <span className="ml-2 text-orange-600 font-semibold">
                      {flight.stops} stop{flight.stops > 1 ? 's' : ''}
                    </span>
                  )}
                </div>
                {flight.stops > 0 && (
                  <Badge variant="outline" className="text-xs bg-orange-100 text-orange-700 border-orange-200">
                    {flight.stops} stop{flight.stops > 1 ? 's' : ''}
                  </Badge>
                )}
              </div>
              
              <div className="text-center space-y-2">
                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-4">
                  <p className="text-3xl font-bold text-green-800">{flight.destination.code}</p>
                  <p className="text-sm text-green-600 font-medium">{flight.destination.city}</p>
                  <p className="text-lg font-bold text-green-800">{flight.destination.time}</p>
                  <p className="text-xs text-green-500 font-medium">{flight.destination.date}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Amenities */}
          <div className="lg:col-span-2">
            <div className="flex flex-wrap gap-2 justify-center">
              {flight.amenities.wifi && (
                <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-800 border-blue-200 rounded-xl px-3 py-1">
                  <Wifi className="h-3 w-3 mr-1" />
                  Wi-Fi
                </Badge>
              )}
              {flight.amenities.meals && (
                <Badge variant="secondary" className="text-xs bg-green-100 text-green-800 border-green-200 rounded-xl px-3 py-1">
                  <Utensils className="h-3 w-3 mr-1" />
                  Meals
                </Badge>
              )}
              {flight.amenities.entertainment && (
                <Badge variant="secondary" className="text-xs bg-purple-100 text-purple-800 border-purple-200 rounded-xl px-3 py-1">
                  <Star className="h-3 w-3 mr-1" />
                  Entertainment
                </Badge>
              )}
              {flight.amenities.powerOutlets && (
                <Badge variant="secondary" className="text-xs bg-orange-100 text-orange-800 border-orange-200 rounded-xl px-3 py-1">
                  Power
                </Badge>
              )}
            </div>
          </div>

          {/* Price and Actions */}
          <div className="lg:col-span-2">
            <div className="text-center lg:text-right space-y-4">
              {/* Round Trip Indicator */}
              {flight.isRoundTrip && (
                <div className="mb-4 p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200">
                  <div className="flex items-center justify-center gap-2 mb-2">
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
              
              <div className="space-y-1">
                <p className="text-4xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                  {formatPrice(flight.price)}
                </p>
                <p className="text-sm text-slate-600 font-medium">per person</p>
                {flight.refundable && (
                  <Badge variant="outline" className="text-xs text-green-600 border-green-200 bg-green-50">
                    Refundable
                  </Badge>
                )}
              </div>
              
              <div className="flex gap-3 justify-center lg:justify-end">
                <Button
                  variant="ghost"
                  size="lg"
                  onClick={handleFavorite}
                  className={`p-3 rounded-2xl transition-all duration-200 ${isFavorite ? 'text-red-500 bg-red-50' : 'text-slate-500 hover:bg-slate-50'}`}
                >
                  <Heart className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} />
                </Button>
                <Button
                  size="lg"
                  onClick={() => onSelect(flight)}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                >
                  View Details
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
