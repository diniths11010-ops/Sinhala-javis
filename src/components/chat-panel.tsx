'use client';
import { useState, useEffect } from 'react';
import type { Message } from '@/lib/types';
import { generateStartingPrompt } from '@/ai/flows/generate-starting-prompt';
import { answerQuestionWithWebSearch } from '@/ai/flows/answer-question-with-web-search';
import { summarizeUploadedDocument } from '@/ai/flows/summarize-uploaded-document';
import { ChatMessages } from './chat-messages';
import { ChatInput } from './chat-input';

export function ChatPanel() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStartingPrompt = async () => {
      try {
        const { prompt } = await generateStartingPrompt();
        setMessages([
          {
            id: 'init',
            role: 'assistant',
            content: prompt,
          },
        ]);
      } catch (error) {
        console.error('Error fetching starting prompt:', error);
        setMessages([
          {
            id: 'error',
            role: 'assistant',
            content: 'සමාවන්න, ආරම්භක පණිවිඩය ලබා ගැනීමට නොහැකි විය. (Sorry, could not fetch the starting message.)',
          },
        ]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStartingPrompt();
  }, []);

  const addMessage = (message: Message) => {
    setMessages(prev => [...prev, message]);
  };
  
  const handleSendMessage = async (
    content: string,
    file?: { dataUri: string; file: File }
  ) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: content,
      ...(file && { imagePreview: file.dataUri, fileInfo: { name: file.file.name, size: file.file.size, type: file.file.type } }),
    };
    addMessage(userMessage);
    setIsLoading(true);

    try {
      let response;
      if (file) {
        response = await summarizeUploadedDocument({
          fileDataUri: file.dataUri,
          fileType: file.file.type,
        });
        addMessage({
          id: Date.now().toString() + 'res',
          role: 'assistant',
          content: response.summary,
        });
      } else {
        response = await answerQuestionWithWebSearch({ question: content });
        addMessage({
          id: Date.now().toString() + 'res',
          role: 'assistant',
          content: response.answer,
          sources: response.sources,
        });
      }
    } catch (error) {
      console.error('Error with AI response:', error);
      addMessage({
        id: Date.now().toString() + 'err',
        role: 'assistant',
        content: 'සමාවන්න, යම් දෝෂයක් සිදු විය. කරුණාකර නැවත උත්සාහ කරන්න. (Sorry, an error occurred. Please try again.)',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-1 flex-col h-full">
      <ChatMessages messages={messages} isLoading={isLoading} />
      <div className="p-4 border-t bg-background">
        <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </div>
    </div>
  );
}
