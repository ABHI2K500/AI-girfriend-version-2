
import React from 'react';
import type { ChatMessage } from '../types';

interface MessageProps {
  message: ChatMessage;
}

const Message: React.FC<MessageProps> = ({ message }) => {
  const isUser = message.role === 'user';
  const bubbleClasses = isUser
    ? 'bg-indigo-600 text-white self-end'
    : 'bg-slate-700 text-slate-200 self-start';

  // Use a simple regex to replace markdown-style bold/italics with HTML tags for richer text.
  const formatContent = (content: string) => {
    let formatted = content
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>');
    return formatted.replace(/\n/g, '<br />');
  };

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} w-full`}>
      <div className={`rounded-xl p-4 max-w-xl md:max-w-2xl whitespace-pre-wrap ${bubbleClasses}`}
           dangerouslySetInnerHTML={{ __html: formatContent(message.content) }} />
    </div>
  );
};

export default Message;
