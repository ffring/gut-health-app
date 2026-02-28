import { mockLessons } from '@/lib/mock-data';
import LessonDetailClient from './LessonDetailClient';

export function generateStaticParams() {
  return mockLessons.map((lesson) => ({ id: lesson.id }));
}

export default function LessonDetailPage() {
  return <LessonDetailClient />;
}
