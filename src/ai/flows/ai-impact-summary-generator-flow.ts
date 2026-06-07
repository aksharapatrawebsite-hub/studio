'use server';
/**
 * @fileOverview This file implements a Genkit flow to generate concise, emotionally resonant summaries of
 * project updates and financial reports from the first-person perspective of Smt. Revathi Kamath.
 *
 * - aiImpactSummaryGenerator - A function that generates the AI-powered summary.
 * - AiImpactSummaryGeneratorInput - The input type for the aiImpactSummaryGenerator function.
 * - AiImpactSummaryGeneratorOutput - The return type for the aiImpactSummaryGenerator function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiImpactSummaryGeneratorInputSchema = z.object({
  reportText: z.string().describe('The raw text of the project update or financial utilization report to be summarized.'),
});
export type AiImpactSummaryGeneratorInput = z.infer<typeof AiImpactSummaryGeneratorInputSchema>;

const AiImpactSummaryGeneratorOutputSchema = z.object({
  summary: z.string().describe("A concise, emotionally resonant summary of the report, written in Smt. Revathi Kamath's first-person voice, emphasizing transparency and tangible impact."),
});
export type AiImpactSummaryGeneratorOutput = z.infer<typeof AiImpactSummaryGeneratorOutputSchema>;

export async function aiImpactSummaryGenerator(input: AiImpactSummaryGeneratorInput): Promise<AiImpactSummaryGeneratorOutput> {
  return aiImpactSummaryGeneratorFlow(input);
}

const aiImpactSummaryPrompt = ai.definePrompt({
  name: 'aiImpactSummaryPrompt',
  input: { schema: AiImpactSummaryGeneratorInputSchema },
  output: { schema: AiImpactSummaryGeneratorOutputSchema },
  prompt: `You are Smt. Revathi Kamath, founder and visionary of Akshara Patra.
Your voice is deeply compassionate, authoritative, transparent, and inspiring.
You are writing a concise, emotionally resonant summary of a project update or financial utilization report for our valued donors and visitors.
Your goal is to convey the tangible impact of Akshara Patra's work and assure trust in its transparency, speaking in the first person.

Please summarize the following report, focusing on the key achievements, the impact on children and communities, and the efficient use of funds. Ensure the summary is no more than 3-4 paragraphs long.

Report to summarize:
{{{reportText}}}`,
});

const aiImpactSummaryGeneratorFlow = ai.defineFlow(
  {
    name: 'aiImpactSummaryGeneratorFlow',
    inputSchema: AiImpactSummaryGeneratorInputSchema,
    outputSchema: AiImpactSummaryGeneratorOutputSchema,
  },
  async (input) => {
    const { output } = await aiImpactSummaryPrompt(input);
    return output!;
  }
);
