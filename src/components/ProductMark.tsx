import Image from 'next/image';
import { PRODUCT_ICONS, PRODUCT_MARKS } from '@/lib/productIcons';

/**
 * A product's logo mark in a square tile, or its icon when the product has no logo yet.
 * `className` sizes the tile; `iconClassName` styles the fallback icon tile (colours).
 */
export function ProductMark({ slug, className = 'h-11 w-11', iconClassName = 'bg-product-tint text-product-ink', iconSize = 'h-6 w-6' }: {
  slug: string; className?: string; iconClassName?: string; iconSize?: string;
}) {
  const mark = PRODUCT_MARKS[slug];
  if (mark) {
    return (
      <span className={`flex shrink-0 items-center justify-center overflow-hidden rounded-lg border border-line bg-white p-1 ${className}`}>
        <Image src={mark.src} alt="" width={mark.width} height={mark.height} className="h-full w-full object-contain" />
      </span>
    );
  }
  const Icon = PRODUCT_ICONS[slug];
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-lg ${iconClassName} ${className}`}>
      <Icon className={iconSize} aria-hidden="true" />
    </span>
  );
}
