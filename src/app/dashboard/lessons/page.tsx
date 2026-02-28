'use client';

import { mockLessons } from '@/lib/mock-data';
import LessonCard from '@/components/dashboard/LessonCard';

export default function LessonsPage() {
  const lessons = mockLessons.filter((l) => l.is_active);

  return (
    <div className="max-w-5xl mx-auto px-6 md:px-10 py-16">
      <span className="category-label mb-2 block">Образование</span>
      <h1 className="font-heading text-3xl md:text-4xl text-text mb-2">УРОКИ</h1>
      <p className="text-text-secondary text-sm mb-10 max-w-lg">
        Изучай материалы о здоровье ЖКТ и правильном питании
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {lessons.map((lesson, idx) => (
          <LessonCard key={lesson.id} lesson={lesson} recommended index={idx} />
        ))}
      </div>

      {lessons.length === 0 && (
        <div className="text-center py-20">
          <p className="text-text-secondary">Уроки скоро появятся</p>
        </div>
      )}
    </div>
  );
}
