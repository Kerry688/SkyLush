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
import { flights } from '@/lib/data';
import type { Flight } from '@/lib/types';
import {
  ArrowRight,
  CalendarIcon,
  MapPin,
  Plane,
  Clock,
} from 'lucide-react';
import { format } from 'date-fns';

export default function FlightSearchPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-headline text-4xl font-bold">Find Your Next Flight</h1>
        <p className="text-muted-foreground mt-2">
          Search for the best flights and start your adventure.
        </p>
      </header>

      <Card>
        <CardContent className="p-4 sm:p-6">
          <form className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            <div className="space-y-2">
              <label htmlFor="origin" className="text-sm font-medium">
                From
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="origin" placeholder="e.g. New York" className="pl-10" />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="destination" className="text-sm font-medium">
                To
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="destination" placeholder="e.g. London" className="pl-10" />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="date" className="text-sm font-medium">
                Date
              </label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={'outline'}
                    className="w-full justify-start text-left font-normal"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    <span>{format(new Date(), 'PPP')}</span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar mode="single" initialFocus />
                </PopoverContent>
              </Popover>
            </div>
            <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground lg:col-span-1">
              Search Flights
            </Button>
          </form>
        </CardContent>
      </Card>

      <section>
        <h2 className="font-headline text-2xl font-semibold mb-4">
          Featured Flights
        </h2>
        <div className="grid gap-6">
          {flights.map(flight => (
            <FlightCard key={flight.id} flight={flight} />
          ))}
        </div>
      </section>
    </div>
  );
}

function FlightCard({ flight }: { flight: Flight }) {
  return (
    <Card className="hover:shadow-lg transition-shadow duration-300">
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
              <div className="flex-grow border-t-2 border-dotted mx-2"></div>
              <Plane className="w-4 h-4 text-primary" />
              <div className="flex-grow border-t-2 border-dotted mx-2"></div>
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
        <div className="md:col-span-1 flex flex-col items-center md:items-end justify-center md:border-l md:pl-4">
          <p className="text-2xl font-bold">${flight.price}</p>
          <p className="text-xs text-muted-foreground">{flight.operator}</p>
          <Button size="sm" className="mt-2 w-full md:w-auto">
            Book Now <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
