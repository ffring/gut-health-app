'use client';

const REF_KEY = 'gut_health_ref_id';

export function saveRefFromUrl() {
  if (typeof window === 'undefined') return;
  const params = new URLSearchParams(window.location.search);
  const ref = params.get('ref');
  if (ref) {
    localStorage.setItem(REF_KEY, ref);
  }
}

export function getRefId(): string {
  if (typeof window === 'undefined') return '';
  return localStorage.getItem(REF_KEY) || '';
}

export function buildProductUrl(shopPath: string, refId?: string): string {
  const ref = refId || getRefId() || process.env.NEXT_PUBLIC_DEFAULT_REF_ID || '';
  const base = `https://coralclub.ru${shopPath}`;
  return ref ? `${base}?REF_CODE=${ref}` : base;
}
