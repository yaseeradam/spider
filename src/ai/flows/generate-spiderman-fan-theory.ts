'use server';
/**
 * @fileOverview Generates Spiderman fan theories based on existing canon.
 *
 * - generateSpidermanFanTheory - A function that generates a Spiderman fan theory.
 * - GenerateSpidermanFanTheoryInput - The input type for the generateSpidermanFanTheory function.
 * - GenerateSpidermanFanTheoryOutput - The return type for the generateSpidermanFanTheory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSpidermanFanTheoryInputSchema = z.object({
  topic: z
    .string()
    .describe('The topic or theme for the Spider-Man fan theory.'),
});
export type GenerateSpidermanFanTheoryInput = z.infer<typeof GenerateSpidermanFanTheoryInputSchema>;

const GenerateSpidermanFanTheoryOutputSchema = z.object({
  theory: z
    .string()
    .describe('A creative and imaginative Spider-Man fan theory.'),
});
export type GenerateSpidermanFanTheoryOutput = z.infer<typeof GenerateSpidermanFanTheoryOutputSchema>;

export async function generateSpidermanFanTheory(
  input: GenerateSpidermanFanTheoryInput
): Promise<GenerateSpidermanFanTheoryOutput> {
  return generateSpidermanFanTheoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSpidermanFanTheoryPrompt',
  input: {schema: GenerateSpidermanFanTheoryInputSchema},
  output: {schema: GenerateSpidermanFanTheoryOutputSchema},
  prompt: `You are a creative Spider-Man fan theory generator.

  Generate a unique and engaging fan theory based on the following topic:
  {{{topic}}}
  Be imaginative and provide a well-reasoned theory based on existing Spider-Man canon.
  The theory should be plausible and creative, exploring new angles on existing lore.
  Consider incorporating existing characters, storylines, or events in unexpected ways to create a fresh perspective.
  Do not start with "Here's a fan theory...". Just begin the theory as a regular paragraph.
  `,
});

const generateSpidermanFanTheoryFlow = ai.defineFlow(
  {
    name: 'generateSpidermanFanTheoryFlow',
    inputSchema: GenerateSpidermanFanTheoryInputSchema,
    outputSchema: GenerateSpidermanFanTheoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
