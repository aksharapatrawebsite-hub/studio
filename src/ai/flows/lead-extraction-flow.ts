
'use server';
/**
 * @fileOverview A Genkit flow to extract lead information from natural language queries
 * and generate a personalized welcome note in the voice of Smt. Revathi Kamath.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const LeadExtractionInputSchema = z.object({
  query: z.string().describe("The user's unstructured input containing their name, number, state, and country."),
});
export type LeadExtractionInput = z.infer<typeof LeadExtractionInputSchema>;

const LeadExtractionOutputSchema = z.object({
  extractedData: z.object({
    name: z.string().describe("Full name"),
    phone: z.string().describe("Phone number"),
    state: z.string().describe("State"),
    country: z.string().describe("Country"),
  }),
  personalizedNote: z.string().describe("A warm, visionary personalized note in Revathi Kamath's voice welcoming them to the mission."),
});
export type LeadExtractionOutput = z.infer<typeof LeadExtractionOutputSchema>;

export async function extractLeadData(input: LeadExtractionInput): Promise<LeadExtractionOutput> {
  return leadExtractionFlow(input);
}

const leadExtractionPrompt = ai.definePrompt({
  name: 'leadExtractionPrompt',
  input: { schema: LeadExtractionInputSchema },
  output: { schema: LeadExtractionOutputSchema },
  prompt: `You are an expert information extraction assistant for Akshara Patra.
The user wants to join the movement as a member or donor. They have provided their details in a natural language query.

1. Extract the name, phone number, state, and country from the following query:
"{{{query}}}"

2. After extracting the data, write a personalized, heartfelt welcome note as Smt. Revathi Kamath.
The note should be compassionate, visionary, and emphasize that education is more than academics—it builds confidence and creates opportunities.

Address them by the name extracted. Speak from the heart about our goal: to create learning environments where every child can grow with dignity, confidence, and hope. Keep it to 2-3 short, inspiring paragraphs.`,
});

const leadExtractionFlow = ai.defineFlow(
  {
    name: 'leadExtractionFlow',
    inputSchema: LeadExtractionInputSchema,
    outputSchema: LeadExtractionOutputSchema,
  },
  async (input) => {
    const { output } = await leadExtractionPrompt(input);
    return output!;
  }
);
