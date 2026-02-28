'use client';

import { useParams, useRouter } from 'next/navigation';
import { mockLessons, mockProducts } from '@/lib/mock-data';
import ProductCard from '@/components/dashboard/ProductCard';

export default function LessonDetailClient() {
  const params = useParams();
  const router = useRouter();
  const lessonId = params.id as string;

  const lesson = mockLessons.find((l) => l.id === lessonId);

  if (!lesson) {
    return (
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-16 text-center">
        <p className="text-4xl mb-3">🤷</p>
        <p className="text-text-secondary mb-4">Урок не найден</p>
        <button
          onClick={() => router.push('/dashboard/lessons')}
          className="text-primary font-medium cursor-pointer hover:underline"
        >
          &larr; К списку уроков
        </button>
      </div>
    );
  }

  const relatedProducts = mockProducts.filter((p) =>
    lesson.related_products.includes(p.slug)
  );

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 space-y-6">
      {/* Back button */}
      <button
        onClick={() => router.push('/dashboard/lessons')}
        className="text-sm text-text-secondary hover:text-text flex items-center gap-1 cursor-pointer"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Все уроки
      </button>

      {/* Video player placeholder */}
      <div className="relative aspect-video bg-gray-900 rounded-2xl overflow-hidden flex items-center justify-center">
        <iframe
          src={lesson.video_url}
          title={lesson.title}
          className="absolute inset-0 w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>

      {/* Title + description */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs bg-primary-light text-primary px-2 py-0.5 rounded-full font-medium">
            {lesson.duration_min} мин
          </span>
        </div>
        <h1 className="text-2xl font-bold text-text">{lesson.title}</h1>
        <p className="text-text-secondary mt-2 leading-relaxed">{lesson.description}</p>
      </div>

      {/* Related products */}
      {relatedProducts.length > 0 && (
        <section>
          <h2 className="text-lg font-bold text-text mb-4">
            🛒 Рекомендации из этого урока
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* CTA to AI chat */}
      <div className="bg-primary-light rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex-1">
          <h3 className="font-bold text-text">Остались вопросы?</h3>
          <p className="text-sm text-text-secondary mt-1">
            Спроси AI-нутрициолога — он уже знает твой профиль и ответит персонально.
          </p>
        </div>
        <button
          onClick={() => router.push('/dashboard/chat')}
          className="shrink-0 bg-primary text-white font-semibold px-5 py-2.5 rounded-xl hover:opacity-90 transition-opacity cursor-pointer"
        >
          Спросить AI-нутрициолога &rarr;
        </button>
      </div>
    </div>
  );
}
