'use client';

import { useState } from 'react';
import Image from 'next/image';
import { trackEvent } from '@/lib/analytics';
import MessengerModal from '@/components/dashboard/MessengerModal';

const DOCTOR_PHOTO = 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80';

export default function NutritionistPage() {
  const [messengerOpen, setMessengerOpen] = useState(false);

  const handleBook = () => {
    trackEvent('consultation_clicked', { source: 'nutritionist_page' });
    setMessengerOpen(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 md:px-10 py-16 space-y-16">
      {/* Header */}
      <div>
        <span className="category-label mb-2 block">Персональный разбор</span>
        <h1 className="font-heading text-3xl md:text-4xl text-text">НУТРИЦИОЛОГ</h1>
        <p className="text-text-secondary text-sm mt-2 max-w-lg">
          Получи персональную консультацию с профессиональным нутрициологом
        </p>
      </div>

      {/* Nutritionist card */}
      <div className="border border-[#EEEEEE] bg-surface">
        <div className="flex flex-col sm:flex-row">
          {/* Photo */}
          <div className="sm:w-64 shrink-0">
            <div className="relative aspect-square sm:aspect-auto sm:h-full overflow-hidden bg-surface-alt">
              <Image
                src={DOCTOR_PHOTO}
                alt="Нутрициолог"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 256px"
                unoptimized
              />
            </div>
          </div>

          <div className="flex-1 p-6 md:p-8">
            <h2 className="font-heading text-2xl text-text mb-1">АННА ПЕТРОВА</h2>
            <p className="text-sm text-primary font-medium mb-4">
              Сертифицированный нутрициолог
            </p>
            <p className="text-sm text-text-secondary leading-relaxed mb-4">
              Более 8 лет опыта в области нутрициологии и восстановления ЖКТ.
              Специализация: программы детоксикации, восстановление микрофлоры,
              персональные протоколы питания.
            </p>

            <div className="flex flex-wrap gap-2">
              <span className="text-[10px] uppercase tracking-wider border border-primary/20 text-primary px-2.5 py-1">
                ЖКТ и микробиом
              </span>
              <span className="text-[10px] uppercase tracking-wider border border-primary/20 text-primary px-2.5 py-1">
                Детоксикация
              </span>
              <span className="text-[10px] uppercase tracking-wider border border-primary/20 text-primary px-2.5 py-1">
                Нутрицевтики
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Consultation offer */}
      <div className="bg-primary-light p-6 md:p-8 border border-primary/10">
        <span className="category-label mb-2 block">Бесплатно</span>
        <h3 className="font-heading text-2xl text-text mb-4">
          КОНСУЛЬТАЦИЯ — 30 МИНУТ
        </h3>
        <ul className="space-y-2.5 text-sm text-text-secondary mb-6">
          <li className="flex items-start gap-3">
            <span className="text-primary mt-0.5 shrink-0">&#10003;</span>
            Разбор твоих результатов тестирования
          </li>
          <li className="flex items-start gap-3">
            <span className="text-primary mt-0.5 shrink-0">&#10003;</span>
            Персональные рекомендации по питанию
          </li>
          <li className="flex items-start gap-3">
            <span className="text-primary mt-0.5 shrink-0">&#10003;</span>
            Ответы на все твои вопросы
          </li>
          <li className="flex items-start gap-3">
            <span className="text-primary mt-0.5 shrink-0">&#10003;</span>
            Подбор индивидуальной программы
          </li>
        </ul>

        <button
          onClick={handleBook}
          className="bg-accent text-white font-medium px-8 py-3.5 hover:opacity-90 transition-opacity cursor-pointer text-sm"
        >
          Записаться на консультацию &rarr;
        </button>
      </div>

      {/* Trust block */}
      <div className="border border-[#EEEEEE] bg-surface p-5">
        <p className="text-sm text-text-secondary italic">
          Нутрициолог уже видит твой профиль и результаты тестирования.
          Тебе не придётся повторять информацию — сразу перейдём к рекомендациям.
        </p>
      </div>

      {/* How it works */}
      <div className="border border-[#EEEEEE] bg-surface p-6 md:p-8">
        <h3 className="font-heading text-xl text-text mb-6">КАК ЭТО РАБОТАЕТ</h3>
        <div className="space-y-5">
          {[
            { step: 1, text: 'Выбери удобный мессенджер' },
            { step: 2, text: 'Нутрициолог свяжется в течение 24 часов' },
            { step: 3, text: '30-минутная консультация с разбором твоего профиля' },
            { step: 4, text: 'Получишь персональный план восстановления' },
          ].map((item) => (
            <div key={item.step} className="flex items-center gap-4">
              <div className="w-10 h-10 bg-primary text-white flex items-center justify-center font-heading text-xl shrink-0">
                {item.step}
              </div>
              <p className="text-sm text-text font-body">{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      <MessengerModal open={messengerOpen} onClose={() => setMessengerOpen(false)} />
    </div>
  );
}
