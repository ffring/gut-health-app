'use client';

import Link from 'next/link';
import { mockProducts, mockLessons, mockLeads, mockDistributors } from '@/lib/mock-data';

const stats = [
  {
    label: 'Всего лидов',
    value: mockLeads.length,
    icon: '👥',
    href: '/admin/leads',
    color: 'bg-primary-light text-primary',
  },
  {
    label: 'Продуктов',
    value: mockProducts.length,
    icon: '📦',
    href: '/admin/products',
    color: 'bg-[#E8F0FE] text-[#1A73E8]',
  },
  {
    label: 'Уроков',
    value: mockLessons.length,
    icon: '📚',
    href: '/admin/lessons',
    color: 'bg-accent-soft text-accent',
  },
  {
    label: 'Дистрибьюторов',
    value: mockDistributors.length,
    icon: '🤝',
    href: '/admin/distributors',
    color: 'bg-[#FEF3C7] text-warning',
  },
];

const quickLinks = [
  { label: 'Добавить продукт', href: '/admin/products', icon: '➕' },
  { label: 'Просмотреть лидов', href: '/admin/leads', icon: '👀' },
  { label: 'Управление уроками', href: '/admin/lessons', icon: '🎬' },
  { label: 'Настройки', href: '/admin/settings', icon: '⚙️' },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-text">Обзор</h1>
        <p className="text-text-secondary mt-1">Главная панель управления</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="bg-surface rounded-2xl p-6 hover:shadow-lg transition-shadow group"
          >
            <div className="flex items-center justify-between mb-4">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${stat.color}`}
              >
                {stat.icon}
              </div>
              <span className="text-text-secondary text-sm group-hover:text-primary transition-colors">
                Перейти →
              </span>
            </div>
            <div className="text-3xl font-bold text-text">{stat.value}</div>
            <div className="text-text-secondary text-sm mt-1">{stat.label}</div>
          </Link>
        ))}
      </div>

      {/* Quick Links */}
      <div>
        <h2 className="text-lg font-semibold text-text mb-4">Быстрые действия</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {quickLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="bg-surface rounded-xl p-4 flex items-center gap-3 hover:shadow-md transition-shadow group"
            >
              <span className="text-lg">{link.icon}</span>
              <span className="text-sm font-medium text-text group-hover:text-primary transition-colors">
                {link.label}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Leads */}
      <div>
        <h2 className="text-lg font-semibold text-text mb-4">Последние лиды</h2>
        <div className="bg-surface rounded-2xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 text-left">
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Имя</th>
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Дата</th>
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Аватар</th>
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Скоринг</th>
              </tr>
            </thead>
            <tbody>
              {mockLeads.slice(0, 5).map((lead) => (
                <tr key={lead.id} className="border-t border-gray-100">
                  <td className="px-4 py-3 text-sm font-medium text-text">{lead.name}</td>
                  <td className="px-4 py-3 text-sm text-text-secondary">
                    {new Date(lead.created_at).toLocaleDateString('ru-RU')}
                  </td>
                  <td className="px-4 py-3 text-sm text-text-secondary">{lead.avatar_type}</td>
                  <td className="px-4 py-3 text-sm">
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
