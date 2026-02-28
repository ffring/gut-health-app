'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';

const quickChips = [
  'Что мне начать пить первым?',
  'Что такое Коло-Вада?',
  'Почему у меня вздутие?',
];

export default function ChatWidget() {
  const router = useRouter();

  const goToChat = () => router.push('/dashboard/chat');

  return (
    <div className="bg-surface border border-[#EEEEEE] p-5 md:p-6">
      <div className="flex items-start gap-4 mb-5">
        {/* Nutritionist avatar */}
        <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border border-[#EEEEEE]">
          <Image
            src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&q=80"
            alt="AI-нутрициолог"
            width={48}
            height={48}
            className="object-cover w-full h-full"
            unoptimized
          />
        </div>
        <div>
          <h3 className="font-body font-medium text-text text-base">AI-нутрициолог</h3>
          <p className="text-sm text-text-secondary mt-0.5">
            Спроси что угодно о здоровье ЖКТ и твоих рекомендациях.
          </p>
        </div>
      </div>

      {/* Mini chat preview */}
      <div className="bg-primary-light p-4 mb-5">
        <div className="flex gap-3">
          <div className="w-8 h-8 rounded-full overflow-hidden shrink-0">
            <Image
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&q=80"
              alt="AI"
              width={32}
              height={32}
              className="object-cover w-full h-full"
              unoptimized
            />
          </div>
          <div className="bg-surface px-4 py-3 text-sm text-text max-w-[85%]">
            Привет! Я твой AI-нутрициолог. Я уже изучил твой профиль и результаты. Готов ответить на любые вопросы!
          </div>
        </div>
      </div>

      {/* Quick chips — thin border, no fill */}
      <div className="flex flex-wrap gap-2 mb-5">
        {quickChips.map((chip) => (
          <button
            key={chip}
            onClick={goToChat}
            className="text-xs border border-[#EEEEEE] text-text-secondary px-3 py-1.5 hover:bg-primary-light hover:text-primary hover:border-primary/20 transition-colors cursor-pointer"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Input preview */}
      <div
        onClick={goToChat}
        className="flex items-center gap-3 bg-surface border border-[#EEEEEE] px-4 py-3 cursor-pointer hover:border-primary/30 transition-colors"
      >
        <span className="text-text-secondary text-sm flex-1">Задай вопрос...</span>
        <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
      </div>
    </div>
  );
}
