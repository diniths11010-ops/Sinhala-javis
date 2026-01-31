'use server';

/**
 * @fileOverview A flow that answers questions in Sinhala, performing web searches if necessary.
 *
 * - answerQuestionWithWebSearch - A function that answers the user's question in Sinhala, using web search if needed.
 * - AnswerQuestionWithWebSearchInput - The input type for the answerQuestionWithWebSearch function.
 * - AnswerQuestionWithWebSearchOutput - The return type for the answerQuestionWithWebSearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerQuestionWithWebSearchInputSchema = z.object({
  question: z.string().describe('The user question to answer.'),
});
export type AnswerQuestionWithWebSearchInput = z.infer<typeof AnswerQuestionWithWebSearchInputSchema>;

const AnswerQuestionWithWebSearchOutputSchema = z.object({
  answer: z.string().describe('The answer to the user question, in Sinhala.'),
  sources: z.array(z.string()).describe('The sources used to answer the question.'),
});
export type AnswerQuestionWithWebSearchOutput = z.infer<typeof AnswerQuestionWithWebSearchOutputSchema>;

export async function answerQuestionWithWebSearch(input: AnswerQuestionWithWebSearchInput): Promise<AnswerQuestionWithWebSearchOutput> {
  return answerQuestionWithWebSearchFlow(input);
}

const webSearchTool = ai.defineTool(
  {
    name: 'webSearch',
    description: 'Performs a web search and returns the results.',
    inputSchema: z.object({
      query: z.string().describe('The search query to use.'),
    }),
    outputSchema: z.array(z.string()).describe('The search results.'),
  },
  async input => {
    // In a real application, this would call a web search API.
    // For this example, we'll just return some dummy results.
    return [
      `Search result 1 for ${input.query}`,
      `Search result 2 for ${input.query}`,
    ];
  }
);

const answerQuestionWithWebSearchPrompt = ai.definePrompt({
  name: 'answerQuestionWithWebSearchPrompt',
  input: {schema: AnswerQuestionWithWebSearchInputSchema},
  output: {schema: AnswerQuestionWithWebSearchOutputSchema},
  tools: [webSearchTool],
  system: `You are a helpful AI assistant that answers questions in Sinhala.
If you do not have up-to-date information to answer the question, use the webSearch tool to find relevant information.
Cite your sources.
Always respond in Sinhala.`,
  prompt: `{{question}}`,
});

const answerQuestionWithWebSearchFlow = ai.defineFlow(
  {
    name: 'answerQuestionWithWebSearchFlow',
    inputSchema: AnswerQuestionWithWebSearchInputSchema,
    outputSchema: AnswerQuestionWithWebSearchOutputSchema,
  },
  async input => {
    const {output} = await answerQuestionWithWebSearchPrompt(input);
    return output!;
  }
);
