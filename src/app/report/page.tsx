'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { trackEvent } from '@/lib/analytics';
import { mockReport } from '@/lib/mock-data';
import GaugeChart from '@/components/report/GaugeChart';
import type { AIReport } from '@/lib/types';

const scoreCards = [
  { key: 'microbiome' as const, emoji: '🦠', label: 'Микрофлора' },
  { key: 'enzymes' as const, emoji: '⚗️', label: 'Ферменты' },
  { key: 'toxicLoad' as const, emoji: '🛡️', label: 'Токсическая нагрузка' },
];

function getScoreColor(score: number): string {
  if (score <= 3) return '#E74C3C';
  if (score <= 6) return '#F5A623';
  return '#2ECC71';
}

const benefits = [
  'Персональная программа восстановления',
  'Подборка продуктов под твои симптомы',
  'Пошаговый план действий',
  'Видеоуроки от нутрициолога',
  'Консультация специалиста',
];

export default function ReportPage() {
  const router = useRouter();
  const [report, setReport] = useState<AIReport | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('ai_report');
      if (saved) {
        setReport(JSON.parse(saved));
      } else {
        setReport(mockReport);
      }
    } catch {
      setReport(mockReport);
    }
    const t = setTimeout(() => setIsVisible(true), 200);
    return () => clearTimeout(t);
  }, []);

  const handleCTA = () => {
    trackEvent('blur_cta_clicked');
    router.push('/collect');
  };

  if (!report) {
    return (
      <div className="flex min-h-[100dvh] items-center justify-center bg-[#FBFBFB]">
        <div className="h-8 w-8 animate-spin rounded-full border-3 border-[#006B5B] border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-[#FBFBFB] pb-52 sm:pb-40">
      {/* Header — clean Coral Club style */}
      <div className="border-b border-[#EEEEEE] bg-white px-5 pb-6 pt-8">
        <div
          className={`mx-auto max-w-xl transition-all duration-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          <div className="mb-3 flex items-center gap-2 text-sm text-[#2ECC71]">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M8 0C3.58 0 0 3.58 0 8s3.58 8 8 8 8-3.58 8-8-3.58-8-8-8zm3.54 6.29l-4 4a.75.75 0 01-1.06 0l-2-2a.75.75 0 011.06-1.06L7 8.69l3.47-3.47a.75.75 0 011.06 1.06z"
                fill="currentColor"
              />
            </svg>
            <span className="font-medium">Анализ завершён</span>
          </div>
          <h1 className="font-heading text-3xl uppercase tracking-tight text-[#36424C] sm:text-4xl">
            Твой отчёт готов
          </h1>
        </div>
      </div>

      <div className="mx-auto max-w-xl px-5 pt-8">
        {/* Gauge — clean white card, no shadow */}
        <div
          className={`mb-6 border border-[#EEEEEE] bg-white p-6 transition-all delay-200 duration-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          <p className="mb-2 text-center text-[11px] font-medium uppercase tracking-[0.15em] text-[#8A949D]">
            Общее состояние ЖКТ
          </p>
          <GaugeChart score={report.overallScore} />
        </div>

        {/* Mini score cards — flat Coral Club style */}
        <div
          className={`mb-8 grid grid-cols-2 sm:grid-cols-3 gap-3 transition-all delay-300 duration-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          {scoreCards.map((card) => {
            const score = report.scores[card.key];
            return (
              <div
                key={card.key}
                className="relative flex flex-col items-center bg-white p-4 border border-[#EEEEEE]"
              >
                {/* Color accent line at top */}
                <div
                  className="absolute left-0 right-0 top-0 h-[3px]"
                  style={{ backgroundColor: getScoreColor(score) }}
                />
                <span className="mb-2 text-2xl">{card.emoji}</span>
                <span
                  className="font-heading text-2xl"
                  style={{ color: getScoreColor(score) }}
                >
                  {score}/10
                </span>
                <span className="mt-1 text-center text-[10px] uppercase tracking-wider text-[#8A949D]">
                  {card.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Report text (visible part) */}
        <div
          className={`mb-8 bg-white p-6 border border-[#EEEEEE] transition-all delay-400 duration-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          <h2 className="mb-4 font-heading text-xl uppercase text-[#36424C]">
            Результаты анализа
          </h2>
          <div className="space-y-4 text-[15px] leading-relaxed text-[#36424C]/80">
            {report.shortReportText.split('\n\n').map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* BLURRED SECTIONS */}
        <div className="relative">
          {/* Blur overlay */}
          <div className="absolute inset-0 z-10 bg-gradient-to-b from-white/40 via-white/70 to-white/90 backdrop-blur-[16px]" />
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none">
            <div className="bg-white border border-[#EEEEEE] px-6 py-4 text-center shadow-sm">
              <p className="font-heading text-xl text-[#36424C] mb-1 uppercase">Полный отчёт ждёт тебя</p>
              <p className="text-sm text-[#8A949D]">Оставь контакты, чтобы разблокировать</p>
            </div>
          </div>

          <div className="space-y-4 pb-4" aria-hidden="true">
            {/* Recovery program */}
            <div className="bg-white p-6 border border-[#EEEEEE]">
              <h2 className="mb-4 font-heading text-xl uppercase text-[#36424C]">
                Персональная программа восстановления
              </h2>
              <div className="space-y-3">
                {report.steps.map((s) => (
                  <div key={s.step} className="flex gap-3 bg-[#F0F0F0] p-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center bg-[#006B5B] font-heading text-sm text-white">
                      {s.step}
                    </div>
                    <div>
                      <p className="font-medium text-[#36424C]">{s.title}</p>
                      <p className="text-sm text-[#8A949D]">{s.description.slice(0, 80)}...</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended products */}
            <div className="bg-white p-6 border border-[#EEEEEE]">
              <h2 className="mb-4 font-heading text-xl uppercase text-[#36424C]">
                Рекомендованные продукты
              </h2>
              <div className="space-y-2">
                {['Coral-Mine', 'H-500', 'Коло-Вада Плюс'].map((name) => (
                  <div key={name} className="flex items-center gap-3 bg-[#F0F0F0] p-3">
                    <div className="h-10 w-10 bg-[#E8F5F1]" />
                    <div>
                      <p className="font-medium text-[#36424C]">{name}</p>
                      <p className="text-xs text-[#8A949D]">Подробнее в полном отчёте</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action plan */}
            <div className="bg-white p-6 border border-[#EEEEEE]">
              <h2 className="mb-3 font-heading text-xl uppercase text-[#36424C]">
                План действий
              </h2>
              <p className="text-sm text-[#8A949D]">
                Пошаговый план на 30 дней, адаптированный под твои симптомы и образ жизни...
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky CTA bar — Coral Club style */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#EEEEEE] bg-white/95 px-5 pb-[env(safe-area-inset-bottom)] backdrop-blur-lg">
        <div className="mx-auto max-w-xl py-4">
          {/* Progress bar mini */}
          <div className="mb-3 flex items-center gap-3">
            <div className="h-1.5 flex-1 overflow-hidden bg-[#F0F0F0]">
              <div
                className="h-full bg-[#006B5B] transition-all duration-1000"
                style={{ width: '97%' }}
              />
            </div>
            <span className="shrink-0 text-xs font-medium text-[#006B5B]">Осталось 3%</span>
          </div>

          {/* Benefits list */}
          <div className="mb-3 hidden sm:flex flex-wrap gap-x-4 gap-y-1">
            {benefits.slice(0, 3).map((b) => (
              <span key={b} className="flex items-center gap-1.5 text-xs text-[#8A949D]">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-[#2ECC71]">
                  <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {b}
              </span>
            ))}
          </div>

          <p className="mb-2 text-center text-xs font-medium text-[#2ECC71]">
            ✓ Ввод карты не требуется!
          </p>

          <button
            onClick={handleCTA}
            className="w-full cursor-pointer bg-[#F76759] px-6 py-4 text-base font-medium uppercase tracking-wide text-white transition-all duration-300 hover:bg-[#e55a4d] active:scale-[0.99]"
          >
            Получить полный отчёт — бесплатно →
          </button>
        </div>
      </div>
    </div>
  );
}
