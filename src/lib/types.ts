import type { AnswerQuestionWithWebSearchOutput } from '@/ai/flows/answer-question-with-web-search';

export type Message = {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  imagePreview?: string; // Data URL for user uploaded images
  fileInfo?: { name: string; size: number; type:string };
  sources?: AnswerQuestionWithWebSearchOutput['sources'];
};

export type UseChatOptions = {
  initialMessages?: Message[];
  onNewMessage?: (message: Message) => void;
};
