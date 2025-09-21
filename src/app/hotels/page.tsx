
'use client';
import {
  Card,
  CardContent,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { hotels } from '@/lib/data';
import type { Hotel } from '@/lib/types';
import { StarRating } from '@/components/star-rating';
import { searchHotelbedsHotels } from '@/lib/hotelbeds-actions';
import Image from 'next/image';
import { CalendarIcon, MapPin, Users, Search, Loader2 } from 'lucide-react';
import { format } from 'date-fns';
import { useState, useEffect } from 'react';
import type { DateRange } from 'react-day-picker';
import { useToast } from '@/hooks/use-toast';

export default function HotelSearchPage() {
  const { toast } = useToast();
  const [dates, setDates] = useState<DateRange | undefined>();
  const [location, setLocation] = useState('');
  const [adults, setAdults] = useState(2);
  const [rooms, setRooms] = useState(1);
  const [children, setChildren] = useState(0);
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    const today = new Date();
    const futureDate = new Date();
    futureDate.setDate(today.getDate() + 5);
    setDates({ from: today, to: futureDate });
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!location || !dates?.from || !dates?.to) {
      toast({
        title: 'Missing Information',
        description: 'Please enter a location and select dates.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setHasSearched(true);
    
    try {
      const results = await searchHotelbedsHotels({
        destination: location,
        checkIn: format(dates.from, 'yyyy-MM-dd'),
        checkOut: format(dates.to, 'yyyy-MM-dd'),
        adults,
        rooms,
        children
      });
      
      if (results.length > 0) {
        setHotels(results);
        toast({
          title: 'Hotels Found',
          description: `Found ${results.length} hotels in ${location}`,
        });
      } else {
        // Fallback to sample data
        setHotels(hotels);
        toast({
          title: 'Using Sample Data',
          description: 'Hotelbeds API unavailable. Showing sample hotels for demonstration.',
          variant: 'default',
        });
      }
    } catch (error) {
      console.error('Hotel search error:', error);
      setHotels(hotels);
      toast({
        title: 'Using Sample Data',
        description: 'Hotelbeds API unavailable. Showing sample hotels for demonstration.',
        variant: 'default',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <header className="text-center">
        <h1 className="font-headline text-4xl font-bold">Find the Perfect Hotel</h1>
        <p className="text-muted-foreground mt-2">
          Discover and book hotels that match your style and budget.
        </p>
      </header>

      <Card className="backdrop-blur-sm bg-card/80">
        <CardContent className="p-4 sm:p-6">
          <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
            <div className="space-y-2">
              <label htmlFor="location" className="text-sm font-medium">
                Location
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  id="location" 
                  placeholder="e.g. Paris, London, New York" 
                  className="pl-10"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="dates" className="text-sm font-medium">
                Check-in / Check-out
              </label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={'outline'}
                    className="w-full justify-start text-left font-normal"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    <span>
                      {dates?.from && dates.to
                        ? `${format(dates.from, 'LLL dd')} - ${format(
                            dates.to,
                            'LLL dd, y'
                          )}`
                        : 'Select dates'}
                    </span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="range"
                    selected={dates}
                    onSelect={setDates}
                    numberOfMonths={2}
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div className="space-y-2">
              <label htmlFor="adults" className="text-sm font-medium">
                Adults
              </label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  id="adults" 
                  type="number"
                  min="1"
                  max="10"
                  placeholder="2" 
                  className="pl-10"
                  value={adults}
                  onChange={(e) => setAdults(parseInt(e.target.value) || 1)}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="rooms" className="text-sm font-medium">
                Rooms
              </label>
              <Input 
                id="rooms" 
                type="number"
                min="1"
                max="5"
                placeholder="1" 
                value={rooms}
                onChange={(e) => setRooms(parseInt(e.target.value) || 1)}
              />
            </div>
            <Button 
              type="submit" 
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <Search className="h-4 w-4 mr-2" />
              )}
              Search Hotels
            </Button>
          </form>
        </CardContent>
      </Card>

      <section>
        {isLoading ? (
          <div className="flex justify-center items-center p-12">
            <div className="text-center">
              <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
              <p className="text-muted-foreground">Searching for the best hotels...</p>
            </div>
          </div>
        ) : (
          <>
            <h2 className="font-headline text-2xl font-semibold mb-4 text-center">
              {hasSearched ? `Hotels in ${location}` : 'Top Destinations'}
            </h2>
            {hasSearched && hotels.length === 0 && (
              <div className="text-center py-8">
                <p className="text-muted-foreground mb-4">No hotels found for your search criteria.</p>
                <Button onClick={() => setHasSearched(false)} variant="outline">
                  Show All Hotels
                </Button>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {(hasSearched ? hotels : hotels).map(hotel => (
                <HotelCard key={hotel.id} hotel={hotel} />
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}

function HotelCard({ hotel }: { hotel: Hotel }) {
  return (
    <Card className="overflow-hidden flex flex-col hover:shadow-lg transition-shadow duration-300 bg-card/50">
      <div className="relative h-48 w-full">
        <Image
          src={hotel.imageUrl}
          alt={`Image of ${hotel.name}`}
          fill
          className="object-cover"
          data-ai-hint={hotel.imageHint}
        />
      </div>
      <CardContent className="p-4 flex-grow">
        <h3 className="font-headline text-lg font-semibold">{hotel.name}</h3>
        <p className="text-sm text-muted-foreground">{hotel.location}</p>
        <div className="flex items-center mt-2">
          <StarRating rating={hotel.rating} />
          <span className="ml-2 text-xs text-muted-foreground">
            ({hotel.rating.toFixed(1)})
          </span>
        </div>
      </CardContent>
      <CardFooter className="p-4 flex items-center justify-between">
        <div>
          <span className="font-bold text-xl">${hotel.pricePerNight}</span>
          <span className="text-xs text-muted-foreground">/night</span>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Book Now</Button>
      </CardFooter>
    </Card>
  );
}
