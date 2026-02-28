'use client';

import Image from 'next/image';
import { ReportStep, Product } from '@/lib/types';
import ProductCard from './ProductCard';

interface StepTimelineProps {
  steps: ReportStep[];
  products: Product[];
}

const stepPhotos: Record<number, string> = {
  1: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=800&q=80', // glass of water with lemon
  2: 'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=800&q=80', // green detox smoothie
  3: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80', // healthy food bowl
  4: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80', // yoga meditation
};

export default function StepTimeline({ steps, products }: StepTimelineProps) {
  return (
    <div className="space-y-0">
      {/* Horizontal step indicators */}
      <div className="flex items-center justify-center gap-0 mb-12">
        {steps.map((step, idx) => (
          <div key={step.step} className="flex items-center">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-primary text-white flex items-center justify-center font-heading text-xl md:text-2xl">
                {step.step}
              </div>
              <span className="text-[10px] uppercase tracking-wider text-text-secondary mt-2 text-center max-w-[80px] leading-tight hidden sm:block">
                {step.title}
              </span>
            </div>
            {idx < steps.length - 1 && (
              <div className="w-8 md:w-16 h-[2px] bg-primary/20 mx-1 md:mx-2 -mt-5 sm:-mt-0" />
            )}
          </div>
        ))}
      </div>

      {/* Step cards */}
      <div className="space-y-16">
        {steps.map((step, idx) => {
          const stepProducts = products.filter((p) =>
            step.products.includes(p.slug)
          );
          const isEven = idx % 2 === 0;
          const photo = stepPhotos[step.step] || stepPhotos[1];

          return (
            <div
              key={step.step}
              className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-6 md:gap-10`}
            >
              {/* Photo side */}
              <div className="md:w-2/5 shrink-0">
                <div className="relative aspect-[4/3] overflow-hidden bg-surface-alt">
                  <Image
                    src={photo}
                    alt={step.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 40vw"
                    unoptimized
                  />
                  {/* Step number overlay */}
                  <div className="absolute top-4 left-4 w-12 h-12 bg-primary text-white flex items-center justify-center font-heading text-2xl">
                    {step.step}
                  </div>
                </div>
              </div>

              {/* Content side */}
              <div className="flex-1">
                <span className="category-label">Шаг {step.step}</span>
                <h3 className="font-heading text-2xl md:text-3xl text-text mt-1 mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed mb-6 max-w-lg">
                  {step.description}
                </p>

                {/* Product cards grid */}
                <div className="grid grid-cols-2 gap-4">
                  {stepProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
