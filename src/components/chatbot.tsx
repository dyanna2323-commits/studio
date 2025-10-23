'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  MessageCircle,
  Bot,
  User,
  Sparkles,
  Paperclip,
  Send,
} from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getBotResponse } from '@/app/actions';
import { cn } from '@/lib/utils';
import { useUser } from '@/firebase';

type Message = {
  id: string;
  sender: 'user' | 'bot';
  text: string;
};

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'bot',
      text: "Hello! I'm your AI assistant. Ask me for a challenge or a summary of your profile!",
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isSending, setIsSending] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { user } = useUser();

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (
    messageText: string,
    type: 'suggestion' | 'summary' | 'generic'
  ) => {
    if (!messageText.trim() && type === 'generic') return;

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: messageText,
    };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsSending(true);

    const botResponseText = await getBotResponse(messageText, type);

    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      sender: 'bot',
      text: botResponseText,
    };
    setMessages((prev) => [...prev, botMessage]);
    setIsSending(false);
  };

  const handlePresetAction = (
    text: string,
    type: 'suggestion' | 'summary'
  ) => {
    handleSendMessage(text, type);
  };

  return (
    <>
      <Button
        className="fixed bottom-4 right-4 z-50 h-16 w-16 rounded-full shadow-lg"
        onClick={() => setIsOpen(true)}
        aria-label="Open AI Chatbot"
      >
        <MessageCircle className="h-8 w-8" />
      </Button>
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent className="flex w-full flex-col p-0 sm:max-w-md">
          <SheetHeader className="p-6 pb-2">
            <SheetTitle className="flex items-center gap-2 text-2xl">
              <Sparkles className="h-6 w-6 text-primary" />
              AI Assistant
            </SheetTitle>
            <SheetDescription>
              Your personal guide to challenges and progress.
            </SheetDescription>
          </SheetHeader>
          <ScrollArea className="flex-1" ref={scrollAreaRef}>
            <div className="space-y-6 p-6">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    'flex items-start gap-3',
                    message.sender === 'user' ? 'justify-end' : ''
                  )}
                >
                  {message.sender === 'bot' && (
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        <Bot className="h-5 w-5" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={cn(
                      'max-w-[75%] rounded-lg px-4 py-2 text-sm',
                      message.sender === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    )}
                  >
                    {message.text}
                  </div>
                  {message.sender === 'user' && (
                    <Avatar className="h-8 w-8">
                       <AvatarImage src={user?.photoURL ?? undefined} />
                      <AvatarFallback>{user?.displayName?.charAt(0) || user?.email?.charAt(0)}</AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
              {isSending && (
                 <div className="flex items-start gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        <Bot className="h-5 w-5" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="max-w-[75%] rounded-lg bg-muted px-4 py-3">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <div className="h-2 w-2 animate-pulse rounded-full bg-primary"></div>
                            <div className="h-2 w-2 animate-pulse rounded-full bg-primary [animation-delay:0.2s]"></div>
                            <div className="h-2 w-2 animate-pulse rounded-full bg-primary [animation-delay:0.4s]"></div>
                        </div>
                    </div>
                </div>
              )}
            </div>
          </ScrollArea>
          <div className="border-t p-4">
            <div className="mb-4 flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  handlePresetAction(
                    'Suggest a new challenge for me',
                    'suggestion'
                  )
                }
              >
                Suggest a challenge
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  handlePresetAction('Summarize my profile', 'summary')
                }
              >
                Summarize my profile
              </Button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputValue, 'generic');
              }}
              className="relative"
            >
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your message..."
                className="pr-20"
                disabled={isSending}
              />
              <div className="absolute inset-y-0 right-0 flex items-center">
                <Button type="submit" size="icon" variant="ghost" disabled={isSending}>
                  <Send className="h-5 w-5" />
                </Button>
              </div>
            </form>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
