'use client';

import { useState } from 'react';
import { Lesson } from '@/lib/types';
import { mockLessons } from '@/lib/mock-data';

const emptyLesson: Omit<Lesson, 'id' | 'created_at'> = {
  title: '',
  description: '',
  video_url: '',
  thumbnail_url: '',
  duration_min: 0,
  sort_order: 0,
  related_products: [],
  for_avatars: ['all'],
  is_active: true,
};

export default function LessonsPage() {
  const [lessons, setLessons] = useState<Lesson[]>(mockLessons);
  const [editingLesson, setEditingLesson] = useState<Lesson | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState(emptyLesson);

  const openCreate = () => {
    setFormData({ ...emptyLesson, sort_order: lessons.length + 1 });
    setIsCreating(true);
    setEditingLesson(null);
  };

  const openEdit = (lesson: Lesson) => {
    setFormData({
      title: lesson.title,
      description: lesson.description,
      video_url: lesson.video_url,
      thumbnail_url: lesson.thumbnail_url,
      duration_min: lesson.duration_min,
      sort_order: lesson.sort_order,
      related_products: lesson.related_products,
      for_avatars: lesson.for_avatars,
      is_active: lesson.is_active,
    });
    setEditingLesson(lesson);
    setIsCreating(false);
  };

  const closeForm = () => {
    setEditingLesson(null);
    setIsCreating(false);
  };

  const handleSave = () => {
    const now = new Date().toISOString();
    if (isCreating) {
      const newLesson: Lesson = {
        ...formData,
        id: `lesson-${Date.now()}`,
        created_at: now,
      };
      setLessons((prev) => [...prev, newLesson]);
    } else if (editingLesson) {
      setLessons((prev) =>
        prev.map((l) =>
          l.id === editingLesson.id ? { ...l, ...formData } : l
        )
      );
    }
    closeForm();
  };

  const handleDelete = (id: string) => {
    if (confirm('Удалить урок?')) {
      setLessons((prev) => prev.filter((l) => l.id !== id));
    }
  };

  const showForm = isCreating || editingLesson !== null;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Уроки</h1>
          <p className="text-text-secondary mt-1">Управление обучающим контентом</p>
        </div>
        <button
          onClick={openCreate}
          className="bg-primary text-white px-4 py-2 rounded-xl font-medium hover:opacity-90 transition-opacity"
        >
          + Добавить урок
        </button>
      </div>

      {/* Table */}
      <div className="bg-surface rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 text-left">
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Превью</th>
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Название</th>
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Длительность</th>
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Порядок</th>
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Активен</th>
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Действия</th>
              </tr>
            </thead>
            <tbody>
              {lessons.map((lesson) => (
                <tr key={lesson.id} className="border-t border-gray-100 hover:bg-gray-50/50">
                  <td className="px-4 py-3">
                    <div className="w-16 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-xs text-text-secondary overflow-hidden">
                      {lesson.thumbnail_url ? (
                        <img src={lesson.thumbnail_url} alt="" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                      ) : (
                        '🎬'
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm font-medium text-text">{lesson.title}</div>
                    <div className="text-xs text-text-secondary line-clamp-1">{lesson.description}</div>
                  </td>
                  <td className="px-4 py-3 text-sm text-text-secondary">{lesson.duration_min} мин</td>
                  <td className="px-4 py-3 text-sm text-text-secondary">{lesson.sort_order}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex w-3 h-3 rounded-full ${
                        lesson.is_active ? 'bg-success' : 'bg-gray-300'
                      }`}
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => openEdit(lesson)}
                        className="text-xs text-primary hover:underline font-medium"
                      >
                        Изменить
                      </button>
                      <button
                        onClick={() => handleDelete(lesson.id)}
                        className="text-xs text-danger hover:underline font-medium"
                      >
                        Удалить
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Form */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-start justify-center pt-10 overflow-y-auto">
          <div className="bg-surface rounded-2xl shadow-2xl w-full max-w-xl mx-4 mb-10">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-lg font-bold text-text">
                {isCreating ? 'Новый урок' : 'Редактирование урока'}
              </h2>
              <button onClick={closeForm} className="text-text-secondary hover:text-text text-xl">
                ✕
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-1">Название</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData((p) => ({ ...p, title: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-text"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-1">Описание</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData((p) => ({ ...p, description: e.target.value }))}
                  rows={3}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-text resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-1">URL видео</label>
                <input
                  type="text"
                  value={formData.video_url}
                  onChange={(e) => setFormData((p) => ({ ...p, video_url: e.target.value }))}
                  placeholder="https://www.youtube.com/embed/..."
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-text"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-1">URL превью</label>
                <input
                  type="text"
                  value={formData.thumbnail_url}
                  onChange={(e) => setFormData((p) => ({ ...p, thumbnail_url: e.target.value }))}
                  placeholder="/lessons/thumbnail.jpg"
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-text"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text mb-1">Длительность (мин)</label>
                  <input
                    type="number"
                    value={formData.duration_min}
                    onChange={(e) => setFormData((p) => ({ ...p, duration_min: Number(e.target.value) }))}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-text"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-1">Порядок</label>
                  <input
                    type="number"
                    value={formData.sort_order}
                    onChange={(e) => setFormData((p) => ({ ...p, sort_order: Number(e.target.value) }))}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-text"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="lesson_active"
                  checked={formData.is_active}
                  onChange={(e) => setFormData((p) => ({ ...p, is_active: e.target.checked }))}
                  className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                />
                <label htmlFor="lesson_active" className="text-sm font-medium text-text">
                  Активен
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-3 p-6 border-t border-gray-100">
              <button
                onClick={closeForm}
                className="px-4 py-2 rounded-xl text-sm font-medium text-text-secondary hover:bg-gray-100 transition-colors"
              >
                Отмена
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-2 rounded-xl text-sm font-medium bg-primary text-white hover:opacity-90 transition-opacity"
              >
                {isCreating ? 'Создать' : 'Сохранить'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
