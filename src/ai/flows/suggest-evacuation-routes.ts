
'use server';
/**
 * @fileOverview This file defines a Genkit flow for suggesting evacuation routes based on real-time congestion analysis.
 *
 * - suggestEvacuationRoutes - A function that initiates the route suggestion process.
 * - SuggestEvacuationRoutesInput - The input type for the suggestEvacuationRoutes function.
 * - SuggestEvacuationRoutesOutput - The return type for the suggestEvacuationRoutes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RouteDetailSchema = z.object({
  name: z.string().describe("The name of the route, e.g., 'Ram Ghat via Main Road'."),
  path: z.array(z.array(z.number())).describe("An array of [latitude, longitude] coordinates representing the route's path."),
  congestion: z.enum(['low', 'medium', 'high']).describe("The congestion level of the route."),
  travelTime: z.string().describe("The estimated travel time in minutes."),
});

const SuggestEvacuationRoutesInputSchema = z.object({
  currentLocation: z
    .string()
    .describe('The current location of the user as text.'),
  destination: z
    .string()
    .describe('The desired destination for evacuation as text.'),
  congestionData: z
    .string()
    .describe(
      'Real-time congestion data for various routes, represented as a JSON string. Each route should have a congestion level (e.g., low, medium, high).'    
    ),
});
export type SuggestEvacuationRoutesInput = z.infer<typeof SuggestEvacuationRoutesInputSchema>;

const SuggestEvacuationRoutesOutputSchema = z.object({
  recommendedRoutes: z.array(RouteDetailSchema).describe('A list of recommended safe evacuation routes with their paths and details.'),
  congestedRoutes: z.array(RouteDetailSchema).describe('A list of congested routes to be avoided, with their paths and details.'),
  recommendationReasoning: z
    .string()
    .describe('Explanation of why certain routes are recommended.'),
});
export type SuggestEvacuationRoutesOutput = z.infer<typeof SuggestEvacuationRoutesOutputSchema>;

export async function suggestEvacuationRoutes(
  input: SuggestEvacuationRoutesInput
): Promise<SuggestEvacuationRoutesOutput> {
  return suggestEvacuationRoutesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestEvacuationRoutesPrompt',
  input: {schema: SuggestEvacuationRoutesInputSchema},
  output: {schema: SuggestEvacuationRoutesOutputSchema},
  prompt: `You are an AI assistant designed to provide safe evacuation routes based on real-time congestion data and a map layout.

You will receive the user's current location, desired destination, and real-time congestion data for various routes.

Your task is to:
1.  Identify the safest routes (congestion: 'low' or 'medium').
2.  Identify congested routes (congestion: 'high').
3.  For each route, provide a path as an array of [latitude, longitude] coordinates. The paths must be logical and distinct, representing plausible walkways or roads within an event space centered around 20.006° N, 73.792° E.
    - The path coordinates should create straight lines, either horizontally (changing longitude) or vertically (changing latitude), similar to a city grid.
    - Paths can have multiple segments (e.g., go east, then north).
    - Do not generate diagonal or curved paths.
    - Start the path near the user's location and end it near the destination.
4.  Estimate travel times for each route.
5.  Explain the reasoning behind your recommendations.

User's Current Location: {{{currentLocation}}}
Desired Destination: {{{destination}}}
Congestion Data: {{{congestionData}}}

Based on the congestion data, generate two lists of routes: 'recommendedRoutes' (low/medium congestion) and 'congestedRoutes' (high congestion).
Each route object in the lists must include a name, a path of coordinates, the congestion level, and an estimated travel time.

Example path for a route going North then East: [[20.005, 73.791], [20.007, 73.791], [20.007, 73.794]]

Provide the output in JSON format.
`,
});

const suggestEvacuationRoutesFlow = ai.defineFlow(
  {
    name: 'suggestEvacuationRoutesFlow',
    inputSchema: SuggestEvacuationRoutesInputSchema,
    outputSchema: SuggestEvacuationRoutesOutputSchema,
  },
  async input => {
    try {
      const {output} = await prompt(input);
      return output!;
    } catch (error: any) {
      console.error('Error in suggestEvacuationRoutesFlow:', error);
      throw new Error(
        `Failed to suggest evacuation routes: ${error.message || error}`
      );
    }
  }
);
