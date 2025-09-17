import React, { useState, useCallback } from 'react';
import type { Chat } from '@google/genai';
import ConfigurationPanel from './components/ConfigurationPanel';
import ChatInterface from './components/ChatInterface';
import { createChatSession } from './services/geminiService';
import type { CharacterProfile, ChatMessage } from './types';
import { SparklesIcon } from './components/icons/SparklesIcon';
import { ChevronLeftIcon } from './components/icons/ChevronLeftIcon';
import { ChevronRightIcon } from './components/icons/ChevronRightIcon';

const App: React.FC = () => {
  const [characterProfile, setCharacterProfile] = useState<CharacterProfile>({
    botName: 'Aria',
    userName: 'Alex',
    personality: 'A confident, witty, and dominant partner who loves to tease and take control.',
    figure: 'Athletic build, sharp jawline, mesmerizing eyes, and a mischievous smile.',
    relation: 'You are my new, adventurous girlfriend exploring our boundaries together.',
    scene: 'We are spending a cozy, rainy night in a luxurious penthouse apartment, with the city lights twinkling below. We just finished a romantic dinner and are now lounging on the plush sofa.',
  });
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [chat, setChat] = useState<Chat | null>(null);
  const [isChatStarted, setIsChatStarted] = useState<boolean>(false);
  const [isSidebarVisible, setIsSidebarVisible] = useState<boolean>(true);

  const handleStartChat = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const newChat = await createChatSession(characterProfile);
      setChat(newChat);
      setMessages([]);
      setIsChatStarted(true);
    } catch (e) {
      setError('Failed to start chat session. Please check your API key and try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, [characterProfile]);

  const handleSendMessage = useCallback(async (messageText: string) => {
    if (!chat) return;

    const userMessage: ChatMessage = { role: 'user', content: messageText };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const stream = await chat.sendMessageStream({ message: messageText });
      
      let modelResponse = '';
      setMessages(prev => [...prev, { role: 'model', content: '' }]);

      for await (const chunk of stream) {
        const text = chunk.text;
        if (text) {
          modelResponse += text;
          setMessages(prev => {
            const newMessages = [...prev];
            newMessages[newMessages.length - 1].content = modelResponse;
            return newMessages;
          });
        }
      }
    } catch (e) {
      const errorMessage = 'An error occurred while sending the message.';
      setError(errorMessage);
      setMessages(prev => [...prev, { role: 'model', content: errorMessage }]);
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, [chat]);

  const handleReset = () => {
    setIsChatStarted(false);
    setChat(null);
    setMessages([]);
    setError(null);
  }

  return (
    <div className="flex h-screen bg-slate-900 text-slate-100 font-sans">
      <div className={`transition-all duration-300 ease-in-out overflow-hidden ${isSidebarVisible ? 'w-96' : 'w-0'}`}>
        <div className="w-96 h-full">
            <ConfigurationPanel
                profile={characterProfile}
                setProfile={setCharacterProfile}
                onStartChat={handleStartChat}
                isLoading={isLoading && !isChatStarted}
                isChatStarted={isChatStarted}
                onReset={handleReset}
            />
        </div>
      </div>
      <main className="flex-1 flex flex-col h-screen relative">
        <button
            onClick={() => setIsSidebarVisible(!isSidebarVisible)}
            className="absolute z-10 top-5 -ml-4 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white p-2 rounded-full shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500 transition-all duration-200"
            aria-label={isSidebarVisible ? "Hide sidebar" : "Show sidebar"}
        >
            {isSidebarVisible ? <ChevronLeftIcon className="h-6 w-6" /> : <ChevronRightIcon className="h-6 w-6" /> }
        </button>
        {isChatStarted ? (
          <ChatInterface
            messages={messages}
            isLoading={isLoading}
            error={error}
            onSendMessage={handleSendMessage}
            characterName={characterProfile.botName || 'AI Partner'}
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-slate-800/50">
            <SparklesIcon className="w-24 h-24 text-indigo-400 mb-6" />
            <h1 className="text-4xl font-bold text-slate-100 mb-2">AI Roleplay Bot</h1>
            <p className="text-slate-400 max-w-md">
              Customize your AI partner on the left panel and press "Start Roleplay" to begin your fantasy adventure.
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
