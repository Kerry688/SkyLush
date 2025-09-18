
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
import Image from 'next/image';
import { CalendarIcon, MapPin, Users } from 'lucide-react';
import { format } from 'date-fns';
import { useState, useEffect } from 'react';
import type { DateRange } from 'react-day-picker';

export default function HotelSearchPage() {
  const [dates, setDates] = useState<DateRange | undefined>();

  useEffect(() => {
    const today = new Date();
    const futureDate = new Date();
    futureDate.setDate(today.getDate() + 5);
    setDates({ from: today, to: futureDate });
  }, []);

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
          <form className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            <div className="space-y-2">
              <label htmlFor="location" className="text-sm font-medium">
                Location
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="location" placeholder="e.g. Paris" className="pl-10" />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="dates" className="text-sm font-medium">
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
              <label htmlFor="guests" className="text-sm font-medium">
                Guests
              </label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="guests" placeholder="2 guests" className="pl-10" />
              </div>
            </div>
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground lg:col-span-1">
              Search Hotels
            </Button>
          </form>
        </CardContent>
      </Card>

      <section>
        <h2 className="font-headline text-2xl font-semibold mb-4 text-center">
          Top Destinations
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {hotels.map(hotel => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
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
