'use client';
import Link from 'next/link';
import ProductImage from './ProductImage';
import { useCart } from '@/context/CartContext';
import { money } from '@/lib/format';

export default function ProductCard({ product }) {
  const { add } = useCart();
  const out = product.stock <= 0;

  return (
    <div className="flex flex-col overflow-hidden rounded-lg border border-orange-200 bg-white">
      <Link
        href={`/products/${product._id}`}
        className="block aspect-square overflow-hidden bg-orange-100"
      >
        <ProductImage product={product} />
      </Link>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <p className="text-sm text-stone-500">
          {product.category}
          {product.brand ? `, ${product.brand}` : ''}
        </p>
        <Link
          href={`/products/${product._id}`}
          className="font-display text-lg font-semibold leading-snug text-stone-800 transition-colors hover:text-orange-800"
        >
          {product.name}
        </Link>
        <p className="mt-1 font-semibold text-stone-900">{money(product.price)}</p>
        {!out && product.stock <= 5 && (
          <p className="text-sm text-red-800">Only {product.stock} left</p>
        )}
        <button
          className="mt-3 rounded-md bg-orange-800 px-4 py-2 font-medium text-white transition-colors hover:bg-orange-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-800 disabled:cursor-not-allowed disabled:bg-stone-300 disabled:text-stone-500"
          disabled={out}
          onClick={() => add(product, 1)}
        >
          {out ? 'Sold out' : 'Add to cart'}
        </button>
      </div>
    </div>
  );
}