
import React, { useState, useRef, useEffect } from 'react';
import type { ChatMessage } from '../types';
import { sendChatMessage } from '../services/geminiService';

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { sender: 'ai', text: "Hi! I'm Eva, your event planning assistant. How can I help you today? planner? ✨" }
  ]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isSending) return;

    const userMessage: ChatMessage = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsSending(true);

    let fullAiResponse = '';
    setMessages(prev => [...prev, { sender: 'ai', text: '' }]);
    
    try {
        const stream = sendChatMessage(input);
        for await (const chunk of stream) {
            fullAiResponse += chunk;
            setMessages(prev => {
                const newMessages = [...prev];
                newMessages[newMessages.length - 1] = { sender: 'ai', text: fullAiResponse };
                return newMessages;
            });
        }
    } catch (error) {
        console.error('Chat error:', error);
        setMessages(prev => {
            const newMessages = [...prev];
            newMessages[newMessages.length - 1] = { sender: 'ai', text: 'Sorry, I encountered an error. Please try again.' };
            return newMessages;
        });
    } finally {
        setIsSending(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-primary to-secondary text-white rounded-full p-4 shadow-2xl hover:scale-110 transition-transform duration-300 z-50"
        aria-label="Open Chat"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.03-3.268A8.965 8.965 0 012 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM4.416 11.69a6.962 6.962 0 003.507 3.507.5.5 0 00.55-.054l1.52-1.14a.5.5 0 01.628-.032l2.454 1.472a.5.5 0 00.728-.434V8.381a.5.5 0 00-.728-.434l-2.454 1.472a.5.5 0 01-.628-.032l-1.52-1.14a.5.5 0 00-.55-.054z" clipRule="evenodd" />
        </svg>
      </button>

      <div className={`fixed bottom-24 right-6 w-[calc(100%-3rem)] max-w-md bg-surface rounded-2xl shadow-2xl border border-gray-700 transition-all duration-300 ease-in-out z-40 ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
        <div className="p-4 bg-gray-800 rounded-t-2xl flex justify-between items-center">
          <h3 className="font-bold text-lg text-text">Chat with Eva</h3>
          <button onClick={() => setIsOpen(false)} className="text-subtle hover:text-text">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="h-96 p-4 overflow-y-auto flex flex-col space-y-4">
          {messages.map((msg, index) => (
            <div key={index} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.sender === 'ai' && <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex-shrink-0"></div>}
              <div className={`max-w-xs md:max-w-sm px-4 py-2 rounded-2xl ${msg.sender === 'user' ? 'bg-primary text-white rounded-br-none' : 'bg-gray-800 text-text rounded-bl-none'}`}>
                 {msg.text ? msg.text : <span className="animate-pulse">...</span>}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
        <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-700 flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question..."
            className="flex-grow bg-gray-800 border-gray-600 text-text rounded-full py-2 px-4 focus:ring-2 focus:ring-primary focus:border-primary transition"
            disabled={isSending}
          />
          <button type="submit" className="bg-primary text-white rounded-full p-2 disabled:opacity-50" disabled={isSending || !input.trim()}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </form>
      </div>
    </>
  );
};

export default Chatbot;
