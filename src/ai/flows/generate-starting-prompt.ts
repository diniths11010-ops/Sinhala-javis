'use server';

/**
 * @fileOverview This flow generates a starting prompt in Sinhala to encourage user interaction.
 *
 * - generateStartingPrompt - A function that generates the starting prompt.
 * - GenerateStartingPromptInput - The input type for the generateStartingPrompt function (empty object).
 * - GenerateStartingPromptOutput - The return type for the generateStartingPrompt function (string).
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateStartingPromptInputSchema = z.object({});
export type GenerateStartingPromptInput = z.infer<typeof GenerateStartingPromptInputSchema>;

const GenerateStartingPromptOutputSchema = z.object({
  prompt: z.string().describe('A starting prompt in Sinhala.'),
});
export type GenerateStartingPromptOutput = z.infer<typeof GenerateStartingPromptOutputSchema>;

export async function generateStartingPrompt(): Promise<GenerateStartingPromptOutput> {
  return generateStartingPromptFlow({});
}

const prompt = ai.definePrompt({
  name: 'generateStartingPromptPrompt',
  input: {schema: GenerateStartingPromptInputSchema},
  output: {schema: GenerateStartingPromptOutputSchema},
  prompt: `You are a helpful AI assistant designed to interact with Sinhala speakers.

  Generate a single starting prompt in Sinhala that introduces yourself and encourages the user to ask questions or explore your capabilities. The prompt should be engaging and showcase your ability to understand and respond in Sinhala effectively.
  The generated prompt should be suitable for a new user who is unfamiliar with your capabilities.
  Do not include any preamble or explanation, only the starting prompt.
  `,
});

const generateStartingPromptFlow = ai.defineFlow(
  {
    name: 'generateStartingPromptFlow',
    inputSchema: GenerateStartingPromptInputSchema,
    outputSchema: GenerateStartingPromptOutputSchema,
  },
  async () => {
    const {output} = await prompt({});
    return output!;
  }
);
