'use client';

import Image from 'next/image';
import { Product } from '@/lib/types';
import { buildProductUrl } from '@/lib/ref';
import { trackEvent } from '@/lib/analytics';

interface ProductCardProps {
  product: Product;
  recommended?: boolean;
}

export default function ProductCard({ product, recommended = true }: ProductCardProps) {
  const handleClick = () => {
    trackEvent('product_clicked', { product_id: product.id, product_name: product.name });
    const url = buildProductUrl(product.shop_path);
    window.open(url, '_blank', 'noopener');
  };

  const discount = Math.round((1 - product.price_club / product.price_retail) * 100);
  const imgSrc = product.image_url;

  return (
    <div className="bg-surface border border-[#EEEEEE] overflow-hidden flex flex-col group">
      {/* Image area — square, gray bg, no border-radius */}
      <div className="relative aspect-square bg-surface-alt flex items-center justify-center overflow-hidden">
        <Image
          src={imgSrc}
          alt={product.name}
          fill
          className="object-cover opacity-80 group-hover:opacity-100 transition-opacity"
          sizes="(max-width: 640px) 50vw, 250px"
          unoptimized
        />
        {recommended && (
          <span className="absolute top-3 left-3 bg-accent text-white text-[10px] font-medium uppercase tracking-wider px-2 py-1 z-10">
            Рекомендовано
          </span>
        )}
      </div>

      {/* Info below */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-medium text-text text-sm font-body">{product.name}</h3>
        <p className="text-xs text-text-secondary mt-1 flex-1 leading-relaxed">
          {product.description}
        </p>

        {/* Price row */}
        <div className="flex items-baseline gap-2 mt-3">
          <span className="text-lg font-bold text-text">{product.price_club} &#8381;</span>
          <span className="text-sm text-text-secondary line-through">{product.price_retail} &#8381;</span>
          <span className="text-[10px] bg-accent text-white px-1.5 py-0.5 font-medium ml-auto">
            -{discount}%
          </span>
        </div>

        {/* CTA — text link, not button */}
        <button
          onClick={handleClick}
          className="mt-3 w-full bg-[#006B5B] text-white text-sm font-medium py-2.5 rounded-lg text-center active:opacity-90 transition-opacity cursor-pointer"
        >
          Подробнее &rarr;
        </button>
      </div>
    </div>
  );
}
