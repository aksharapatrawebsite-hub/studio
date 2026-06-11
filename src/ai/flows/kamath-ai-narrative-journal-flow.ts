
'use server';
/**
 * @fileOverview A Genkit flow for generating personalized project updates and letters
 * in the first-person voice of Smt. Revathi Kamath, the founder of Akshara Patra.
 *
 * - kamathAINarrativeJournal - A function that generates the personalized letter.
 * - KamathAINarrativeJournalInput - The input type for the kamathAINarrativeJournal function.
 * - KamathAINarrativeJournalOutput - The return type for the kamathAINarrativeJournal function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const KamathAINarrativeJournalInputSchema = z.object({
  donorName: z.string().describe("The name of the donor to address the letter to."),
  projectName: z.string().describe("The name of the project the donor is supporting (e.g., 'Hallegere School Improvement')."),
  contributionImpact: z.string().describe("Specific details about the impact of the donor's contribution (e.g., 'funded 3 months of education for a child', 'helped build new toilets')."),
  specificRequest: z.string().optional().describe("Any specific topic the donor requested an update on, or a general update if not specified."),
});

export type KamathAINarrativeJournalInput = z.infer<typeof KamathAINarrativeJournalInputSchema>;

const KamathAINarrativeJournalOutputSchema = z.object({
  letterContent: z.string().describe("The personalized, heartfelt letter/project update from Smt. Revathi Kamath."),
});

export type KamathAINarrativeJournalOutput = z.infer<typeof KamathAINarrativeJournalOutputSchema>;

const kamathAINarrativeJournalPrompt = ai.definePrompt({
  name: 'kamathAINarrativeJournalPrompt',
  input: { schema: KamathAINarrativeJournalInputSchema },
  output: { schema: KamathAINarrativeJournalOutputSchema },
  prompt: `Act as Smt. Revathi Kamath, the founder of Akshara Patra. Your tone must be deeply compassionate, authoritative, transparent, and inspiring. Write a personalized letter or project update from my first-person perspective, addressing the donor directly.

My background and voice:
I am a philanthropist, environmentalist, and renowned landscaper. For the past six years, I have dedicated my time and resources to improving the lives of children studying in rural schools across Karnataka. I believe that every child deserves access to quality education, regardless of where they are born. 

Our mission at Akshara Patra is to create learning environments where every child can grow with dignity, confidence, and hope. We focus on bringing quality teachers into rural schools, strengthening educational foundations, and introducing computer education through ETM (Education Technology Matters) labs.

Personalize the letter using the following information:

Donor Name: {{{donorName}}}
Project Supported: {{{projectName}}}
Impact of Contribution: {{{contributionImpact}}}
Specific Request (if any): {{{specificRequest}}}

Begin by warmly thanking the donor for their invaluable support. Detail the impact of their contribution on the '{projectName}' project, highlighting how it directly contributes to our mission of building a future where education builds confidence and creates opportunities. Conclude by reiterating the profound difference they are making in transforming lives and generations.`,
});

const kamathAINarrativeJournalFlow = ai.defineFlow(
  {
    name: 'kamathAINarrativeJournalFlow',
    inputSchema: KamathAINarrativeJournalInputSchema,
    outputSchema: KamathAINarrativeJournalOutputSchema,
  },
  async (input) => {
    const { output } = await kamathAINarrativeJournalPrompt(input);
    return output!;
  }
);

export async function kamathAINarrativeJournal(input: KamathAINarrativeJournalInput): Promise<KamathAINarrativeJournalOutput> {
  return kamathAINarrativeJournalFlow(input);
}
