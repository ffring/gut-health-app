'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { trackEvent } from '@/lib/analytics';

const TOTAL_STEPS = 4;

const valueProps = [
  { icon: '📊', text: 'Полный AI-отчёт о состоянии ЖКТ' },
  { icon: '🎯', text: 'Персональная программа восстановления' },
  { icon: '🎥', text: 'Доступ к видеоурокам' },
  { icon: '👩‍⚕️', text: 'Консультация нутрициолога' },
];

function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export default function CollectPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showDone, setShowDone] = useState(false);
  const [direction, setDirection] = useState<'forward' | 'back'>('forward');
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input on step change
  useEffect(() => {
    const t = setTimeout(() => {
      inputRef.current?.focus();
    }, 400);
    return () => clearTimeout(t);
  }, [step]);

  const canProceed = () => {
    switch (step) {
      case 1:
        return name.trim().length >= 3;
      case 2:
        return phone.replace(/\D/g, '').length >= 11;
      case 3:
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
      case 4:
        return birthDate.length > 0;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (!canProceed()) return;
    if (step < TOTAL_STEPS) {
      setDirection('forward');
      setStep(step + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setDirection('back');
      setStep(step - 1);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && canProceed()) {
      handleNext();
    }
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    const leadId = generateUUID();

    const leadData = {
      name,
      phone,
      email,
      birthDate,
      leadId,
    };

    const leadJson = JSON.stringify({ name, phone, email, birthDate, leadId });
    sessionStorage.setItem('gut_health_lead', leadJson);
    localStorage.setItem('gut_health_lead', leadJson);

    trackEvent('lead_registered', {
      lead_id: leadId,
      has_phone: !!phone,
      has_email: !!email,
    });

    setShowDone(true);

    setTimeout(() => {
      router.push(`/dashboard?lead_id=${leadId}`);
    }, 1500);
  };

  const progress = (step / TOTAL_STEPS) * 100;

  const animClass =
    direction === 'forward' ? 'animate-slide-in-right' : 'animate-slide-in-left';

  if (showDone) {
    return (
      <div className="flex min-h-[100dvh] flex-col items-center justify-center bg-[#FBFBFB] px-6">
        <div className="animate-fade-in flex flex-col items-center text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#006B5B]/10">
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              className="text-[#006B5B]"
            >
              <path
                d="M5 13l4 4L19 7"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h2 className="font-heading mb-2 text-3xl tracking-tight text-[#36424C] uppercase">
            Готово!
          </h2>
          <p className="text-[#8A949D]">Открываем твой полный отчёт...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-[100dvh] flex-col bg-[#FBFBFB]">
      {/* Progress bar */}
      <div className="h-1.5 w-full bg-[#EEEEEE]">
        <div
          className="h-full bg-[#006B5B] transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Navigation */}
      <div className="flex items-center px-4 py-3">
        <button
          onClick={handleBack}
          disabled={step === 1}
          className="flex h-11 w-11 items-center justify-center rounded-lg text-[#8A949D] transition-all duration-300 hover:bg-[#EEEEEE] disabled:opacity-0"
          aria-label="Назад"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M12.5 15L7.5 10L12.5 5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <span className="ml-auto text-sm font-medium text-[#8A949D] tracking-wider uppercase">
          Шаг {step} из {TOTAL_STEPS}
        </span>
      </div>

      {/* Main content area */}
      <div className="flex flex-1 flex-col lg:flex-row">
        {/* Form */}
        <div className="flex flex-1 flex-col items-center justify-center px-6 pb-8 pt-4 lg:px-12">
          <div key={step} className={`w-full max-w-md ${animClass}`}>
            {/* Step 1: Name */}
            {step === 1 && (
              <div>
                <h2 className="font-heading mb-2 text-3xl tracking-tight text-[#36424C] uppercase sm:text-4xl">
                  Как тебя зовут?
                </h2>
                <p className="mb-8 text-sm text-[#8A949D]">
                  Чтобы обращаться к тебе по имени в отчёте
                </p>
                <input
                  ref={inputRef}
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Имя"
                  autoComplete="given-name"
                  className="w-full rounded-lg border border-[#EEEEEE] bg-white px-5 py-4 text-lg text-[#36424C] outline-none transition-all duration-300 placeholder:text-[#8A949D]/50 focus:border-[#006B5B] focus:ring-2 focus:ring-[#006B5B]/10"
                />
              </div>
            )}

            {/* Step 2: Phone */}
            {step === 2 && (
              <div>
                <h2 className="font-heading mb-2 text-3xl tracking-tight text-[#36424C] uppercase sm:text-4xl">
                  Куда нутрициолог сможет написать?
                </h2>
                <p className="mb-8 text-sm text-[#8A949D]">
                  Нутрициолог напишет тебе в мессенджер
                </p>
                <input
                  ref={inputRef}
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    let val = e.target.value.replace(/\D/g, '');
                    if (val.startsWith('8')) val = '7' + val.slice(1);
                    if (!val.startsWith('7') && val.length > 0) val = '7' + val;
                    let formatted = '';
                    if (val.length > 0) formatted = '+' + val[0];
                    if (val.length > 1) formatted += ' (' + val.slice(1, 4);
                    if (val.length > 4) formatted += ') ' + val.slice(4, 7);
                    if (val.length > 7) formatted += '-' + val.slice(7, 9);
                    if (val.length > 9) formatted += '-' + val.slice(9, 11);
                    if (val.length > 1 && val.length <= 4) formatted += ')';
                    setPhone(formatted || '');
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder="+7 (___) ___-__-__"
                  autoComplete="tel"
                  className="w-full rounded-lg border border-[#EEEEEE] bg-white px-5 py-4 text-lg text-[#36424C] outline-none transition-all duration-300 placeholder:text-[#8A949D]/50 focus:border-[#006B5B] focus:ring-2 focus:ring-[#006B5B]/10"
                />
              </div>
            )}

            {/* Step 3: Email */}
            {step === 3 && (
              <div>
                <h2 className="font-heading mb-2 text-3xl tracking-tight text-[#36424C] uppercase sm:text-4xl">
                  Email для доступа к материалам
                </h2>
                <p className="mb-8 text-sm text-[#8A949D]">
                  Пришлём отчёт и доступ к видеоурокам
                </p>
                <input
                  ref={inputRef}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="email@example.com"
                  autoComplete="email"
                  className="w-full rounded-lg border border-[#EEEEEE] bg-white px-5 py-4 text-lg text-[#36424C] outline-none transition-all duration-300 placeholder:text-[#8A949D]/50 focus:border-[#006B5B] focus:ring-2 focus:ring-[#006B5B]/10"
                />
              </div>
            )}

            {/* Step 4: Birth date */}
            {step === 4 && (
              <div>
                <h2 className="font-heading mb-2 text-3xl tracking-tight text-[#36424C] uppercase sm:text-4xl">
                  Дата рождения
                </h2>
                <p className="mb-8 text-sm text-[#8A949D]">
                  Для точности рекомендаций
                </p>
                <input
                  ref={inputRef}
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="w-full rounded-lg border border-[#EEEEEE] bg-white px-5 py-4 text-lg text-[#36424C] outline-none transition-all duration-300 focus:border-[#006B5B] focus:ring-2 focus:ring-[#006B5B]/10"
                />
              </div>
            )}

            {/* CTA button */}
            <button
              onClick={handleNext}
              disabled={!canProceed() || isSubmitting}
              className={`mt-8 w-full rounded-lg px-6 py-4 text-base font-semibold text-white transition-all duration-300 hover:opacity-90 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 ${
                step === TOTAL_STEPS
                  ? 'bg-[#F76759]'
                  : 'bg-[#006B5B]'
              }`}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Сохраняем...
                </span>
              ) : step === TOTAL_STEPS ? (
                'ПОКАЗАТЬ МОЙ ОТЧЁТ →'
              ) : (
                'ДАЛЕЕ'
              )}
            </button>

            {/* Skip hint for optional fields */}
            {step === 4 && (
              <button
                onClick={handleSubmit}
                className="mt-3 w-full text-center text-sm text-[#8A949D] underline-offset-2 hover:underline"
              >
                Пропустить
              </button>
            )}
          </div>
        </div>

        {/* Value props sidebar (desktop) / bottom section (mobile) */}
        <div className="border-t border-[#EEEEEE] bg-white px-6 py-8 lg:flex lg:w-80 lg:flex-col lg:justify-center lg:border-l lg:border-t-0 lg:px-8">
          <h3 className="font-heading mb-5 text-lg tracking-tight text-[#36424C] uppercase">
            Что ты получишь
          </h3>
          <div className="space-y-4">
            {valueProps.map((prop, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#006B5B]/8 text-base">
                  {prop.icon}
                </span>
                <span className="text-sm text-[#36424C]">{prop.text}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-lg border border-[#EEEEEE] bg-[#FBFBFB] p-4">
            <p className="text-xs text-[#8A949D]">
              <span className="font-medium text-[#006B5B]">✓ Бесплатно.</span>{' '}
              Мы не запрашиваем данные карты. Все материалы предоставляются без оплаты.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
