import { config } from 'dotenv';
config();

import '@/ai/flows/answer-question-with-web-search.ts';
import '@/ai/flows/generate-starting-prompt.ts';
import '@/ai/flows/summarize-uploaded-document.ts';