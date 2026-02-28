'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { loadingMessages } from '@/lib/quiz-data';
import { mockReport } from '@/lib/mock-data';

const TOTAL_DURATION = 20000; // 20 seconds fake timer
const MESSAGE_INTERVAL = 3000;

export default function LoadingPage() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const [currentMessage, setCurrentMessage] = useState(loadingMessages[0].text);
  const [fadeIn, setFadeIn] = useState(true);
  const doneRef = useRef(false);

  // Smooth progress animation
  useEffect(() => {
    const startTime = Date.now();

    const tick = () => {
      if (doneRef.current) return;
      const elapsed = Date.now() - startTime;
      const rawProgress = Math.min((elapsed / TOTAL_DURATION) * 100, 100);

      // Ease-in-out for more natural feel
      const eased =
        rawProgress < 50
          ? 2 * Math.pow(rawProgress / 100, 2) * 100
          : 100 - 2 * Math.pow(1 - rawProgress / 100, 2) * 100;

      setProgress(Math.min(eased, 99));

      if (elapsed < TOTAL_DURATION) {
        requestAnimationFrame(tick);
      }
    };

    requestAnimationFrame(tick);
  }, []);

  // Rotating messages with fade
  useEffect(() => {
    const interval = setInterval(() => {
      setFadeIn(false);
      setTimeout(() => {
        setCurrentMessage((prev) => {
          const currentIdx = loadingMessages.findIndex((m) => m.text === prev);
          const nextIdx = Math.min(currentIdx + 1, loadingMessages.length - 1);
          return loadingMessages[nextIdx].text;
        });
        setFadeIn(true);
      }, 300);
    }, MESSAGE_INTERVAL);

    return () => clearInterval(interval);
  }, []);

  // Also update message based on progress
  useEffect(() => {
    const msg = loadingMessages.find((m) => progress >= m.min && progress < m.max);
    if (msg && msg.text !== currentMessage) {
      setFadeIn(false);
      setTimeout(() => {
        setCurrentMessage(msg.text);
        setFadeIn(true);
      }, 300);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progress]);

  // Simulate API call / use mock data
  useEffect(() => {
    const timer = setTimeout(() => {
      doneRef.current = true;
      setProgress(100);

      sessionStorage.setItem('ai_report', JSON.stringify(mockReport));

      setTimeout(() => {
        router.push('/report');
      }, 800);
    }, 5000);

    return () => clearTimeout(timer);
  }, [router]);

  // SVG circular progress
  const size = 160;
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center bg-[#FBFBFB] px-6">
      <div className="flex flex-col items-center">
        {/* Circular progress */}
        <div className="relative mb-8">
          <svg width={size} height={size} className="-rotate-90">
            {/* Background circle */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="#EEEEEE"
              strokeWidth={strokeWidth}
            />
            {/* Progress circle */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="#006B5B"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-300 ease-out"
            />
          </svg>
          {/* Percentage text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-heading text-4xl text-[#36424C]">
              {Math.round(progress)}%
            </span>
          </div>
        </div>

        {/* Loading message */}
        <p
          className={`mb-4 text-center text-base font-medium text-[#36424C] transition-all duration-300 ${
            fadeIn ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
          }`}
        >
          {currentMessage}
        </p>

        {/* Sub text */}
        <p className="text-center text-xs text-[#8A949D]">
          Обычно занимает 30–45 секунд
        </p>

        {/* Decorative dots */}
        <div className="mt-8 flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-2 w-2 rounded-full bg-[#006B5B]/40"
              style={{
                animation: `pulse 1.4s ease-in-out ${i * 0.2}s infinite`,
              }}
            />
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 80%, 100% { opacity: 0.3; transform: scale(0.8); }
          40% { opacity: 1; transform: scale(1.2); }
        }
      `}</style>
    </div>
  );
}
