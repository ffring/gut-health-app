'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { trackEvent } from '@/lib/analytics';
import { mockReport } from '@/lib/mock-data';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const quickChips = [
  'С чего начать?',
  'Что такое Коло-Вада?',
  'Почему у меня вздутие?',
  'Какие продукты пить вместе?',
  'Что мне начать пить первым?',
];

const cannedResponses = [
  `Отличный вопрос! Исходя из твоих результатов, я рекомендую начать с первого шага — **Гидратация**. Coral-Mine поможет минерализовать воду и восстановить pH-баланс. Это основа, без которой остальные шаги будут менее эффективны.\n\nПей 1.5-2 литра минерализованной воды в день, и через неделю ты заметишь первые улучшения.`,

  `**Коло-Вада Плюс** — это 14-дневная программа комплексного очищения организма. Она состоит из 3 этапов:\n\n1. **Подготовка (7 дней)** — мягкая подготовка организма\n2. **Очищение (4 дня)** — основной этап детокса\n3. **Восстановление (3 дня)** — заселение полезной микрофлорой\n\nПрограмма мягкая и безопасная. Большинство людей проходят её без каких-либо неудобств.`,

  `Вздутие после еды — один из самых частых признаков дисбаланса микрофлоры. Когда в кишечнике преобладают «плохие» бактерии, они ферментируют пищу с выделением газов.\n\nПо твоим результатам, индекс микрофлоры — ${mockReport.scores.microbiome}/10. Это говорит о необходимости восстановления. **Супер Флора** с 10 млрд полезных бактерий поможет решить эту проблему.`,

  `Хороший вопрос о совместимости! Вот оптимальная схема:\n\n- **Утро натощак:** Coral-Mine (растворить в стакане воды)\n- **Перед едой:** Ассимилятор (за 15-20 минут)\n- **После еды:** H-500\n- **Перед сном:** Супер Флора\n\nОмега 3/60 можно принимать с любым приёмом пищи.`,

  `Начни с **Coral-Mine** — это фундамент всей программы. Без нормальной гидратации остальные продукты просто не усвоятся как следует.\n\nТвой текущий индекс гидратации — ${mockReport.scores.hydration}/10. Первую неделю пей минерализованную воду, а затем подключай следующий шаг.`,
];

const DOCTOR_PHOTO = 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&q=80';

export default function ChatPage() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [userName, setUserName] = useState('');
  const [responseIdx, setResponseIdx] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem('gut_health_lead') || localStorage.getItem('gut_health_lead');
      if (stored) {
        const lead = JSON.parse(stored);
        if (lead.name) setUserName(lead.name);
      }
    } catch {
      // ignore
    }
  }, []);

  // Initial greeting
  useEffect(() => {
    const initialMessage: Message = {
      id: 'initial',
      role: 'assistant',
      content: `Привет${userName ? ', ' + userName : ''}!\n\nЯ твой персональный AI-нутрициолог. Я уже изучил результаты твоего тестирования (общий балл: ${mockReport.overallScore}/10) и готов помочь разобраться с рекомендациями.\n\nМожешь спросить меня о чём угодно — от продуктов до режима питания.`,
      timestamp: new Date(),
    };
    setMessages([initialMessage]);
  }, [userName]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    trackEvent('chat_message_sent', { message: text.substring(0, 50) });

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: cannedResponses[responseIdx % cannedResponses.length],
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMsg]);
      setResponseIdx((prev) => prev + 1);
      setIsTyping(false);
    }, 1200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="flex flex-col h-[calc(100dvh-64px)] pb-20 md:pb-0 md:h-screen max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-surface border-b border-[#EEEEEE] px-4 py-3 flex items-center gap-3 shrink-0">
        <button
          onClick={() => router.push('/dashboard')}
          className="md:hidden w-8 h-8 flex items-center justify-center cursor-pointer text-text-secondary hover:text-text"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div className="w-10 h-10 rounded-full overflow-hidden border border-[#EEEEEE] shrink-0">
          <Image
            src={DOCTOR_PHOTO}
            alt="AI-нутрициолог"
            width={40}
            height={40}
            className="object-cover w-full h-full"
            unoptimized
          />
        </div>
        <div>
          <h2 className="font-body font-medium text-text text-sm">AI-нутрициолог</h2>
          <p className="text-xs text-primary flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-primary rounded-full inline-block" />
            Онлайн
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-bg">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.role === 'assistant' && (
              <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 mt-1 border border-[#EEEEEE]">
                <Image
                  src={DOCTOR_PHOTO}
                  alt="AI"
                  width={32}
                  height={32}
                  className="object-cover w-full h-full"
                  unoptimized
                />
              </div>
            )}
            <div
              className={`max-w-[80%] px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                msg.role === 'user'
                  ? 'bg-primary text-white'
                  : 'bg-surface border border-[#EEEEEE] text-text'
              }`}
            >
              {msg.content.split(/(\*\*[^*]+\*\*)/).map((part, i) => {
                if (part.startsWith('**') && part.endsWith('**')) {
                  return <strong key={i}>{part.slice(2, -2)}</strong>;
                }
                return <span key={i}>{part}</span>;
              })}
            </div>
            {msg.role === 'user' && (
              <div className="w-8 h-8 rounded-full bg-surface-alt flex items-center justify-center text-sm shrink-0 mt-1 border border-[#EEEEEE]">
                <svg className="w-4 h-4 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-2 items-start">
            <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 border border-[#EEEEEE]">
              <Image
                src={DOCTOR_PHOTO}
                alt="AI"
                width={32}
                height={32}
                className="object-cover w-full h-full"
                unoptimized
              />
            </div>
            <div className="bg-surface border border-[#EEEEEE] px-4 py-3">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-text-secondary/40 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-text-secondary/40 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-text-secondary/40 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick chips */}
      {messages.length <= 1 && (
        <div className="px-4 pb-2 flex flex-wrap gap-2 bg-bg">
          {quickChips.map((chip) => (
            <button
              key={chip}
              onClick={() => sendMessage(chip)}
              className="text-xs border border-[#EEEEEE] text-text-secondary px-3 py-1.5 hover:bg-primary-light hover:text-primary hover:border-primary/20 transition-colors cursor-pointer"
            >
              {chip}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className="shrink-0 bg-surface border-t border-[#EEEEEE] px-4 py-3 flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Задай вопрос..."
          className="flex-1 bg-surface border border-[#EEEEEE] px-4 py-3 text-sm text-text placeholder:text-text-secondary focus:outline-none focus:border-primary/40 transition-colors"
          disabled={isTyping}
        />
        <button
          type="submit"
          disabled={!input.trim() || isTyping}
          className="w-11 h-11 bg-primary text-white flex items-center justify-center shrink-0 disabled:opacity-40 cursor-pointer hover:opacity-90 transition-opacity"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </button>
      </form>
    </div>
  );
}
