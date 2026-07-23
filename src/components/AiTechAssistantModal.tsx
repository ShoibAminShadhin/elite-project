import React, { useState } from 'react';
import {
  X,
  Sparkles,
  Send,
  Bot,
  User,
  ShieldCheck,
  Zap,
  ArrowRight
} from 'lucide-react';
import { Product } from '../types';

interface AiTechAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  contextProduct?: Product | null;
}

interface ChatMessage {
  sender: 'user' | 'assistant';
  text: string;
}

export const AiTechAssistantModal: React.FC<AiTechAssistantModalProps> = ({
  isOpen,
  onClose,
  contextProduct,
}) => {
  if (!isOpen) return null;

  const [inputQuery, setInputQuery] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'assistant',
      text: contextProduct
        ? `Hello! I am your Elite Tech AI Advisor. Asking about the ${contextProduct.name} (৳${contextProduct.price.toLocaleString()})? I can compare its specs, explain battery life, or suggest alternatives!`
        : "Welcome to Elite Tech from Dazzle! I'm your AI Gadget Expert. Ask me to compare smartphones, suggest laptops for your budget, or check Dazzle warranty policies."
    }
  ]);
  const [loading, setLoading] = useState(false);

  const samplePrompts = [
    'iPhone 16 Pro Max vs Samsung S25 Ultra',
    'Best laptop under ৳400,000 for coding',
    'Best ANC headphones under ৳40,000',
    'Dazzle warranty & 4-hour delivery details'
  ];

  const handleSendMessage = async (queryText?: string) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = { sender: 'user', text: textToSend };
    setMessages(prev => [...prev, userMsg]);
    if (!queryText) setInputQuery('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userQuery: textToSend,
          contextProduct,
        }),
      });

      const data = await res.json();
      setLoading(false);

      if (data.success && data.answer) {
        setMessages(prev => [...prev, { sender: 'assistant', text: data.answer }]);
      } else {
        setMessages(prev => [
          ...prev,
          {
            sender: 'assistant',
            text: data.fallbackAnswer || 'Elite Tech offers 100% genuine gadgets with official warranty and express delivery across Bangladesh. Please browse our product catalog!'
          }
        ]);
      }
    } catch (err) {
      setLoading(false);
      setMessages(prev => [
        ...prev,
        {
          sender: 'assistant',
          text: 'Elite Tech offers 100% authentic devices with official replacement warranty. Please feel free to ask about any product specs or prices in BDT.'
        }
      ]);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white border border-gray-200 rounded-3xl shadow-2xl overflow-hidden my-6 h-[85vh] flex flex-col justify-between text-gray-900">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-600 text-white shadow-sm flex items-center justify-center">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-base text-gray-900 font-sans flex items-center gap-1.5">
                Elite Tech AI Advisor <Sparkles className="w-4 h-4 text-blue-600 animate-pulse" />
              </h2>
              <span className="text-[11px] text-gray-500 font-medium">Powered by Gemini • Gadget Specs Assistant</span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-gray-500 hover:text-gray-900 rounded-full bg-gray-200/80 hover:bg-gray-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Stream Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex gap-3 ${
                msg.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.sender === 'assistant' && (
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[82%] p-3.5 rounded-2xl text-xs sm:text-sm whitespace-pre-line leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-blue-600 text-white font-medium rounded-tr-none shadow-sm'
                    : 'bg-gray-50 text-gray-800 border border-gray-200 rounded-tl-none'
                }`}
              >
                {msg.text}
              </div>

              {msg.sender === 'user' && (
                <div className="w-8 h-8 rounded-xl bg-gray-900 text-white flex items-center justify-center shrink-0">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex gap-3 items-center text-xs text-blue-600 font-semibold bg-blue-50 p-3 rounded-2xl border border-blue-100 w-fit">
              <Sparkles className="w-4 h-4 animate-spin text-blue-600" />
              <span>Analyzing gadget specs & Elite Tech inventory...</span>
            </div>
          )}
        </div>

        {/* Quick Suggestion Chips & Input Form */}
        <div className="p-4 bg-gray-50 border-t border-gray-200 space-y-3">
          {messages.length < 3 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              {samplePrompts.map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => handleSendMessage(prompt)}
                  className="bg-white hover:bg-gray-100 text-gray-700 hover:text-blue-600 border border-gray-200 px-3 py-1.5 rounded-full text-[11px] shrink-0 font-medium transition-colors shadow-sm"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              placeholder="Ask about phone specs, laptop comparison, or delivery in Dhaka..."
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              className="flex-1 bg-white text-gray-900 placeholder-gray-400 text-xs sm:text-sm rounded-xl px-4 py-3 border border-gray-200 focus:outline-none focus:border-blue-600 font-medium"
            />

            <button
              type="submit"
              disabled={loading || !inputQuery.trim()}
              className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full transition-all shadow-sm shrink-0 disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};
