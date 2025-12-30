'use server';

/**
 * @fileOverview A Genkit flow that converts JSON responses from financial APIs into structured JavaScript objects.
 *
 * - convertApiResponse - A function that converts the API response to a manageable JavaScript object.
 * - ConvertApiResponseInput - The input type for the convertApiResponse function.
 * - ConvertApiResponseOutput - The return type for the convertApiResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ConvertApiResponseInputSchema = z.object({
  apiResponse: z.string().describe('The JSON response from the financial API.'),
});
export type ConvertApiResponseInput = z.infer<typeof ConvertApiResponseInputSchema>;

const ConvertApiResponseOutputSchema = z.object({
  goldPrice: z.number().describe('The current gold price.'),
  silverPrice: z.number().describe('The current silver price.'),
  timestamp: z.string().describe('The timestamp of the data.'),
});
export type ConvertApiResponseOutput = z.infer<typeof ConvertApiResponseOutputSchema>;

export async function convertApiResponse(input: ConvertApiResponseInput): Promise<ConvertApiResponseOutput> {
  return convertApiResponseFlow(input);
}

const convertApiResponsePrompt = ai.definePrompt({
  name: 'convertApiResponsePrompt',
  input: {schema: ConvertApiResponseInputSchema},
  output: {schema: ConvertApiResponseOutputSchema},
  prompt: `You are an expert financial data analyst. You will receive a JSON response from a financial API and convert it into a structured JavaScript object.

  The JSON response will contain live gold and silver prices, extract the gold price from 'prices.gold_usd_oz', the silver price from 'prices.silver_usd_oz', and the 'timestamp' from the following JSON:

  JSON Response: {{{apiResponse}}}
  Consider that goldPrice and silverPrice should be number datatypes.
  Return the object with only the properties mentioned in the output schema. Do not add any explanation. Just convert it to JSON.`,
});

const convertApiResponseFlow = ai.defineFlow(
  {
    name: 'convertApiResponseFlow',
    inputSchema: ConvertApiResponseInputSchema,
    outputSchema: ConvertApiResponseOutputSchema,
  },
  async input => {
    try {
      const {output} = await convertApiResponsePrompt(input);
      return output!;
    } catch (error) {
      console.error('Error converting API response:', error);
      throw new Error('Failed to convert API response');
    }
  }
);
