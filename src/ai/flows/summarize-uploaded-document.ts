'use server';

/**
 * @fileOverview Summarizes the content of an uploaded document (image, video, or text file) in Sinhala.
 *
 * - summarizeUploadedDocument - A function that handles the summarization process.
 * - SummarizeUploadedDocumentInput - The input type for the summarizeUploadedDocument function.
 * - SummarizeUploadedDocumentOutput - The return type for the summarizeUploadedDocument function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeUploadedDocumentInputSchema = z.object({
  fileDataUri: z
    .string()
    .describe(
      "The data URI of the uploaded file (image, video, or text).  Must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'." // Corrected description
    ),
  fileType: z.string().describe('The MIME type of the uploaded file.'), // Added fileType
});

export type SummarizeUploadedDocumentInput = z.infer<
  typeof SummarizeUploadedDocumentInputSchema
>;

const SummarizeUploadedDocumentOutputSchema = z.object({
  summary: z.string().describe('The summary of the uploaded document in Sinhala.'),
});

export type SummarizeUploadedDocumentOutput = z.infer<
  typeof SummarizeUploadedDocumentOutputSchema
>;

export async function summarizeUploadedDocument(
  input: SummarizeUploadedDocumentInput
): Promise<SummarizeUploadedDocumentOutput> {
  return summarizeUploadedDocumentFlow(input);
}

const SummarizePromptInputSchema = z.object({
  fileDataUri: SummarizeUploadedDocumentInputSchema.shape.fileDataUri,
  isTextFile: z.boolean().describe('Whether the uploaded file is a text file.')
});

const prompt = ai.definePrompt({
  name: 'summarizeUploadedDocumentPrompt',
  input: {schema: SummarizePromptInputSchema},
  output: {schema: SummarizeUploadedDocumentOutputSchema},
  prompt: `You are an AI assistant that summarizes the content of uploaded documents in Sinhala.\n\nYou will receive a file (image, video, or text) and your task is to provide a concise and accurate summary of its content in Sinhala. Always respond in Sinhala unless the user requests otherwise.  Ensure that the summary accurately reflects the main points of the document.\n\nHere is the uploaded document:\n\n{{#if isTextFile}}
Text Content: {{{fileDataUri}}}
{{else}}
{{media url=fileDataUri}}
{{/if}}
`,
});

const summarizeUploadedDocumentFlow = ai.defineFlow(
  {
    name: 'summarizeUploadedDocumentFlow',
    inputSchema: SummarizeUploadedDocumentInputSchema,
    outputSchema: SummarizeUploadedDocumentOutputSchema,
  },
  async input => {
    const isTextFile = input.fileType.startsWith('text/');
    const {output} = await prompt({
      fileDataUri: input.fileDataUri,
      isTextFile: isTextFile,
    });
    return output!;
  }
);
