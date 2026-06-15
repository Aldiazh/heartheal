'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Bot, ArrowLeft, Trash2, Info } from 'lucide-react';
import Link from 'next/link';
import { ChatMessage } from '@/types';

const WELCOME_MESSAGE: ChatMessage = {
  role: 'assistant',
  content: 'Hai! 👋 Aku HeartHeal Buddy, teman curhatmu. Aku di sini untuk mendengarkan dan mendampingimu. Mau cerita apa hari ini?',
  timestamp: new Date().toISOString(),
};

const CRISIS_RESPONSE = `Saya peduli denganmu. Kondisimu serious dan perlu bantuan profesional sekarang juga.

Hubungi segera:
- 📞 Sambas: (0274) 514 7646
- 📱 Jangan Bunuh Diri: +62 812 81 144 144
- 🏥 Atau pergi ke IGD terdekat

Aku tetap di sini untuk support, tapi professional yang bisa help dengan lebih baik.`;

const CRISIS_KEYWORDS = [
  'ingin bunuh diri', 'mau harm diri', 'tidak kuat lagi', 'ingin mati',
  'akhiri hidup', 'self harm', 'cutting', 'mengakhiri', 'bunuh diri',
  'lelah hidup', 'tidak ingin hidup',
];

function isCrisisMessage(message: string): boolean {
  const lower = message.toLowerCase();
  return CRISIS_KEYWORDS.some(keyword => lower.includes(keyword));
}

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage: ChatMessage = {
      role: 'user',
      content: input.trim(),
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    if (isCrisisMessage(input)) {
      setTimeout(() => {
        const crisisMessage: ChatMessage = {
          role: 'assistant',
          content: CRISIS_RESPONSE,
          timestamp: new Date().toISOString(),
        };
        setMessages(prev => [...prev, crisisMessage]);
        setIsTyping(false);
      }, 1000);
      return;
    }

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMessage].map(m => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await res.json();

      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: data.content || 'Maaf, ada gangguan. Coba lagi ya.',
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch {
      const errorMessage: ChatMessage = {
        role: 'assistant',
        content: 'Hmm, ada masalah koneksi. Coba lagi ya! Sementara, coba teknik napas 4-7-8: tarik napas 4 detik, tahan 7 detik, buang 8 detik.',
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const clearChat = () => {
    setMessages([WELCOME_MESSAGE]);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-2rem)] md:h-[calc(100vh-4rem)]">
      <div className="flex items-center justify-between bg-white dark:bg-gray-800 rounded-t-2xl shadow-sm px-4 py-3 border-b border-gray-100 dark:border-gray-700">
        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-teal-400 rounded-full flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-semibold text-gray-800 dark:text-gray-100">HeartHeal Buddy</h2>
              <p className="text-xs text-green-500">Online</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={clearChat}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:text-gray-300 dark:hover:bg-gray-700 rounded-lg transition"
            title="Hapus chat"
          >
            <Trash2 className="w-5 h-5" />
          </button>
          <Link
            href="#info"
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:text-gray-300 dark:hover:bg-gray-700 rounded-lg transition"
          >
            <Info className="w-5 h-5" />
          </Link>
        </div>
      </div>

      <div className="bg-amber-50 dark:bg-amber-950/50 border-b border-amber-100 dark:border-amber-900 px-4 py-2">
        <p className="text-xs text-amber-700 dark:text-amber-400 text-center">
          ⚠️ AI ini bukan psikolog. Untuk bantuan profesional, hubungi hotline.
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-primary-50/30 to-white dark:from-gray-900 dark:to-gray-900">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                message.role === 'user'
                  ? 'bg-primary-500 text-white rounded-br-md'
                  : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 shadow-sm rounded-bl-md'
              }`}
            >
              <div className="flex items-start gap-2">
                {message.role === 'assistant' && (
                  <div className="w-6 h-6 bg-gradient-to-br from-primary-400 to-teal-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Bot className="w-3 h-3 text-white" />
                  </div>
                )}
                <div className="whitespace-pre-wrap text-sm leading-relaxed">
                  {message.content}
                </div>
              </div>
              <p className={`text-xs mt-1 ${message.role === 'user' ? 'text-primary-100' : 'text-gray-400 dark:text-gray-500'}`}>
                {new Date(message.timestamp).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white dark:bg-gray-800 rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-gradient-to-br from-primary-400 to-teal-400 rounded-full flex items-center justify-center">
                  <Bot className="w-3 h-3 text-white" />
                </div>
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-b-2xl shadow-sm px-4 py-3 border-t border-gray-100 dark:border-gray-700">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ketik pesanmu..."
            className="flex-1 px-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-xl border-0 focus:ring-2 focus:ring-primary-100 dark:focus:ring-primary-800 outline-none text-sm text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
            disabled={isTyping}
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            className="w-12 h-12 bg-primary-500 text-white rounded-xl flex items-center justify-center hover:bg-primary-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
}
