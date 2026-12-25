import { useState } from 'react';
import { UtensilsCrossed, Coffee, IceCreamBowl, Soup, Sparkles } from 'lucide-react';
import type { MenuCategory } from '../config/kitchen';

interface SafeImageProps {
  src?: string;
  alt: string;
  category?: MenuCategory;
  className?: string;
  loading?: 'lazy' | 'eager';
}

function CategoryGlyph({ category }: { category?: MenuCategory }) {
  const props = { className: 'h-7 w-7 text-[#9A3412]/70', strokeWidth: 1.5 };
  switch (category) {
    case 'Drinks':
      return <Coffee {...props} />;
    case 'Desserts':
      return <IceCreamBowl {...props} />;
    case 'Combos':
      return <Soup {...props} />;
    case 'Starters':
      return <Sparkles {...props} />;
    default:
      return <UtensilsCrossed {...props} />;
  }
}

export function SafeImage({
  src,
  alt,
  category,
  className = 'h-full w-full object-cover',
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#F3ECE3] px-4 text-center"
        role="img"
        aria-label={alt}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E5DACB] bg-[#FBF7F2]">
          <CategoryGlyph category={category} />
        </div>
        <span className="line-clamp-2 max-w-[16ch] text-xs font-medium text-[#5C4F45]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
