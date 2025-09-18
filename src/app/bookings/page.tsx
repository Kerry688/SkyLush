import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { trips } from '@/lib/data';
import { Hotel, Plane, Calendar, Hash } from 'lucide-react';
import { format } from 'date-fns';
import { ItineraryGenerator } from '@/components/itinerary-generator';

export default function BookingsPage() {
  return (
    <div className="space-y-8">
      <header className="text-center">
        <h1 className="font-headline text-4xl font-bold">My Bookings</h1>
        <p className="text-muted-foreground mt-2">
          View and manage your upcoming trips.
        </p>
      </header>

      <section className="space-y-6">
        {trips.map(trip => (
          <Card key={trip.id} className="overflow-hidden bg-card/50">
            <CardHeader>
              <CardTitle className="font-headline text-2xl flex justify-between items-start">
                {trip.name}
                <ItineraryGenerator trip={trip} />
              </CardTitle>
              <CardDescription>
                Booked on{' '}
                {format(new Date(trip.flightBooking.bookingDate), 'MMMM d, yyyy')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                {/* Flight Details */}
                <div className="space-y-4">
                  <h3 className="font-semibold flex items-center gap-2 text-lg">
                    <Plane className="w-5 h-5 text-primary" /> Flight
                  </h3>
                  <div className="text-sm space-y-2 text-muted-foreground">
                    {'details' in trip.flightBooking && 'flightNumber' in trip.flightBooking.details && (
                       <p>
                        <strong>{trip.flightBooking.details.origin.code} &rarr; {trip.flightBooking.details.destination.code}</strong> on {trip.flightBooking.details.operator} ({trip.flightBooking.details.flightNumber})
                      </p>
                    )}
                    <p className="flex items-center gap-2">
                        <Hash className="w-4 h-4"/>
                        Confirmation: {trip.flightBooking.confirmationNumber}
                    </p>
                  </div>
                </div>

                {/* Hotel Details */}
                <div className="space-y-4">
                  <h3 className="font-semibold flex items-center gap-2 text-lg">
                    <Hotel className="w-5 h-5 text-primary" /> Hotel
                  </h3>
                   <div className="text-sm space-y-2 text-muted-foreground">
                    <p>
                      <strong>{trip.hotelBooking.details.name}</strong>, {trip.hotelBooking.details.location}
                    </p>
                     <p className="flex items-center gap-2">
                        <Hash className="w-4 h-4"/>
                        Confirmation: {trip.hotelBooking.confirmationNumber}
                    </p>
                   </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
