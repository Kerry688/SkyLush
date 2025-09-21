'use server';
import { generateCompleteTripItinerary as genItinerary } from '@/ai/flows/generate-complete-trip-itinerary';
import type {
  GenerateCompleteTripItineraryInput,
  GenerateCompleteTripItineraryOutput,
} from '@/ai/flows/generate-complete-trip-itinerary';
import { personalizedTravelRecommendations as genRecs } from '@/ai/flows/personalized-travel-recommendations';
import type {
  PersonalizedTravelRecommendationsInput,
  PersonalizedTravelRecommendationsOutput,
} from '@/ai/flows/personalized-travel-recommendations';
import { searchFlights } from './duffel-custom';
import type { CabinClass } from './types';

export async function generateCompleteTripItinerary(
  input: GenerateCompleteTripItineraryInput
): Promise<GenerateCompleteTripItineraryOutput> {
  try {
    const result = await genItinerary(input);
    return result;
  } catch (error) {
    console.error('Error generating itinerary:', error);
    return {
      itinerary:
        "Sorry, I couldn't generate an itinerary at this moment. Please try again later.",
    };
  }
}

export async function getPersonalizedRecommendations(
  input: PersonalizedTravelRecommendationsInput
): Promise<PersonalizedTravelRecommendationsOutput> {
  try {
    const result = await genRecs(input);
    return result;
  } catch (error) {
    console.error('Error getting recommendations:', error);
    return {
      flightRecommendations: 'Could not fetch flight recommendations.',
      hotelRecommendations: 'Could not fetch hotel recommendations.',
      reasons: 'An error occurred while analyzing your preferences.',
    };
  }
}

export async function searchDuffelFlights(criteria: {
  origin: string;
  destination: string;
  departure_date: string;
  return_date?: string;
  passengers: number;
  cabin_class: CabinClass;
}) {
  return await searchFlights(criteria);
}
