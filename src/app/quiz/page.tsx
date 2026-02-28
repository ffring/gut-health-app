'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { trackEvent } from '@/lib/analytics';
import {
  mainConcerns,
  microInsights,
  symptoms,
  energyLevels,
  skinConditions,
  waterIntakeLevels,
  junkFoodFrequency,
  previousAttempts,
  ageRanges,
} from '@/lib/quiz-data';
import type { QuizAnswers } from '@/lib/types';

const TOTAL_STEPS = 7;

const stepTitles = [
  'Что тебя беспокоит больше всего?',
  'Какие симптомы ЖКТ тебя беспокоят?',
  'Как у тебя с энергией?',
  'Как ты оцениваешь состояние кожи?',
  'Питание и вода',
  'Что ты уже пробовала?',
  'Последние штрихи',
];

const stepSubtitles = [
  'Выбери один вариант',
  'Можно выбрать несколько',
  'Выбери один вариант',
  'Выбери один вариант',
  'Ответь на два вопроса',
  'Можно выбрать несколько',
  'Для точности анализа',
];

export default function QuizPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState<'forward' | 'back'>('forward');
  const [isAnimating, setIsAnimating] = useState(false);
  const [showInsight, setShowInsight] = useState<string | null>(null);

  // Answers
  const [mainConcern, setMainConcern] = useState('');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [energyLevel, setEnergyLevel] = useState('');
  const [skinCondition, setSkinCondition] = useState('');
  const [waterIntake, setWaterIntake] = useState('');
  const [junkFood, setJunkFood] = useState('');
  const [selectedPreviousAttempts, setSelectedPreviousAttempts] = useState<string[]>([]);
  const [sex, setSex] = useState('');
  const [ageRange, setAgeRange] = useState('');

  // Load from sessionStorage on mount
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('quiz_answers_draft');
      if (saved) {
        const data = JSON.parse(saved);
        if (data.mainConcern) setMainConcern(data.mainConcern);
        if (data.symptoms) setSelectedSymptoms(data.symptoms);
        if (data.energyLevel) setEnergyLevel(data.energyLevel);
        if (data.skinCondition) setSkinCondition(data.skinCondition);
        if (data.waterIntake) setWaterIntake(data.waterIntake);
        if (data.junkFood) setJunkFood(data.junkFood);
        if (data.previousAttempts) setSelectedPreviousAttempts(data.previousAttempts);
        if (data.sex) setSex(data.sex);
        if (data.ageRange) setAgeRange(data.ageRange);
      }
    } catch {
      // ignore
    }
  }, []);

  // Save draft to sessionStorage on every change
  useEffect(() => {
    const draft = {
      mainConcern,
      symptoms: selectedSymptoms,
      energyLevel,
      skinCondition,
      waterIntake,
      junkFood,
      previousAttempts: selectedPreviousAttempts,
      sex,
      ageRange,
    };
    sessionStorage.setItem('quiz_answers_draft', JSON.stringify(draft));
  }, [mainConcern, selectedSymptoms, energyLevel, skinCondition, waterIntake, junkFood, selectedPreviousAttempts, sex, ageRange]);

  const goToStep = useCallback((next: number, dir: 'forward' | 'back') => {
    if (isAnimating) return;
    setDirection(dir);
    setIsAnimating(true);
    setTimeout(() => {
      setStep(next);
      setIsAnimating(false);
      trackEvent('quiz_step', { step: next });
    }, 300);
  }, [isAnimating]);

  const goNext = useCallback(() => {
    if (step < TOTAL_STEPS) {
      goToStep(step + 1, 'forward');
    }
  }, [step, goToStep]);

  const goBack = useCallback(() => {
    if (step > 1) {
      goToStep(step - 1, 'back');
    }
  }, [step, goToStep]);

  const handleSingleChoice = useCallback(
    (setter: (v: string) => void, value: string, showMicro?: boolean) => {
      setter(value);
      if (showMicro && microInsights[value]) {
        setShowInsight(microInsights[value]);
        setTimeout(() => {
          setShowInsight(null);
          goNext();
        }, 1500);
      } else {
        setTimeout(() => goNext(), 300);
      }
    },
    [goNext],
  );

  const toggleMultiChoice = (arr: string[], setArr: (v: string[]) => void, id: string) => {
    if (id === 'none' || id === 'nothing') {
      setArr([id]);
      return;
    }
    const filtered = arr.filter((v) => v !== 'none' && v !== 'nothing');
    if (filtered.includes(id)) {
      setArr(filtered.filter((v) => v !== id));
    } else {
      setArr([...filtered, id]);
    }
  };

  const handleComplete = () => {
    const answers: QuizAnswers = {
      mainConcern,
      symptoms: selectedSymptoms,
      energyLevel,
      skinCondition,
      waterIntake,
      junkFood,
      previousAttempts: selectedPreviousAttempts,
      sex,
      ageRange,
    };
    sessionStorage.setItem('quiz_answers', JSON.stringify(answers));
    sessionStorage.removeItem('quiz_answers_draft');
    trackEvent('quiz_completed', { answers });
    router.push('/loading');
  };

  const progress = (step / TOTAL_STEPS) * 100;

  const animClass = isAnimating
    ? direction === 'forward'
      ? 'animate-slide-out-left'
      : 'animate-slide-in-left'
    : direction === 'forward'
      ? 'animate-slide-in-right'
      : 'animate-slide-in-left';

  // Coral Club flat button style
  const optionBase = 'rounded-lg border px-4 py-4 text-left text-sm font-medium transition-all duration-200 sm:text-base';
  const optionSelected = 'border-[#006B5B] bg-[#006B5B]/5 text-[#006B5B]';
  const optionDefault = 'border-[#EEEEEE] bg-white text-[#36424C] hover:border-[#006B5B]/30';

  return (
    <div className="flex min-h-[100dvh] flex-col bg-[#FBFBFB]">
      {/* Top bar */}
      <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm">
        {/* Progress bar */}
        <div className="h-1 w-full bg-[#EEEEEE]">
          <div
            className="h-full bg-[#006B5B] transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={goBack}
            disabled={step === 1}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#8A949D] transition-all duration-300 hover:bg-[#EEEEEE] disabled:opacity-0"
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
          <span className="text-xs font-medium uppercase tracking-wider text-[#8A949D]">
            Шаг {step} из {TOTAL_STEPS}
          </span>
          <div className="h-10 w-10" /> {/* Spacer */}
        </div>
      </div>

      {/* Step content */}
      <div className="flex flex-1 flex-col px-5 pb-6 pt-4">
        {/* Micro insight overlay */}
        {showInsight && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#FBFBFB]/95 px-6">
            <div className="animate-fade-in max-w-sm text-center">
              <div className="mb-4 text-4xl">💡</div>
              <p className="text-lg font-medium leading-relaxed text-[#36424C]">
                {showInsight}
              </p>
            </div>
          </div>
        )}

        <div key={step} className={animClass}>
          {/* Step title */}
          <h2 className="font-heading mb-1 text-2xl tracking-tight text-[#36424C] uppercase sm:text-3xl">
            {stepTitles[step - 1]}
          </h2>
          <p className="mb-6 text-sm text-[#8A949D]">{stepSubtitles[step - 1]}</p>

          {/* Step 1: Main Concern */}
          {step === 1 && (
            <div className="flex flex-col gap-3">
              {mainConcerns.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSingleChoice(setMainConcern, item.id, true)}
                  className={`flex items-center gap-3 ${optionBase} ${
                    mainConcern === item.id ? optionSelected : optionDefault
                  }`}
                >
                  <span className="text-2xl">{item.emoji}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          )}

          {/* Step 2: Symptoms (multi) */}
          {step === 2 && (
            <div className="flex flex-col gap-3">
              {symptoms.map((item) => {
                const selected = selectedSymptoms.includes(item.id);
                return (
                  <button
                    key={item.id}
                    onClick={() =>
                      toggleMultiChoice(selectedSymptoms, setSelectedSymptoms, item.id)
                    }
                    className={`flex items-center gap-3 ${optionBase} ${
                      selected ? optionSelected : optionDefault
                    }`}
                  >
                    <div
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 transition-all duration-200 ${
                        selected ? 'border-[#006B5B] bg-[#006B5B]' : 'border-[#CCCCCC]'
                      }`}
                    >
                      {selected && (
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path
                            d="M2.5 6L5 8.5L9.5 3.5"
                            stroke="white"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </div>
                    <span>{item.label}</span>
                  </button>
                );
              })}
              {selectedSymptoms.length > 0 && (
                <button
                  onClick={goNext}
                  className="mt-4 w-full rounded-lg bg-[#006B5B] px-6 py-4 text-base font-semibold uppercase tracking-wide text-white transition-all duration-200 hover:opacity-90 active:scale-[0.99]"
                >
                  Далее
                </button>
              )}
            </div>
          )}

          {/* Step 3: Energy */}
          {step === 3 && (
            <div className="flex flex-col gap-3">
              {energyLevels.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSingleChoice(setEnergyLevel, item.id)}
                  className={`${optionBase} ${
                    energyLevel === item.id ? optionSelected : optionDefault
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {/* Step 4: Skin */}
          {step === 4 && (
            <div className="flex flex-col gap-3">
              {skinConditions.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSingleChoice(setSkinCondition, item.id)}
                  className={`${optionBase} ${
                    skinCondition === item.id ? optionSelected : optionDefault
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {/* Step 5: Water & Junk food */}
          {step === 5 && (
            <div className="flex flex-col gap-8">
              {/* Water intake */}
              <div>
                <h3 className="mb-1 text-base font-semibold text-[#36424C]">
                  💧 Сколько воды ты пьёшь в день?
                </h3>
                <p className="mb-3 text-xs text-[#8A949D]">Именно чистой воды, не чая/кофе</p>
                <div className="flex flex-col gap-2.5">
                  {waterIntakeLevels.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setWaterIntake(item.id)}
                      className={`rounded-lg border px-4 py-3 text-left text-sm font-medium transition-all duration-200 ${
                        waterIntake === item.id
                          ? 'border-[#006B5B] bg-[#006B5B]/5 text-[#006B5B]'
                          : 'border-[#EEEEEE] bg-white text-[#36424C] hover:border-[#006B5B]/30'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Junk food */}
              <div>
                <h3 className="mb-1 text-base font-semibold text-[#36424C]">
                  🍔 Как часто ты ешь фастфуд / сладкое / полуфабрикаты?
                </h3>
                <p className="mb-3 text-xs text-[#8A949D]">Честный ответ = точнее результат</p>
                <div className="flex flex-col gap-2.5">
                  {junkFoodFrequency.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setJunkFood(item.id)}
                      className={`rounded-lg border px-4 py-3 text-left text-sm font-medium transition-all duration-200 ${
                        junkFood === item.id
                          ? 'border-[#006B5B] bg-[#006B5B]/5 text-[#006B5B]'
                          : 'border-[#EEEEEE] bg-white text-[#36424C] hover:border-[#006B5B]/30'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {waterIntake && junkFood && (
                <button
                  onClick={goNext}
                  className="w-full rounded-lg bg-[#006B5B] px-6 py-4 text-base font-semibold uppercase tracking-wide text-white transition-all duration-200 hover:opacity-90 active:scale-[0.99]"
                >
                  Далее
                </button>
              )}
            </div>
          )}

          {/* Step 6: Previous attempts (multi) */}
          {step === 6 && (
            <div className="flex flex-col gap-3">
              {previousAttempts.map((item) => {
                const selected = selectedPreviousAttempts.includes(item.id);
                return (
                  <button
                    key={item.id}
                    onClick={() =>
                      toggleMultiChoice(
                        selectedPreviousAttempts,
                        setSelectedPreviousAttempts,
                        item.id,
                      )
                    }
                    className={`flex items-center gap-3 ${optionBase} ${
                      selected ? optionSelected : optionDefault
                    }`}
                  >
                    <div
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 transition-all duration-200 ${
                        selected ? 'border-[#006B5B] bg-[#006B5B]' : 'border-[#CCCCCC]'
                      }`}
                    >
                      {selected && (
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path
                            d="M2.5 6L5 8.5L9.5 3.5"
                            stroke="white"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </div>
                    <span>{item.label}</span>
                  </button>
                );
              })}
              {selectedPreviousAttempts.length > 0 && (
                <button
                  onClick={goNext}
                  className="mt-4 w-full rounded-lg bg-[#006B5B] px-6 py-4 text-base font-semibold uppercase tracking-wide text-white transition-all duration-200 hover:opacity-90 active:scale-[0.99]"
                >
                  Далее
                </button>
              )}
            </div>
          )}

          {/* Step 7: Sex & Age */}
          {step === 7 && (
            <div className="flex flex-col gap-8">
              {/* Sex */}
              <div>
                <h3 className="mb-3 text-base font-semibold text-[#36424C]">Пол</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'female', label: 'Женщина', emoji: '👩' },
                    { id: 'male', label: 'Мужчина', emoji: '👨' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setSex(item.id)}
                      className={`flex flex-col items-center gap-2 rounded-lg border px-4 py-5 text-sm font-medium transition-all duration-200 ${
                        sex === item.id
                          ? 'border-[#006B5B] bg-[#006B5B]/5 text-[#006B5B]'
                          : 'border-[#EEEEEE] bg-white text-[#36424C] hover:border-[#006B5B]/30'
                      }`}
                    >
                      <span className="text-3xl">{item.emoji}</span>
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Age */}
              <div>
                <h3 className="mb-3 text-base font-semibold text-[#36424C]">Возраст</h3>
                <div className="grid grid-cols-3 gap-2.5">
                  {ageRanges.map((range) => (
                    <button
                      key={range}
                      onClick={() => setAgeRange(range)}
                      className={`rounded-lg border px-3 py-3 text-sm font-medium transition-all duration-200 ${
                        ageRange === range
                          ? 'border-[#006B5B] bg-[#006B5B]/5 text-[#006B5B]'
                          : 'border-[#EEEEEE] bg-white text-[#36424C] hover:border-[#006B5B]/30'
                      }`}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>

              {sex && ageRange && (
                <button
                  onClick={handleComplete}
                  className="w-full rounded-lg bg-[#F76759] px-6 py-4 text-base font-semibold uppercase tracking-wide text-white transition-all duration-200 hover:opacity-90 active:scale-[0.99]"
                >
                  Получить мой отчёт →
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
