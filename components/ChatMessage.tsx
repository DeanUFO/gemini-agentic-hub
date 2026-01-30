
import React from 'react';
import { Message } from '../types';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === 'user';

  return (
    <div className={`flex flex-col mb-6 ${isUser ? 'items-end' : 'items-start'}`}>
      <div className={`max-w-[85%] rounded-2xl p-4 ${
        isUser 
          ? 'bg-blue-600 text-white rounded-tr-none' 
          : 'bg-slate-800 border border-slate-700 text-slate-100 rounded-tl-none'
      }`}>
        <div className="whitespace-pre-wrap text-sm leading-relaxed">
          {message.content}
        </div>
        
        {message.groundingLinks && message.groundingLinks.length > 0 && (
          <div className="mt-4 pt-4 border-t border-slate-700/50 space-y-2">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">引用來源：</p>
            <div className="flex flex-wrap gap-2">
              {message.groundingLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.uri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs bg-slate-900/50 hover:bg-slate-900 px-2 py-1 rounded border border-slate-700 text-blue-400 hover:text-blue-300 transition-colors"
                >
                  {link.title}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="text-[10px] text-slate-500 mt-1 px-1">
        {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </div>
    </div>
  );
};
