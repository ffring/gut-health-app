'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Lesson } from '@/lib/types';
import { trackEvent } from '@/lib/analytics';

interface LessonCardProps {
  lesson: Lesson;
  recommended?: boolean;
  variant?: 'grid' | 'featured';
  index?: number;
}

const lessonPhotos = [
  'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=600&q=80', // healthy food spread
  'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80',   // herbs & spices
  'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=80', // vegetables
];

export default function LessonCard({ lesson, recommended, variant = 'grid', index }: LessonCardProps) {
  const router = useRouter();

  const handleClick = () => {
    trackEvent('lesson_viewed', { lesson_id: lesson.id, lesson_title: lesson.title });
    router.push(`/dashboard/lessons/${lesson.id}`);
  };

  const photoIdx = index ?? (parseInt(lesson.id, 10) - 1);
  const photo = lessonPhotos[photoIdx % lessonPhotos.length];

  if (variant === 'featured') {
    return (
      <div
        onClick={handleClick}
        className="relative overflow-hidden cursor-pointer group min-h-[240px] flex flex-col justify-end"
      >
        {/* Background photo */}
        <Image
          src={photo}
          alt={lesson.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 800px"
          unoptimized
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

        {/* Content */}
        <div className="relative z-10 p-6 md:p-8">
          <span className="category-label text-white/70 mb-2 block">Урок дня</span>
          <h3 className="font-heading text-2xl md:text-3xl text-white mb-2 group-hover:text-primary-light transition-colors">
            {lesson.title}
          </h3>
          <p className="text-sm text-white/70 mb-4 max-w-lg">{lesson.description}</p>
          <div className="flex items-center gap-4">
            {/* Play button */}
            <span className="w-12 h-12 bg-accent text-white flex items-center justify-center">
              <svg className="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <div>
              <span className="text-white text-sm font-medium">Смотреть урок</span>
              <span className="text-white/50 text-sm ml-3">{lesson.duration_min} мин</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={handleClick}
      className="bg-surface border border-[#EEEEEE] overflow-hidden cursor-pointer group"
    >
      {/* Photo area — no border-radius */}
      <div className="relative h-40 overflow-hidden bg-surface-alt">
        <Image
          src={photo}
          alt={lesson.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          unoptimized
        />
        {/* Duration badge */}
        <span className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-2 py-0.5 z-10">
          {lesson.duration_min} мин
        </span>
        {/* Play icon center */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-12 h-12 bg-accent/90 text-white flex items-center justify-center">
            <svg className="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
        {recommended && (
          <span className="absolute top-3 left-3 bg-accent text-white text-[10px] font-medium uppercase tracking-wider px-2 py-1 z-10">
            Рекомендуем
          </span>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-body font-medium text-text text-sm group-hover:text-primary transition-colors">
          {lesson.title}
        </h3>
        <p className="text-xs text-text-secondary mt-1 line-clamp-2">{lesson.description}</p>
      </div>
    </div>
  );
}
