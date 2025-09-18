'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import type { Trip } from '@/lib/types';
import { generateCompleteTripItinerary } from '@/lib/actions';
import { Loader2 } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';

export function ItineraryGenerator({ trip }: { trip: Trip }) {
  const [preferences, setPreferences] = useState('');
  const [itinerary, setItinerary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    setItinerary('');
    const flightDetails = `Flight ${
      'flightNumber' in trip.flightBooking.details
        ? trip.flightBooking.details.flightNumber
        : 'N/A'
    } from ${
      'origin' in trip.flightBooking.details
        ? trip.flightBooking.details.origin.city
        : 'N/A'
    } to ${
      'destination' in trip.flightBooking.details
        ? trip.flightBooking.details.destination.city
        : 'N/A'
    }.`;
    const hotelDetails = `Staying at ${trip.hotelBooking.details.name} in ${trip.hotelBooking.details.location}.`;

    try {
      const result = await generateCompleteTripItinerary({
        flightDetails,
        hotelDetails,
        preferences,
      });
      setItinerary(result.itinerary);
    } catch (error) {
      setItinerary('Failed to generate itinerary. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">Create AI Itinerary</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="font-headline">
            Generate Itinerary for {trip.name}
          </DialogTitle>
          <DialogDescription>
            Add your preferences and let our AI craft the perfect trip plan for
            you.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <Textarea
            placeholder="Tell us your interests, e.g., 'love historical sites and italian food, on a moderate budget'"
            value={preferences}
            onChange={e => setPreferences(e.target.value)}
            rows={3}
          />
          <Button onClick={handleGenerate} disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Generate
          </Button>
          {isLoading && (
             <div className="mt-4 p-4 text-center">
              <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
              <p className="mt-2 text-sm text-muted-foreground">Generating your adventure...</p>
             </div>
          )}
          {itinerary && !isLoading && (
            <ScrollArea className="mt-4 p-4 border rounded-md bg-muted/50 h-64">
              <h3 className="font-headline text-lg mb-2">
                Your Personalized Itinerary
              </h3>
              <p className="text-sm whitespace-pre-wrap">{itinerary}</p>
            </ScrollArea>
          )}
        </div>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setIsOpen(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
