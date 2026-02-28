'use client';

import { useState } from 'react';
import { Product } from '@/lib/types';
import { mockProducts } from '@/lib/mock-data';

const CATEGORY_LABELS: Record<string, string> = {
  hydration: 'Гидратация',
  detox: 'Детокс',
  nutrition: 'Питание',
  protection: 'Защита',
};

const CATEGORIES = ['hydration', 'detox', 'nutrition', 'protection'] as const;
const STEPS = [1, 2, 3, 4];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[а-яё]/g, (ch) => {
      const map: Record<string, string> = {
        а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'zh',
        з: 'z', и: 'i', й: 'j', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o',
        п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'ts',
        ч: 'ch', ш: 'sh', щ: 'sch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya',
      };
      return map[ch] || ch;
    })
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const emptyProduct: Omit<Product, 'id' | 'created_at' | 'updated_at'> = {
  slug: '',
  name: '',
  description: '',
  full_description: '',
  price_club: 0,
  price_retail: 0,
  image_url: '',
  category: 'hydration',
  step: 1,
  shop_path: '',
  keywords: [],
  for_avatars: ['all'],
  sort_order: 0,
  is_active: true,
};

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState(emptyProduct);
  const [keywordsText, setKeywordsText] = useState('');

  const openCreate = () => {
    setFormData(emptyProduct);
    setKeywordsText('');
    setIsCreating(true);
    setEditingProduct(null);
  };

  const openEdit = (product: Product) => {
    setFormData({
      slug: product.slug,
      name: product.name,
      description: product.description,
      full_description: product.full_description,
      price_club: product.price_club,
      price_retail: product.price_retail,
      image_url: product.image_url,
      category: product.category,
      step: product.step,
      shop_path: product.shop_path,
      keywords: product.keywords,
      for_avatars: product.for_avatars,
      sort_order: product.sort_order,
      is_active: product.is_active,
    });
    setKeywordsText(product.keywords.join(', '));
    setEditingProduct(product);
    setIsCreating(false);
  };

  const closeForm = () => {
    setEditingProduct(null);
    setIsCreating(false);
  };

  const handleNameChange = (name: string) => {
    setFormData((prev) => ({
      ...prev,
      name,
      slug: isCreating ? slugify(name) : prev.slug,
    }));
  };

  const handleSave = () => {
    const keywords = keywordsText
      .split(',')
      .map((k) => k.trim())
      .filter(Boolean);
    const now = new Date().toISOString();

    if (isCreating) {
      const newProduct: Product = {
        ...formData,
        keywords,
        id: `prod-${Date.now()}`,
        created_at: now,
        updated_at: now,
      };
      setProducts((prev) => [...prev, newProduct]);
    } else if (editingProduct) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editingProduct.id
            ? { ...p, ...formData, keywords, updated_at: now }
            : p
        )
      );
    }
    closeForm();
  };

  const handleDelete = (id: string) => {
    if (confirm('Удалить продукт?')) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const showForm = isCreating || editingProduct !== null;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Продукты</h1>
          <p className="text-text-secondary mt-1">Управление каталогом продуктов</p>
        </div>
        <button
          onClick={openCreate}
          className="bg-primary text-white px-4 py-2 rounded-xl font-medium hover:opacity-90 transition-opacity"
        >
          + Добавить продукт
        </button>
      </div>

      {/* Table */}
      <div className="bg-surface rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 text-left">
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Изображение</th>
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Название</th>
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Категория</th>
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Клубная цена</th>
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Розничная цена</th>
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Шаг</th>
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Активен</th>
                <th className="px-4 py-3 text-xs font-semibold text-text-secondary uppercase">Действия</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-t border-gray-100 hover:bg-gray-50/50">
                  <td className="px-4 py-3">
                    <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-xs text-text-secondary overflow-hidden">
                      {product.image_url ? (
                        <img src={product.image_url} alt="" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                      ) : (
                        '📦'
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm font-medium text-text">{product.name}</div>
                    <div className="text-xs text-text-secondary">{product.slug}</div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex px-2 py-0.5 rounded-full text-xs font-medium bg-primary-light text-primary">
                      {CATEGORY_LABELS[product.category]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-text">{product.price_club.toLocaleString('ru-RU')} ₽</td>
                  <td className="px-4 py-3 text-sm text-text-secondary">{product.price_retail.toLocaleString('ru-RU')} ₽</td>
                  <td className="px-4 py-3 text-sm text-text-secondary">{product.step}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex w-3 h-3 rounded-full ${
                        product.is_active ? 'bg-success' : 'bg-gray-300'
                      }`}
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => openEdit(product)}
                        className="text-xs text-primary hover:underline font-medium"
                      >
                        Изменить
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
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
          <div className="bg-surface rounded-2xl shadow-2xl w-full max-w-2xl mx-4 mb-10">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-lg font-bold text-text">
                {isCreating ? 'Новый продукт' : 'Редактирование продукта'}
              </h2>
              <button onClick={closeForm} className="text-text-secondary hover:text-text text-xl">
                ✕
              </button>
            </div>
            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text mb-1">Название</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleNameChange(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-text"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-1">Slug</label>
                  <input
                    type="text"
                    value={formData.slug}
                    onChange={(e) => setFormData((p) => ({ ...p, slug: e.target.value }))}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-text"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-1">Описание</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData((p) => ({ ...p, description: e.target.value }))}
                  rows={2}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-text resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-1">Полное описание</label>
                <textarea
                  value={formData.full_description}
                  onChange={(e) => setFormData((p) => ({ ...p, full_description: e.target.value }))}
                  rows={4}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-text resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text mb-1">Клубная цена (₽)</label>
                  <input
                    type="number"
                    value={formData.price_club}
                    onChange={(e) => setFormData((p) => ({ ...p, price_club: Number(e.target.value) }))}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-text"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-1">Розничная цена (₽)</label>
                  <input
                    type="number"
                    value={formData.price_retail}
                    onChange={(e) => setFormData((p) => ({ ...p, price_retail: Number(e.target.value) }))}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-text"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text mb-1">Категория</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData((p) => ({ ...p, category: e.target.value as Product['category'] }))}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-text bg-white"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {CATEGORY_LABELS[cat]}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-1">Шаг</label>
                  <select
                    value={formData.step}
                    onChange={(e) => setFormData((p) => ({ ...p, step: Number(e.target.value) }))}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-text bg-white"
                  >
                    {STEPS.map((s) => (
                      <option key={s} value={s}>
                        Шаг {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-1">Путь на coralclub.ru</label>
                <input
                  type="text"
                  value={formData.shop_path}
                  onChange={(e) => setFormData((p) => ({ ...p, shop_path: e.target.value }))}
                  placeholder="/shop/product.html"
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-text"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-1">URL изображения</label>
                <input
                  type="text"
                  value={formData.image_url}
                  onChange={(e) => setFormData((p) => ({ ...p, image_url: e.target.value }))}
                  placeholder="/products/image.jpg"
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-text"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-1">Ключевые слова (через запятую)</label>
                <input
                  type="text"
                  value={keywordsText}
                  onChange={(e) => setKeywordsText(e.target.value)}
                  placeholder="вода, минерализация, pH"
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-text"
                />
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="is_active"
                  checked={formData.is_active}
                  onChange={(e) => setFormData((p) => ({ ...p, is_active: e.target.checked }))}
                  className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                />
                <label htmlFor="is_active" className="text-sm font-medium text-text">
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
