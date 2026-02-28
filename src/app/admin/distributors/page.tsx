'use client';

import { useState } from 'react';
import { Distributor } from '@/lib/types';
import { mockDistributors, mockLeads } from '@/lib/mock-data';

const emptyDistributor: Omit<Distributor, 'id' | 'created_at'> = {
  name: '',
  ref_id: '',
  coral_ref_code: '',
  is_active: true,
};

export default function DistributorsPage() {
  const [distributors, setDistributors] = useState<Distributor[]>(mockDistributors);
  const [editingDist, setEditingDist] = useState<Distributor | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState(emptyDistributor);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const getLeadCount = (refId: string) => {
    return mockLeads.filter((l) => l.ref_id === refId).length;
  };

  const openCreate = () => {
    setFormData(emptyDistributor);
    setIsCreating(true);
    setEditingDist(null);
  };

  const openEdit = (dist: Distributor) => {
    setFormData({
      name: dist.name,
      ref_id: dist.ref_id,
      coral_ref_code: dist.coral_ref_code,
      is_active: dist.is_active,
    });
    setEditingDist(dist);
    setIsCreating(false);
  };

  const closeForm = () => {
    setEditingDist(null);
    setIsCreating(false);
  };

  const handleSave = () => {
    if (isCreating) {
      const newDist: Distributor = {
        ...formData,
        id: `dist-${Date.now()}`,
        created_at: new Date().toISOString(),
      };
      setDistributors((prev) => [...prev, newDist]);
    } else if (editingDist) {
      setDistributors((prev) =>
        prev.map((d) =>
          d.id === editingDist.id ? { ...d, ...formData } : d
        )
      );
    }
    closeForm();
  };

  const handleDelete = (id: string) => {
    if (confirm('Удалить дистрибьютора?')) {
      setDistributors((prev) => prev.filter((d) => d.id !== id));
    }
  };

  const copyLink = (refId: string) => {
    const link = `${typeof window !== 'undefined' ? window.location.origin : ''}/?ref=${refId}`;
    navigator.clipboard.writeText(link);
    setCopiedId(refId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const showForm = isCreating || editingDist !== null;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Дистрибьюторы</h1>
          <p className="text-text-secondary mt-1">Управление партнёрами и реферальными ссылками</p>
        </div>
        <button
          onClick={openCreate}
          className="bg-primary text-white px-4 py-2 rounded-xl font-medium hover:opacity-90 transition-opacity"
        >
          + Добавить дистрибьютора
        </button>
      </div>

      {/* Table */}
      <div className="bg-surface rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 text-left">
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Имя</th>
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Реф-ID</th>
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Coral код</th>
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Активен</th>
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Лидов</th>
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Ссылка</th>
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Действия</th>
              </tr>
            </thead>
            <tbody>
              {distributors.map((dist) => (
                <tr key={dist.id} className="border-t border-gray-100 hover:bg-gray-50/50">
                  <td className="px-4 py-3 text-sm font-medium text-text">{dist.name}</td>
                  <td className="px-4 py-3">
                    <code className="text-xs bg-gray-100 px-2 py-0.5 rounded text-text">{dist.ref_id}</code>
                  </td>
                  <td className="px-4 py-3 text-sm text-text-secondary">{dist.coral_ref_code}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex w-3 h-3 rounded-full ${
                        dist.is_active ? 'bg-success' : 'bg-gray-300'
                      }`}
                    />
                  </td>
                  <td className="px-4 py-3 text-sm font-medium text-text">{getLeadCount(dist.ref_id)}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => copyLink(dist.ref_id)}
                      className="text-xs text-primary hover:underline font-medium"
                    >
                      {copiedId === dist.ref_id ? 'Скопировано!' : 'Скопировать ссылку'}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => openEdit(dist)}
                        className="text-xs text-primary hover:underline font-medium"
                      >
                        Изменить
                      </button>
                      <button
                        onClick={() => handleDelete(dist.id)}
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
        <div className="fixed inset-0 bg-black/40 z-50 flex items-start justify-center pt-20 overflow-y-auto">
          <div className="bg-surface rounded-2xl shadow-2xl w-full max-w-md mx-4 mb-10">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-lg font-bold text-text">
                {isCreating ? 'Новый дистрибьютор' : 'Редактирование'}
              </h2>
              <button onClick={closeForm} className="text-text-secondary hover:text-text text-xl">
                ✕
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-1">Имя</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-text"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-1">Реф-ID</label>
                <input
                  type="text"
                  value={formData.ref_id}
                  onChange={(e) => setFormData((p) => ({ ...p, ref_id: e.target.value }))}
                  placeholder="irina"
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-text"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-1">Coral реф-код</label>
                <input
                  type="text"
                  value={formData.coral_ref_code}
                  onChange={(e) => setFormData((p) => ({ ...p, coral_ref_code: e.target.value }))}
                  placeholder="550123456"
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-text"
                />
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="dist_active"
                  checked={formData.is_active}
                  onChange={(e) => setFormData((p) => ({ ...p, is_active: e.target.checked }))}
                  className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                />
                <label htmlFor="dist_active" className="text-sm font-medium text-text">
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
