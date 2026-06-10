'use server';
/**
 * @fileOverview A Genkit flow to generate a personalized social media poster for new members.
 *
 * - generatePoster - A function that generates the AI-powered welcome poster.
 * - PosterGeneratorInput - The input type for the generatePoster function.
 * - PosterGeneratorOutput - The return type for the generatePoster function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PosterGeneratorInputSchema = z.object({
  name: z.string().describe("The name of the new member to be featured on the poster."),
});
export type PosterGeneratorInput = z.infer<typeof PosterGeneratorInputSchema>;

const PosterGeneratorOutputSchema = z.object({
  imageUrl: z.string().describe("The generated poster image as a data URI."),
});
export type PosterGeneratorOutput = z.infer<typeof PosterGeneratorOutputSchema>;

export async function generatePoster(input: PosterGeneratorInput): Promise<PosterGeneratorOutput> {
  return posterGeneratorFlow(input);
}

const posterGeneratorFlow = ai.defineFlow(
  {
    name: 'posterGeneratorFlow',
    inputSchema: PosterGeneratorInputSchema,
    outputSchema: PosterGeneratorOutputSchema,
  },
  async (input) => {
    const { media } = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `Create a professional, inspiring social media poster for 'Akshara Patra', an education mission. 
      The poster should feature a warm, cinematic, high-quality image of Indian rural school children learning happily in a bright, modern classroom. 
      In elegant, modern white typography, clearly display the text: "Welcome to the Mission, ${input.name}". 
      Incorporate the Akshara Patra branding feel with a palette of midnight blue and bright cyan. 
      The overall aesthetic should be hopeful, visionary, and perfectly suited for sharing on Instagram or LinkedIn.`,
    });

    if (!media || !media.url) {
      throw new Error('Failed to generate poster image.');
    }

    return { imageUrl: media.url };
  }
);
