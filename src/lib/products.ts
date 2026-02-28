import { Product } from './types';
import { mockProducts } from './mock-data';

// For MVP: use mock data. Replace with Supabase queries later.
export async function getProducts(): Promise<Product[]> {
  // TODO: Replace with Supabase query
  // const { data } = await supabase.from('products').select('*').eq('is_active', true).order('sort_order');
  return mockProducts.filter(p => p.is_active);
}

export async function getProductsByStep(step: number): Promise<Product[]> {
  const products = await getProducts();
  return products.filter(p => p.step === step);
}

export async function getProductsBySlugs(slugs: string[]): Promise<Product[]> {
  const products = await getProducts();
  return products.filter(p => slugs.includes(p.slug));
}

export function getProductBySlug(slug: string): Product | undefined {
  return mockProducts.find(p => p.slug === slug);
}

export function formatProductsForAI(products: Product[]): string {
  return products.map(p =>
    `- ${p.name} (${p.slug}): ${p.description}. Категория: ${p.category}, Шаг: ${p.step}. Ключевые слова: ${p.keywords.join(', ')}`
  ).join('\n');
}
