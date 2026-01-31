'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Bot, User, Volume2, Link as LinkIcon, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Message } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

interface ChatMessageProps {
  message: Message;
  isTyping?: boolean;
}

export function ChatMessage({ message, isTyping = false }: ChatMessageProps) {
  const { toast } = useToast();
  const isAssistant = message.role === 'assistant';
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [canSpeak, setCanSpeak] = useState(false);

  useEffect(() => {
    // Check for TTS capabilities on the client
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      const voices = window.speechSynthesis.getVoices();
      if (voices.some(voice => voice.lang.startsWith('si'))) {
        setCanSpeak(true);
      }
    }
  }, []);

  const handleTextToSpeech = () => {
    if (!canSpeak) {
      toast({
        variant: "destructive",
        title: "Text-to-Speech Error",
        description: "Sinhala voice is not supported on your browser.",
      });
      return;
    }
    
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(message.content);
    const sinhalaVoice = window.speechSynthesis.getVoices().find(voice => voice.lang === 'si-LK');
    if (sinhalaVoice) {
      utterance.voice = sinhalaVoice;
    }
    utterance.lang = 'si-LK';
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => {
      setIsSpeaking(false);
      toast({
        variant: "destructive",
        title: "Playback Error",
        description: "Could not play audio. Please try again.",
      });
    };
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className={cn('flex items-start gap-3', !isAssistant && 'flex-row-reverse')}>
      <Avatar>
        <AvatarFallback>
          {isAssistant ? <Bot /> : <User />}
        </AvatarFallback>
      </Avatar>
      <div className={cn('flex flex-col gap-2 max-w-[80%]', isAssistant ? 'items-start' : 'items-end')}>
        <div className={cn(
          'rounded-lg p-3 text-sm shadow-sm',
          isAssistant ? 'bg-card border' : 'bg-primary text-primary-foreground'
        )}>
          {isTyping ? (
            <div className="flex items-center justify-center p-2">
              <div className="dot-flashing" />
            </div>
          ) : (
            <>
              {message.imagePreview && message.fileInfo && (
                <div className="mb-2">
                  <p className="font-medium text-xs mb-1">{message.fileInfo.name}</p>
                   <Image
                      src={message.imagePreview}
                      alt={message.fileInfo.name}
                      width={200}
                      height={200}
                      className="rounded-md object-cover"
                    />
                </div>
              )}
              <p className="whitespace-pre-wrap">{message.content}</p>
            </>
          )}
        </div>
        
        {isAssistant && !isTyping && message.content && (
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-muted-foreground"
              onClick={handleTextToSpeech}
              disabled={!canSpeak}
              title={canSpeak ? (isSpeaking ? "Stop speaking" : "Read aloud") : "Sinhala voice not available"}
            >
              <Volume2 className={cn("h-4 w-4", isSpeaking && "text-accent-foreground animate-pulse")} />
            </Button>
          </div>
        )}

        {isAssistant && message.sources && message.sources.length > 0 && (
          <Card className="w-full bg-background/50">
            <CardHeader className="p-3">
              <CardTitle className="text-xs font-semibold flex items-center gap-2">
                <LinkIcon className="h-4 w-4" />
                Sources
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 pt-0 text-xs text-muted-foreground">
              <ul className="list-disc list-inside space-y-1">
                {message.sources.map((source, index) => (
                  <li key={index} className="truncate">
                    <a href={source} target="_blank" rel="noopener noreferrer" className="hover:underline">
                      {source}
                    </a>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
