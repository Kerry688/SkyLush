// src/ai/flows/personalized-travel-recommendations.ts
'use server';

/**
 * @fileOverview Provides personalized travel recommendations (flights and hotels) based on user history and preferences.
 *
 * - personalizedTravelRecommendations - A function that generates personalized travel recommendations.
 * - PersonalizedTravelRecommendationsInput - The input type for the personalizedTravelRecommendations function.
 * - PersonalizedTravelRecommendationsOutput - The return type for the personalizedTravelRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedTravelRecommendationsInputSchema = z.object({
  userTravelHistory: z
    .string()
    .describe(
      'A detailed history of the users past travels, including destinations, dates, travel styles, and preferences.'
    ),
  userPreferences: z
    .string()
    .describe(
      'Specific travel preferences of the user, such as budget, preferred airlines, hotel types, and activity interests.'
    ),
});
export type PersonalizedTravelRecommendationsInput = z.infer<
  typeof PersonalizedTravelRecommendationsInputSchema
>;

const PersonalizedTravelRecommendationsOutputSchema = z.object({
  flightRecommendations: z
    .string()
    .describe(
      'A list of personalized flight recommendations, including destinations, dates, airlines, and prices.'
    ),
  hotelRecommendations: z
    .string()
    .describe(
      'A list of personalized hotel recommendations, including locations, hotel names, prices, and user reviews.'
    ),
  reasons: z
    .string()
    .describe(
      'Explanation of why particular recommendations were made based on user history and preferences.'
    ),
});
export type PersonalizedTravelRecommendationsOutput = z.infer<
  typeof PersonalizedTravelRecommendationsOutputSchema
>;

export async function personalizedTravelRecommendations(
  input: PersonalizedTravelRecommendationsInput
): Promise<PersonalizedTravelRecommendationsOutput> {
  return personalizedTravelRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedTravelRecommendationsPrompt',
  input: {schema: PersonalizedTravelRecommendationsInputSchema},
  output: {schema: PersonalizedTravelRecommendationsOutputSchema},
  prompt: `You are a travel expert providing personalized flight and hotel recommendations based on user history and preferences.

  User Travel History: {{{userTravelHistory}}}
  User Preferences: {{{userPreferences}}}

  Based on the user's travel history and preferences, suggest personalized flight and hotel options. Explain why you have suggested these recommendations in the reasons field.
  Ensure the recommendations align with the users stated preferences and past travel patterns. Return flight recommendations and hotel recommendations.
  `, // Changed Handlebars syntax to triple curly braces
});

const personalizedTravelRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedTravelRecommendationsFlow',
    inputSchema: PersonalizedTravelRecommendationsInputSchema,
    outputSchema: PersonalizedTravelRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
