'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { mockLeads } from '@/lib/mock-data';
import { Lead } from '@/lib/types';

const AVATAR_LABELS: Record<string, string> = {
  tired_mom: 'Уставшая мама',
  stressed_professional: 'Стрессовый профи',
  skin_sufferer: 'Проблемы с кожей',
  weight_struggler: 'Борьба с весом',
  gut_explorer: 'Исследователь ЖКТ',
  immune_warrior: 'Иммунный воин',
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function generateCSV(leads: Lead[]): string {
  const headers = ['Имя', 'Телефон', 'Email', 'Дата', 'Аватар', 'Скоринг', 'Консультация', 'Мессенджер'];
  const rows = leads.map((l) => [
    l.name,
    l.phone,
    l.email,
    formatDate(l.created_at),
    AVATAR_LABELS[l.avatar_type] || l.avatar_type,
    l.overall_score.toString(),
    l.consultation_requested ? 'Да' : 'Нет',
    l.preferred_messenger,
  ]);
  const csvContent = [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(',')).join('\n');
  return '\uFEFF' + csvContent; // BOM for correct Cyrillic in Excel
}

function downloadCSV(leads: Lead[]) {
  const csv = generateCSV(leads);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `leads-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

export default function LeadsPage() {
  const router = useRouter();
  const [leads] = useState<Lead[]>(mockLeads);

  // Filters
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [avatarFilter, setAvatarFilter] = useState('');
  const [scoreMin, setScoreMin] = useState('');
  const [scoreMax, setScoreMax] = useState('');

  const avatarTypes = useMemo(() => {
    const types = new Set(leads.map((l) => l.avatar_type));
    return Array.from(types);
  }, [leads]);

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      if (dateFrom) {
        const from = new Date(dateFrom);
        if (new Date(lead.created_at) < from) return false;
      }
      if (dateTo) {
        const to = new Date(dateTo);
        to.setHours(23, 59, 59, 999);
        if (new Date(lead.created_at) > to) return false;
      }
      if (avatarFilter && lead.avatar_type !== avatarFilter) return false;
      if (scoreMin && lead.overall_score < Number(scoreMin)) return false;
      if (scoreMax && lead.overall_score > Number(scoreMax)) return false;
      return true;
    });
  }, [leads, dateFrom, dateTo, avatarFilter, scoreMin, scoreMax]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Лиды</h1>
          <p className="text-text-secondary mt-1">
            Всего: {filteredLeads.length} из {leads.length}
          </p>
        </div>
        <button
          onClick={() => downloadCSV(filteredLeads)}
          className="bg-primary text-white px-4 py-2 rounded-xl font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
        >
          <span>📥</span> Экспорт CSV
        </button>
      </div>

      {/* Filters */}
      <div className="bg-surface rounded-2xl p-4 shadow-sm">
        <div className="flex flex-wrap gap-4 items-end">
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">Дата от</label>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-3 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-text"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">Дата до</label>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-3 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-text"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">Аватар</label>
            <select
              value={avatarFilter}
              onChange={(e) => setAvatarFilter(e.target.value)}
              className="px-3 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-text bg-white"
            >
              <option value="">Все</option>
              {avatarTypes.map((type) => (
                <option key={type} value={type}>
                  {AVATAR_LABELS[type] || type}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">Скоринг от</label>
            <input
              type="number"
              value={scoreMin}
              onChange={(e) => setScoreMin(e.target.value)}
              placeholder="0"
              min={0}
              max={10}
              step={0.1}
              className="w-20 px-3 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-text"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">Скоринг до</label>
            <input
              type="number"
              value={scoreMax}
              onChange={(e) => setScoreMax(e.target.value)}
              placeholder="10"
              min={0}
              max={10}
              step={0.1}
              className="w-20 px-3 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-text"
            />
          </div>
          <button
            onClick={() => {
              setDateFrom('');
              setDateTo('');
              setAvatarFilter('');
              setScoreMin('');
              setScoreMax('');
            }}
            className="px-3 py-2 text-sm text-text-secondary hover:text-text transition-colors"
          >
            Сбросить
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-surface rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 text-left">
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Имя</th>
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Телефон</th>
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Email</th>
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Дата</th>
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Аватар</th>
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Скоринг</th>
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Консультация</th>
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Действия</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map((lead) => (
                <tr
                  key={lead.id}
                  className="border-t border-gray-100 hover:bg-gray-50/50 cursor-pointer"
                  onClick={() => router.push(`/admin/leads/${lead.id}`)}
                >
                  <td className="px-4 py-3 text-sm font-medium text-text">{lead.name}</td>
                  <td className="px-4 py-3 text-sm text-text-secondary">{lead.phone}</td>
                  <td className="px-4 py-3 text-sm text-text-secondary">{lead.email}</td>
                  <td className="px-4 py-3 text-sm text-text-secondary">{formatDate(lead.created_at)}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex px-2 py-0.5 rounded-full text-xs font-medium bg-primary-light text-primary">
                      {AVATAR_LABELS[lead.avatar_type] || lead.avatar_type}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                        lead.overall_score <= 4
                          ? 'bg-red-100 text-danger'
                          : lead.overall_score <= 6
                          ? 'bg-yellow-100 text-warning'
                          : 'bg-green-100 text-success'
                      }`}
                    >
                      {lead.overall_score}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {lead.consultation_requested ? (
                      <span className="text-xs font-medium text-success">Да</span>
                    ) : (
                      <span className="text-xs text-text-secondary">Нет</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        router.push(`/admin/leads/${lead.id}`);
                      }}
                      className="text-xs text-primary hover:underline font-medium"
                    >
                      Подробнее
                    </button>
                  </td>
                </tr>
              ))}
              {filteredLeads.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-8 text-center text-text-secondary text-sm">
                    Лиды не найдены
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
