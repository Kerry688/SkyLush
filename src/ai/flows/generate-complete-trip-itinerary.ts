'use server';
/**
 * @fileOverview Generates a complete trip itinerary including flights, accommodations, and activities based on user preferences.
 *
 * - generateCompleteTripItinerary - A function that generates a trip itinerary.
 * - GenerateCompleteTripItineraryInput - The input type for the generateCompleteTripItinerary function.
 * - GenerateCompleteTripItineraryOutput - The return type for the generateCompleteTripItinerary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCompleteTripItineraryInputSchema = z.object({
  flightDetails: z.string().describe('Details of the flight, including origin, destination, dates, flight number, and operator.'),
  hotelDetails: z.string().describe('Details of the hotel, including location, dates, name, image, and average customer review.'),
  preferences: z.string().describe('User preferences for the trip, including interests, budget, and desired activities.'),
});

export type GenerateCompleteTripItineraryInput = z.infer<typeof GenerateCompleteTripItineraryInputSchema>;

const GenerateCompleteTripItineraryOutputSchema = z.object({
  itinerary: z.string().describe('A complete trip itinerary including flights, accommodations, and activities.'),
});

export type GenerateCompleteTripItineraryOutput = z.infer<typeof GenerateCompleteTripItineraryOutputSchema>;

export async function generateCompleteTripItinerary(input: GenerateCompleteTripItineraryInput): Promise<GenerateCompleteTripItineraryOutput> {
  return generateCompleteTripItineraryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCompleteTripItineraryPrompt',
  input: {schema: GenerateCompleteTripItineraryInputSchema},
  output: {schema: GenerateCompleteTripItineraryOutputSchema},
  prompt: `You are a trip planning expert. Generate a complete trip itinerary based on the following information.

Flight Details: {{{flightDetails}}}
Hotel Details: {{{hotelDetails}}}
User Preferences: {{{preferences}}}

Consider the flight and hotel details provided, as well as the user's preferences, to create a comprehensive and exciting itinerary. Include a variety of activities that align with the user's interests and budget. Ensure the itinerary is well-structured and easy to follow.
`,
});

const generateCompleteTripItineraryFlow = ai.defineFlow(
  {
    name: 'generateCompleteTripItineraryFlow',
    inputSchema: GenerateCompleteTripItineraryInputSchema,
    outputSchema: GenerateCompleteTripItineraryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
