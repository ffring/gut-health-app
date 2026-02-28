'use client';

import { useState, useEffect } from 'react';

interface SettingsData {
  default_ref_id: string;
  nutritionist_telegram: string;
  nutritionist_whatsapp: string;
  telegram_club: string;
  diagnostics_counter: number;
  nutritionist_name: string;
  nutritionist_description: string;
  nutritionist_photo_url: string;
}

const DEFAULT_SETTINGS: SettingsData = {
  default_ref_id: 'default',
  nutritionist_telegram: '@nutritionist',
  nutritionist_whatsapp: '+79001234567',
  telegram_club: '@gutclub',
  diagnostics_counter: 1247,
  nutritionist_name: 'Елена Смирнова',
  nutritionist_description: 'Нутрициолог с 10-летним опытом. Специализация: здоровье ЖКТ, микробиом, детокс-программы. Сертифицированный консультант Coral Club.',
  nutritionist_photo_url: '/nutritionist.jpg',
};

const STORAGE_KEY = 'admin_settings';

const FIELDS: { key: keyof SettingsData; label: string; type: 'text' | 'number' | 'textarea' }[] = [
  { key: 'default_ref_id', label: 'Дефолтный реф-ID', type: 'text' },
  { key: 'nutritionist_telegram', label: 'Telegram нутрициолога', type: 'text' },
  { key: 'nutritionist_whatsapp', label: 'WhatsApp нутрициолога', type: 'text' },
  { key: 'telegram_club', label: 'Telegram-клуб', type: 'text' },
  { key: 'diagnostics_counter', label: 'Счётчик "прошли диагностику"', type: 'number' },
  { key: 'nutritionist_name', label: 'Имя нутрициолога', type: 'text' },
  { key: 'nutritionist_description', label: 'Описание нутрициолога', type: 'textarea' },
  { key: 'nutritionist_photo_url', label: 'URL фото нутрициолога', type: 'text' },
];

export default function SettingsPage() {
  const [settings, setSettings] = useState<SettingsData>(DEFAULT_SETTINGS);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(STORAGE_KEY);
      if (stored) {
        setSettings(JSON.parse(stored));
      }
    } catch {
      // ignore parse errors
    }
  }, []);

  const handleChange = (key: keyof SettingsData, value: string | number) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const handleSave = () => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleReset = () => {
    setSettings(DEFAULT_SETTINGS);
    sessionStorage.removeItem(STORAGE_KEY);
    setSaved(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Настройки</h1>
        <p className="text-text-secondary mt-1">Глобальные параметры приложения</p>
      </div>

      <div className="bg-surface rounded-2xl shadow-sm">
        <div className="p-6 space-y-5">
          {FIELDS.map((field) => (
            <div key={field.key}>
              <label className="block text-sm font-medium text-text mb-1.5">{field.label}</label>
              {field.type === 'textarea' ? (
                <textarea
                  value={settings[field.key] as string}
                  onChange={(e) => handleChange(field.key, e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-text resize-none"
                />
              ) : (
                <input
                  type={field.type}
                  value={settings[field.key]}
                  onChange={(e) =>
                    handleChange(
                      field.key,
                      field.type === 'number' ? Number(e.target.value) : e.target.value
                    )
                  }
                  className="w-full max-w-md px-3 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-text"
                />
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between p-6 border-t border-gray-100">
          <button
            onClick={handleReset}
            className="px-4 py-2 rounded-xl text-sm font-medium text-text-secondary hover:bg-gray-100 transition-colors"
          >
            Сбросить к умолчаниям
          </button>
          <div className="flex items-center gap-3">
            {saved && (
              <span className="text-sm text-success font-medium">Сохранено!</span>
            )}
            <button
              onClick={handleSave}
              className="px-6 py-2 rounded-xl text-sm font-medium bg-primary text-white hover:opacity-90 transition-opacity"
            >
              Сохранить настройки
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
