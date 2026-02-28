'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { saveRefFromUrl } from '@/lib/ref';
import { trackEvent } from '@/lib/analytics';

const chips = [
  { emoji: '😴', text: 'Просыпаешься уже уставшей' },
  { emoji: '🎈', text: 'Вздутие после еды — «привычное дело»' },
  { emoji: '😤', text: 'Кожа бесит — высыпания, тусклость' },
  { emoji: '⚖️', text: 'Вес стоит, хотя ешь мало' },
];

const TARGET_COUNT = 12847;
const COUNTER_DURATION = 2000;

export default function WelcomePage() {
  const router = useRouter();
  const [counter, setCounter] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    saveRefFromUrl();
    const t = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / COUNTER_DURATION, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounter(Math.floor(eased * TARGET_COUNT));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, []);

  const handleStart = () => {
    trackEvent('quiz_started');
    router.push('/quiz');
  };

  return (
    <div className="relative min-h-[100dvh] overflow-hidden bg-[#FBFBFB]">
      {/* Hero image section */}
      <div className="relative h-[45vh] min-h-[320px] w-full overflow-hidden sm:h-[50vh]">
        <img
          src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80"
          srcSet="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&q=70 400w, https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=75 800w, https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1400&q=80 1400w"
          sizes="100vw"
          alt="Здоровое питание"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[#FBFBFB]" />
        {/* Badge on image */}
        <div className="absolute left-1/2 top-6 -translate-x-1/2">
          <div className="flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-[#006B5B] backdrop-blur-sm">
            <span className="inline-block h-2 w-2 rounded-full bg-[#2ECC71] animate-pulse" />
            AI-ДИАГНОСТИКА ЖКТ
          </div>
        </div>
      </div>

      {/* Content */}
      <div
        className={`relative z-10 mx-auto -mt-16 max-w-2xl px-5 pb-12 text-center transition-all duration-700 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        {/* Heading */}
        <h1 className="mb-4 font-heading text-4xl uppercase leading-[1.1] tracking-tight text-[#36424C] sm:text-5xl md:text-6xl">
          Узнай, что на самом деле происходит{' '}
          <span className="text-[#006B5B]">с твоим ЖКТ</span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mb-10 max-w-md text-base text-[#8A949D] sm:text-lg">
          Бесплатная AI-диагностика за 2 минуты.
          <br />
          Персональный отчёт + план восстановления.
        </p>

        {/* Chips — Coral Club style, flat, no shadows */}
        <div className="mb-10 w-full">
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.15em] text-[#8A949D]">
            Для кого
          </p>
          <div className="relative">
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-8 bg-gradient-to-l from-[#FBFBFB] to-transparent sm:hidden" />
            <div className="flex gap-3 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-3 sm:overflow-visible sm:pb-0">
              {chips.map((chip, i) => (
                <div
                  key={i}
                  className="flex shrink-0 items-center gap-3 bg-white px-5 py-3.5 text-sm text-[#36424C] transition-colors duration-200 hover:bg-[#F0F0F0] sm:shrink"
                >
                  <span className="text-lg">{chip.emoji}</span>
                  <span className="whitespace-nowrap sm:whitespace-normal">{chip.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Social proof */}
        <div ref={counterRef} className="mb-8 flex items-center justify-center gap-3 text-sm text-[#8A949D]">
          <div className="flex -space-x-1.5">
            {[
              'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=60&q=80',
              'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=60&q=80',
              'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=60&q=80',
            ].map((src, i) => (
              <img
                key={i}
                src={src}
                alt=""
                className="h-7 w-7 rounded-full border-2 border-white object-cover"
              />
            ))}
            <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#E8F5F1] text-[10px] font-medium text-[#006B5B]">
              +12k
            </span>
          </div>
          <span>
            <strong className="font-medium text-[#36424C]">
              {counter.toLocaleString('ru-RU')}
            </strong>{' '}
            человек уже прошли диагностику
          </span>
        </div>

        {/* CTA — Coral accent */}
        <button
          onClick={handleStart}
          className="group relative mb-5 w-full cursor-pointer bg-[#F76759] px-10 py-4 text-base font-medium uppercase tracking-wide text-white transition-all duration-300 hover:bg-[#e55a4d] active:scale-[0.98] sm:max-w-sm sm:w-auto"
        >
          НАЧАТЬ ДИАГНОСТИКУ
        </button>

        <p className="text-xs text-[#8A949D]">
          Бесплатно · 2 минуты · Результат сразу
        </p>
      </div>

      {/* Bottom decorative strip */}
      <div className="h-1 w-full bg-gradient-to-r from-[#006B5B] via-[#2ECC71] to-[#006B5B]" />
    </div>
  );
}
