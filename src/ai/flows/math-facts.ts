'use server';
/**
 * @fileOverview Provides mathematical facts related to a given equation.
 *
 * - getMathFacts - A function that retrieves math facts for an equation.
 * - MathFactsInput - The input type for the getMathFacts function.
 * - MathFactsOutput - The return type for the getMathFacts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MathFactsInputSchema = z.object({
  equation: z
    .string()
    .describe('The equation for which to retrieve math facts.'),
});
export type MathFactsInput = z.infer<typeof MathFactsInputSchema>;

const MathFactsOutputSchema = z.object({
  mathFacts: z
    .string()
    .describe('Helpful math facts related to the equation.'),
});
export type MathFactsOutput = z.infer<typeof MathFactsOutputSchema>;

export async function getMathFacts(input: MathFactsInput): Promise<MathFactsOutput> {
  return mathFactsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'mathFactsPrompt',
  input: {schema: MathFactsInputSchema},
  output: {schema: MathFactsOutputSchema},
  prompt: `You are an expert mathematics educator. Your goal is to provide helpful and interesting math facts related to a given equation.

Equation: {{{equation}}}

Math Facts:`,
});

const mathFactsFlow = ai.defineFlow(
  {
    name: 'mathFactsFlow',
    inputSchema: MathFactsInputSchema,
    outputSchema: MathFactsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
