'use client';

import { useParams, useRouter } from 'next/navigation';
import { mockLeads, mockChatMessages, mockReport } from '@/lib/mock-data';

const AVATAR_LABELS: Record<string, string> = {
  tired_mom: 'Уставшая мама',
  stressed_professional: 'Стрессовый профи',
  skin_sufferer: 'Проблемы с кожей',
  weight_struggler: 'Борьба с весом',
  gut_explorer: 'Исследователь ЖКТ',
  immune_warrior: 'Иммунный воин',
};

const SYMPTOM_LABELS: Record<string, string> = {
  bloating: 'Вздутие',
  fatigue: 'Усталость',
  skin_issues: 'Проблемы с кожей',
  sugar_cravings: 'Тяга к сладкому',
  weight_gain: 'Набор веса',
  constipation: 'Запоры',
  frequent_illness: 'Частые болезни',
  brain_fog: 'Мозговой туман',
};

const ENERGY_LABELS: Record<string, string> = {
  very_low: 'Очень низкий',
  low: 'Низкий',
  medium: 'Средний',
  high: 'Высокий',
};

export default function LeadDetailClient() {
  const params = useParams();
  const router = useRouter();
  const leadId = params.id as string;

  const lead = mockLeads.find((l) => l.id === leadId);
  const chatMessages = mockChatMessages.filter((m) => m.lead_id === leadId);

  if (!lead) {
    return (
      <div className="space-y-4">
        <button
          onClick={() => router.push('/admin/leads')}
          className="text-primary hover:underline text-sm font-medium"
        >
          ← Назад к лидам
        </button>
        <div className="bg-surface rounded-2xl p-8 text-center">
          <p className="text-text-secondary">Лид не найден</p>
        </div>
      </div>
    );
  }

  const qa = lead.quiz_answers;

  return (
    <div className="space-y-6">
      <button
        onClick={() => router.push('/admin/leads')}
        className="text-primary hover:underline text-sm font-medium"
      >
        ← Назад к лидам
      </button>

      {/* Header */}
      <div className="bg-surface rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-text">{lead.name}</h1>
            <div className="flex flex-wrap gap-3 mt-2">
              <span className="inline-flex px-2 py-0.5 rounded-full text-xs font-medium bg-primary-light text-primary">
                {AVATAR_LABELS[lead.avatar_type] || lead.avatar_type}
              </span>
              <span
                className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                  lead.overall_score <= 4
                    ? 'bg-red-100 text-danger'
                    : lead.overall_score <= 6
                    ? 'bg-yellow-100 text-warning'
                    : 'bg-green-100 text-success'
                }`}
              >
                Скоринг: {lead.overall_score}
              </span>
              {lead.consultation_requested && (
                <span className="inline-flex px-2 py-0.5 rounded-full text-xs font-medium bg-accent-soft text-accent">
                  Запрос консультации
                </span>
              )}
            </div>
          </div>
          <div className="text-sm text-text-secondary">
            {new Date(lead.created_at).toLocaleDateString('ru-RU', {
              day: '2-digit',
              month: 'long',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Contact Info */}
        <div className="bg-surface rounded-2xl p-6 shadow-sm space-y-4">
          <h2 className="text-lg font-semibold text-text">Контактные данные</h2>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-text-secondary">Телефон</span>
              <span className="text-sm font-medium text-text">{lead.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-text-secondary">Email</span>
              <span className="text-sm font-medium text-text">{lead.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-text-secondary">Дата рождения</span>
              <span className="text-sm font-medium text-text">
                {new Date(lead.birth_date).toLocaleDateString('ru-RU')}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-text-secondary">Мессенджер</span>
              <span className="text-sm font-medium text-text">{lead.preferred_messenger}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-text-secondary">Реферал</span>
              <span className="text-sm font-medium text-text">{lead.ref_id}</span>
            </div>
            {(lead.utm_source || lead.utm_medium || lead.utm_campaign) && (
              <div className="flex justify-between">
                <span className="text-sm text-text-secondary">UTM</span>
                <span className="text-sm font-medium text-text">
                  {[lead.utm_source, lead.utm_medium, lead.utm_campaign].filter(Boolean).join(' / ')}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Quiz Answers */}
        <div className="bg-surface rounded-2xl p-6 shadow-sm space-y-4">
          <h2 className="text-lg font-semibold text-text">Ответы на квиз</h2>
          <div className="space-y-3">
            <div>
              <span className="text-xs font-medium text-text-secondary uppercase">Основная проблема</span>
              <p className="text-sm text-text mt-0.5">{qa.mainConcern}</p>
            </div>
            <div>
              <span className="text-xs font-medium text-text-secondary uppercase">Симптомы</span>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {qa.symptoms.map((s) => (
                  <span key={s} className="inline-flex px-2 py-0.5 rounded-full text-xs bg-gray-100 text-text-secondary">
                    {SYMPTOM_LABELS[s] || s}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex justify-between">
              <span className="text-xs font-medium text-text-secondary uppercase">Уровень энергии</span>
              <span className="text-sm text-text">{ENERGY_LABELS[qa.energyLevel] || qa.energyLevel}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs font-medium text-text-secondary uppercase">Состояние кожи</span>
              <span className="text-sm text-text">{qa.skinCondition}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs font-medium text-text-secondary uppercase">Потребление воды</span>
              <span className="text-sm text-text">{qa.waterIntake}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs font-medium text-text-secondary uppercase">Фастфуд</span>
              <span className="text-sm text-text">{qa.junkFood}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs font-medium text-text-secondary uppercase">Пол</span>
              <span className="text-sm text-text">{qa.sex === 'female' ? 'Женский' : 'Мужской'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs font-medium text-text-secondary uppercase">Возраст</span>
              <span className="text-sm text-text">{qa.ageRange}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Report */}
      <div className="bg-surface rounded-2xl p-6 shadow-sm space-y-4">
        <h2 className="text-lg font-semibold text-text">Отчёт ИИ</h2>
        <div className="text-sm text-text leading-relaxed whitespace-pre-line">
          {mockReport.reportText}
        </div>
      </div>

      {/* Chat History */}
      <div className="bg-surface rounded-2xl p-6 shadow-sm space-y-4">
        <h2 className="text-lg font-semibold text-text">
          История чата {chatMessages.length === 0 && <span className="text-text-secondary font-normal text-sm">(пусто)</span>}
        </h2>
        {chatMessages.length > 0 ? (
          <div className="space-y-3">
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    msg.role === 'user'
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-text'
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>
                  <p
                    className={`text-xs mt-1 ${
                      msg.role === 'user' ? 'text-white/60' : 'text-text-secondary'
                    }`}
                  >
                    {new Date(msg.created_at).toLocaleTimeString('ru-RU', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-text-secondary">Сообщений пока нет</p>
        )}
      </div>
    </div>
  );
}
