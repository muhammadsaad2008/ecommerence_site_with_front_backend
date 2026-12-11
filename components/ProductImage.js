import { CATEGORY_STYLE, PRODUCT_IMAGE_FALLBACKS } from '@/lib/format';

export default function ProductImage({ product, className = '' }) {
  const categoryStyle = CATEGORY_STYLE[product.category] || CATEGORY_STYLE.Jackets;
  return (
    <img
      src={product.image || PRODUCT_IMAGE_FALLBACKS[product.name] || categoryStyle.image}
      alt={product.name}
      loading="lazy"
      className={`h-full w-full bg-orange-100 object-cover ${className}`}
    />
  );
}