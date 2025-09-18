
'use client';
import {
  Card,
  CardContent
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
import { flights as featuredFlights } from '@/lib/data';
import type { Flight, CabinClass } from '@/lib/types';
import {
  ArrowRight,
  CalendarIcon,
  MapPin,
  Plane,
  Clock,
  Loader2,
  Users,
  Armchair,
} from 'lucide-react';
import { format } from 'date-fns';
import { useState, useEffect } from 'react';
import { searchDuffelFlights } from '@/lib/actions';
import type { DateRange } from 'react-day-picker';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';

export default function FlightSearchPage() {
  const { toast } = useToast();
  const [flights, setFlights] = useState<Flight[]>(featuredFlights);
  const [isLoading, setIsLoading] = useState(false);
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [dates, setDates] = useState<DateRange | undefined>(undefined);
  const [passengers, setPassengers] = useState(1);
  const [cabinClass, setCabinClass] = useState<CabinClass>('economy');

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
    setIsLoading(true);
    setFlights([]);
    try {
      const results = await searchDuffelFlights({
        origin,
        destination,
        departure_date: format(dates.from, 'yyyy-MM-dd'),
        return_date: dates.to ? format(dates.to, 'yyyy-MM-dd') : undefined,
        passengers,
        cabin_class: cabinClass,
      });
      setFlights(results);
    } catch (error) {
      console.error('Flight search error:', error);
      toast({
        title: 'Search Failed',
        description:
          'Could not retrieve flights. Please check your connection or try again later.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="relative h-[400px] w-full -mt-8 -mx-8">
        <Image 
          src="https://picsum.photos/seed/hero/1200/400" 
          alt="Planes on a runway"
          fill
          className="object-cover"
          data-ai-hint="planes runway"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <header className="text-center">
            <h1 className="font-headline text-5xl font-bold text-white">Find Your Next Flight</h1>
            <p className="text-white/80 mt-2 text-lg">
              Search for the best flights and start your adventure.
            </p>
          </header>
        </div>
      </div>


      <Card className="-mt-32 backdrop-blur-sm bg-card/80">
        <CardContent className="p-4 sm:p-6">
          <form
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 items-end"
            onSubmit={handleSearch}
          >
            <div className="space-y-2">
              <label htmlFor="origin" className="text-sm font-medium">
                From
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="origin"
                  placeholder="e.g. NYC"
                  className="pl-10"
                  value={origin}
                  onChange={e => setOrigin(e.target.value.toUpperCase())}
                  maxLength={3}
                  pattern="[A-Za-z]{3}"
                  title="Please enter a 3-letter airport code."
                />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="destination" className="text-sm font-medium">
                To
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="destination"
                  placeholder="e.g. LHR"
                  className="pl-10"
                  value={destination}
                  onChange={e => setDestination(e.target.value.toUpperCase())}
                  maxLength={3}
                  pattern="[A-Za-z]{3}"
                  title="Please enter a 3-letter airport code."
                />
              </div>
            </div>
            <div className="space-y-2 xl:col-span-1">
              <label htmlFor="date" className="text-sm font-medium">
                Dates
              </label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={'outline'}
                    className="w-full justify-start text-left font-normal"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    <span>
                      {dates?.from
                        ? dates.to
                          ? `${format(dates.from, 'LLL dd')} - ${format(
                              dates.to,
                              'LLL dd, y'
                            )}`
                          : format(dates.from, 'PPP')
                        : 'Select dates'}
                    </span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="range"
                    selected={dates}
                    onSelect={setDates}
                    numberOfMonths={2}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:col-span-2 lg:col-span-3 xl:col-span-2">
              <div className="space-y-2">
                <label htmlFor="passengers" className="text-sm font-medium">
                  Passengers
                </label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="passengers"
                    type="number"
                    min={1}
                    max={9}
                    placeholder="1"
                    className="pl-10"
                    value={passengers}
                    onChange={e => setPassengers(parseInt(e.target.value, 10))}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="cabinClass" className="text-sm font-medium">
                  Class
                </label>
                <Select
                  value={cabinClass}
                  onValueChange={value => setCabinClass(value as CabinClass)}
                >
                  <SelectTrigger className="w-full">
                    <Armchair className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <div className="pl-5">
                      <SelectValue placeholder="Economy" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="economy">Economy</SelectItem>
                    <SelectItem value="premium_economy">
                      Premium Economy
                    </SelectItem>
                    <SelectItem value="business">Business</SelectItem>
                    <SelectItem value="first">First</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground xl:col-span-1"
              disabled={isLoading}
            >
              {isLoading && <Loader2 className="animate-spin" />}
              Search Flights
            </Button>
          </form>
        </CardContent>
      </Card>

      <section>
        <h2 className="font-headline text-2xl font-semibold mb-4">
          {isLoading
            ? 'Searching for flights...'
            : flights.length > 0
            ? 'Search Results'
            : 'No flights found for your search.'}
        </h2>
        {isLoading ? (
          <div className="flex justify-center items-center p-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid gap-6">
            {flights.map(flight => (
              <FlightCard key={flight.id} flight={flight} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function FlightCard({ flight }: { flight: Flight }) {
  return (
    <Card className="hover:shadow-lg transition-shadow duration-300 bg-card/50">
      <CardContent className="p-4 grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
        <div className="md:col-span-4 grid grid-cols-3 items-center gap-4">
          {/* Origin */}
          <div className="flex flex-col items-start text-left">
            <span className="font-bold text-2xl">{flight.origin.code}</span>
            <span className="text-sm text-muted-foreground">
              {flight.origin.city}
            </span>
            <span className="text-sm">{flight.origin.time}</span>
          </div>

          {/* Path */}
          <div className="flex flex-col items-center text-center">
            <div className="w-full flex items-center">
              <div className="w-2 h-2 rounded-full border border-primary"></div>
              <div className="flex-grow border-t-2 border-dotted border-border mx-2"></div>
              <Plane className="w-4 h-4 text-primary" />
              <div className="flex-grow border-t-2 border-dotted border-border mx-2"></div>
              <div className="w-2 h-2 rounded-full border border-primary"></div>
            </div>
            <div className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {flight.duration}
            </div>
          </div>

          {/* Destination */}
          <div className="flex flex-col items-end text-right">
            <span className="font-bold text-2xl">{flight.destination.code}</span>
            <span className="text-sm text-muted-foreground">
              {flight.destination.city}
            </span>
            <span className="text-sm">{flight.destination.time}</span>
          </div>
        </div>

        {/* Price and CTA */}
        <div className="md:col-span-1 flex flex-col items-center md:items-end justify-center md:border-l md:pl-4 border-border">
          <p className="text-2xl font-bold">${flight.price}</p>
          <p className="text-xs text-muted-foreground">{flight.operator}</p>
          <Button size="sm" className="mt-2 w-full md:w-auto bg-primary text-primary-foreground hover:bg-primary/90">
            Book Now <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
