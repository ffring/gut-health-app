'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { mockReport, mockProducts, mockLessons } from '@/lib/mock-data';
import { trackEvent } from '@/lib/analytics';
import GaugeChart from '@/components/report/GaugeChart';
import ScoreCard from '@/components/dashboard/ScoreCard';
import StepTimeline from '@/components/dashboard/StepTimeline';
import ChatWidget from '@/components/dashboard/ChatWidget';
import LessonCard from '@/components/dashboard/LessonCard';
import MessengerModal from '@/components/dashboard/MessengerModal';

export default function DashboardPage() {
  const router = useRouter();
  const [userName, setUserName] = useState('');
  const [messengerOpen, setMessengerOpen] = useState(false);

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem('gut_health_lead') || sessionStorage.getItem('lead_data');
      if (stored) {
        const lead = JSON.parse(stored);
        if (lead.name) setUserName(lead.name);
      }
    } catch {
      // ignore
    }
  }, []);

  const report = mockReport;
  const products = mockProducts;
  const todayLesson = mockLessons[0];

  return (
    <div className="max-w-5xl mx-auto">
      {/* ─── HERO SECTION ─── */}
      <section className="relative w-full h-[320px] md:h-[400px] overflow-hidden bg-surface-alt">
        <Image
          src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1200&q=80"
          alt="Здоровое питание"
          fill
          className="object-cover"
          sizes="100vw"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

        <div className="relative z-10 h-full flex flex-col justify-end p-6 md:p-10">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white leading-none mb-2">
            ПРИВЕТ, {(userName || 'ДРУГ').toUpperCase()}!
          </h1>
          <p className="text-white/70 text-sm md:text-base max-w-md mb-4">
            Вот твои персональные рекомендации по здоровью ЖКТ
          </p>

          {/* Score badge overlaid */}
          <div className="absolute top-6 right-6 md:top-10 md:right-10 bg-white/95 backdrop-blur-sm p-4 flex flex-col items-center min-w-[100px]">
            <span className="font-heading text-4xl md:text-5xl text-text leading-none">
              {report.overallScore}
            </span>
            <span className="text-xs text-text-secondary mt-1">/10 баллов</span>
          </div>
        </div>
      </section>

      {/* ─── SECTION: ТВОЙ СКОРИНГ ─── */}
      <section className="px-6 md:px-10 py-16">
        <h2 className="font-heading text-3xl md:text-4xl text-text mb-8">
          ТВОЙ СКОРИНГ
        </h2>

        {/* Gauge centered */}
        <div className="flex justify-center mb-10">
          <GaugeChart score={report.overallScore} size={220} />
        </div>

        {/* Score cards row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          <ScoreCard icon="🦠" label="Микрофлора" score={report.scores.microbiome} />
          <ScoreCard icon="⚡" label="Ферменты" score={report.scores.enzymes} />
          <ScoreCard icon="☣️" label="Токсическая нагрузка" score={report.scores.toxicLoad} />
          <ScoreCard icon="💧" label="Гидратация" score={report.scores.hydration} />
          <ScoreCard icon="🛡️" label="Иммунная нагрузка" score={report.scores.immuneLoad} />
        </div>
      </section>

      {/* ─── SECTION: ПЕРСОНАЛЬНЫЙ ОТЧЁТ ─── */}
      <section className="px-6 md:px-10 py-16 border-t border-[#EEEEEE]">
        <h2 className="font-heading text-3xl md:text-4xl text-text mb-8">
          ПЕРСОНАЛЬНЫЙ ОТЧЁТ
        </h2>

        <div className="flex flex-col md:flex-row gap-8 md:gap-12">
          {/* Report text */}
          <div className="flex-1 max-w-3xl">
            <div className="space-y-4">
              {report.reportText.split('\n\n').map((paragraph, idx) => (
                <p key={idx} className="text-text-secondary text-sm leading-relaxed font-body">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Disclaimer */}
            <div className="mt-8 border-t border-[#EEEEEE] pt-4">
              <p className="text-xs text-text-secondary/70 italic">
                Отчёт носит информационный характер и не является медицинским диагнозом.
                При наличии жалоб обратитесь к врачу.
              </p>
            </div>
          </div>

          {/* Side photo */}
          <div className="hidden md:block md:w-72 shrink-0">
            <div className="relative aspect-[3/4] overflow-hidden bg-surface-alt">
              <Image
                src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&q=80"
                alt="Wellness"
                fill
                className="object-cover"
                sizes="288px"
                unoptimized
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION: ПРОГРАММА ВОССТАНОВЛЕНИЯ ─── */}
      <section id="recovery-program" className="px-6 md:px-10 py-16 border-t border-[#EEEEEE]">
        <span className="category-label mb-2 block">4 шага к здоровому ЖКТ</span>
        <h2 className="font-heading text-3xl md:text-4xl text-text mb-10">
          ПРОГРАММА ВОССТАНОВЛЕНИЯ
        </h2>
        <StepTimeline steps={report.steps} products={products} />
      </section>

      {/* ─── SECTION: AI-НУТРИЦИОЛОГ ─── */}
      <section className="px-6 md:px-10 py-16 border-t border-[#EEEEEE]">
        {/* Promo banner */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-10 mb-8">
          <div className="md:w-1/3 shrink-0">
            <div className="relative aspect-[3/4] overflow-hidden bg-surface-alt">
              <Image
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80"
                alt="AI-нутрициолог"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 300px"
                unoptimized
              />
            </div>
          </div>
          <div className="flex-1 flex flex-col justify-center">
            <span className="category-label mb-2 block">Персональный помощник</span>
            <h2 className="font-heading text-3xl md:text-4xl text-text mb-3">
              AI-НУТРИЦИОЛОГ
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed max-w-lg mb-6">
              Обсуди свои рекомендации с AI-нутрициологом. Он уже изучил твои результаты
              и готов ответить на любые вопросы о здоровье ЖКТ, продуктах и режиме питания.
            </p>
            <button
              onClick={() => router.push('/dashboard/chat')}
              className="bg-primary text-white font-medium px-6 py-3 hover:opacity-90 transition-opacity cursor-pointer w-fit text-sm"
            >
              Начать диалог &rarr;
            </button>
          </div>
        </div>

        {/* Chat widget */}
        <ChatWidget />
      </section>

      {/* ─── SECTION: УРОК ДНЯ ─── */}
      {todayLesson && (
        <section className="px-6 md:px-10 py-16 border-t border-[#EEEEEE]">
          <span className="category-label mb-2 block">Образование</span>
          <h2 className="font-heading text-3xl md:text-4xl text-text mb-8">
            УРОК ДНЯ
          </h2>
          <LessonCard lesson={todayLesson} variant="featured" index={0} />
        </section>
      )}

      {/* ─── SECTION: ЗАПИСАТЬСЯ К НУТРИЦИОЛОГУ ─── */}
      <section className="px-6 md:px-10 py-16 border-t border-[#EEEEEE]">
        <div className="flex flex-col md:flex-row gap-8 md:gap-10 items-center">
          {/* Doctor photo */}
          <div className="md:w-1/3 shrink-0">
            <div className="relative aspect-square overflow-hidden bg-surface-alt">
              <Image
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80"
                alt="Нутрициолог"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 300px"
                unoptimized
              />
            </div>
          </div>

          {/* Text + CTA */}
          <div className="flex-1">
            <span className="category-label mb-2 block">Персональный разбор</span>
            <h2 className="font-heading text-3xl md:text-4xl text-text mb-3">
              ЗАПИСАТЬСЯ К НУТРИЦИОЛОГУ
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed max-w-lg mb-2">
              30 минут, в мессенджере, бесплатно. Нутрициолог уже видит твой профиль
              и результаты тестирования.
            </p>
            <ul className="space-y-1.5 text-sm text-text-secondary mb-6">
              <li className="flex items-center gap-2">
                <span className="text-primary">&#10003;</span>
                Разбор результатов тестирования
              </li>
              <li className="flex items-center gap-2">
                <span className="text-primary">&#10003;</span>
                Персональные рекомендации по питанию
              </li>
              <li className="flex items-center gap-2">
                <span className="text-primary">&#10003;</span>
                Подбор индивидуальной программы
              </li>
            </ul>
            <button
              onClick={() => setMessengerOpen(true)}
              className="bg-accent text-white font-medium px-8 py-3.5 hover:opacity-90 transition-opacity cursor-pointer text-sm"
            >
              Записаться на разбор &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* ─── SECTION: ЗАКРЫТЫЙ КЛУБ ─── */}
      <section className="relative overflow-hidden h-[300px] md:h-[360px]">
        <Image
          src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=1200&q=80"
          alt="Закрытый клуб здоровья"
          fill
          className="object-cover"
          sizes="100vw"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/40" />

        <div className="relative z-10 h-full flex flex-col justify-center p-6 md:p-10 max-w-xl">
          <span className="text-white/60 text-[11px] uppercase tracking-widest mb-2">Сообщество</span>
          <h2 className="font-heading text-3xl md:text-4xl text-white mb-3">
            ЗАКРЫТЫЙ КЛУБ ЗДОРОВЬЯ
          </h2>
          <p className="text-white/70 text-sm leading-relaxed mb-6">
            Присоединяйся к сообществу единомышленников. Эксклюзивные материалы,
            рецепты, поддержка и мотивация каждый день.
          </p>
          <a
            href="https://t.me/wellness_club"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('telegram_club_clicked')}
            className="bg-white text-primary font-medium px-8 py-3.5 hover:opacity-90 transition-opacity w-fit text-sm"
          >
            Вступить в клуб &rarr;
          </a>
        </div>
      </section>

      {/* Spacer for mobile nav */}
      <div className="h-8" />

      {/* Messenger Modal */}
      <MessengerModal open={messengerOpen} onClose={() => setMessengerOpen(false)} />
    </div>
  );
}
