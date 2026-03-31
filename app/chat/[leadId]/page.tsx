'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  created_at: string;
};

export default function ChatPage() {
  const params = useParams();
  const leadId = params.leadId as string;

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingHistory, setIsLoadingHistory] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadMessages();
  }, [leadId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const loadMessages = async () => {
    try {
      const response = await fetch(`/api/intake?id=${leadId}`);
      const data = await response.json();

      if (data.messages) {
        setMessages(data.messages);
      }
    } catch (error) {
      console.error('Error loading messages:', error);
    } finally {
      setIsLoadingHistory(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessageContent = input;
    setInput('');
    setIsLoading(true);

    const tempUserMessage: Message = {
      id: `temp-${Date.now()}`,
      role: 'user',
      content: userMessageContent,
      created_at: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, tempUserMessage]);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          leadId,
          message: userMessageContent
        })
      });

      const data = await response.json();

      if (data.reply) {
        const assistantMessage: Message = {
          id: `temp-${Date.now()}-assistant`,
          role: 'assistant',
          content: data.reply,
          created_at: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        throw new Error('No reply received');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        id: `temp-${Date.now()}-error`,
        role: 'assistant',
        content: "Sorry, I'm having trouble responding right now. Please try again.",
        created_at: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoadingHistory) {
    return (
      <div className="min-h-screen bg-[#fafafa] flex items-center justify-center">
        <div className="w-10 h-10 border-[3px] border-black/5 border-t-black rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fafafa] mesh-gradient flex flex-col font-sans selection:bg-black selection:text-white">
      {/* Header */}
      <header className="glass border-b border-black/[0.03] sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <Link
              href="/"
              className="w-10 h-10 flex items-center justify-center rounded-xl border border-black/5 hover:border-black/10 hover:bg-white transition-all shadow-sm group"
              title="End session"
            >
              <svg className="w-5 h-5 text-black/40 group-hover:text-black transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <div>
              <h1 className="text-[14px] font-bold tracking-tight text-black flex items-center gap-2 uppercase italic">
                AI Intake
                <span className="inline-block px-2 py-0.5 rounded-full bg-black/5 text-[9px] font-bold tracking-widest not-italic">LIVE</span>
              </h1>
              <p className="text-[11px] font-bold text-black/30 uppercase tracking-widest mt-0.5">Session ID: {leadId.slice(0, 8)}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 px-3 py-1.5 rounded-full bg-white border border-black/5 shadow-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.4)]"></div>
            <span className="text-[10px] font-bold text-black/50 uppercase tracking-widest">Active session</span>
          </div>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-12 scroll-smooth">
        <div className="max-w-3xl mx-auto space-y-10">
          {messages.length === 0 ? (
            <div className="text-center py-20 animate-fade-in">
              <div className="w-20 h-20 bg-black/[0.02] rounded-3xl flex items-center justify-center mx-auto mb-8 border border-black/[0.03]">
                <svg className="w-10 h-10 text-black/10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="text-[17px] font-bold text-black/80 mb-2">Ready when you are</h3>
              <p className="text-[14px] font-medium text-black/30">Ask me anything about your intake process.</p>
            </div>
          ) : (
            messages.map((message, index) => (
              <div
                key={message.id}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className={`max-w-[85%] group ${
                  message.role === 'user'
                    ? 'bg-black text-white rounded-[2rem] rounded-tr-lg shadow-xl shadow-black/5'
                    : 'glass text-black rounded-[2rem] rounded-tl-lg shadow-xl shadow-black/[0.02]'
                } px-7 py-5 relative transition-transform hover:scale-[1.005]`}>
                  <p className="text-[14px] leading-[1.65] font-medium tracking-tight whitespace-pre-wrap">
                    {message.content}
                  </p>
                  <div className={`absolute top-0 ${message.role === 'user' ? '-right-12' : '-left-12'} opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center gap-2 pt-2 text-[10px] font-bold text-black/20 uppercase tracking-widest`}>
                     {new Date(message.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            ))
          )}

          {isLoading && (
            <div className="flex justify-start animate-fade-in">
              <div className="glass rounded-[2rem] rounded-tl-lg px-8 py-5 flex items-center gap-2">
                <div className="flex space-x-1.5">
                  <div className="w-1.5 h-1.5 bg-black/40 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-black/40 rounded-full animate-bounce delay-100"></div>
                  <div className="w-1.5 h-1.5 bg-black/40 rounded-full animate-bounce delay-200"></div>
                </div>
                <span className="text-[11px] font-bold text-black/30 uppercase tracking-[0.2em] ml-2">Thinking</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="px-6 py-10">
        <div className="max-w-3xl mx-auto relative">
          <div className="absolute -inset-4 bg-gradient-to-tr from-black/0 to-black/5 rounded-[3rem] blur-2xl -z-10"></div>
          
          <form onSubmit={handleSubmit} className="flex gap-4 p-2 bg-white rounded-[2rem] border border-black/5 shadow-2xl shadow-black/[0.03] transition-all focus-within:border-black/10 focus-within:shadow-black/[0.05]">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Send a message..."
              disabled={isLoading}
              className="flex-1 h-14 pl-6 bg-transparent text-[14px] text-black font-semibold placeholder:text-black/20 focus:outline-none disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="w-14 h-14 bg-black text-white flex items-center justify-center rounded-[1.5rem] hover:scale-105 active:scale-95 transition-all shadow-lg shadow-black/10 disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              {isLoading ? (
                <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                <svg className="w-6 h-6 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              )}
            </button>
          </form>
          <p className="text-center mt-6 text-[11px] font-bold text-black/20 uppercase tracking-[0.2em] animate-fade-in delay-300">
            End-to-end encrypted intake session
          </p>
        </div>
      </div>
    </div>
  );
}
