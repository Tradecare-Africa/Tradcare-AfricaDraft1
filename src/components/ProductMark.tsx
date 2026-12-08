import Image from 'next/image';
import { PRODUCT_ICONS, PRODUCT_LOGOS, PRODUCT_MARKS } from '@/lib/productIcons';

/** Products whose full logo is shown, at the tile's height, when the mark is plain (no tile). */
const PLAIN_FULL_LOGO = new Set(['zaosafi']);

/**
 * A product's logo mark in a square tile, or its icon when the product has no logo yet.
 * `className` sizes the tile; `iconClassName` styles the fallback icon tile (colours).
 */
export function ProductMark({ slug, className = 'h-11 w-11', iconClassName = 'bg-product-tint text-product-ink', iconSize = 'h-6 w-6', plain = false }: {
  slug: string; className?: string; iconClassName?: string; iconSize?: string;
  /** Show the logo on its own, without the white bordered tile around it. */
  plain?: boolean;
}) {
  if (plain && PLAIN_FULL_LOGO.has(slug) && PRODUCT_LOGOS[slug]) {
    const logo = PRODUCT_LOGOS[slug]!;
    // Keep the tile's height but let the width follow the logo's shape.
    const sized = className.replace(/(^|\s)w-\S+/g, ' ');
    return (
      <span className={`flex shrink-0 items-center ${sized}`}>
        <Image src={logo.src} alt="" width={logo.width} height={logo.height} className="h-full w-auto max-w-full object-contain object-left" />
      </span>
    );
  }
  const mark = PRODUCT_MARKS[slug];
  if (mark) {
    return (
      <span className={`flex shrink-0 items-center justify-center ${plain ? '' : 'overflow-hidden rounded-lg border border-line bg-white p-1'} ${className}`}>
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
