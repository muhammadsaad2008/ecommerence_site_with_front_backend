'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { CATEGORIES } from '@/lib/format';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const router = useRouter();

  return (
    <header className="border-b border-orange-200 bg-orange-50">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3">
        <Link href="/" className="font-display text-2xl font-bold text-orange-900">
          Z-Store
        </Link>

        <nav
          className="hidden items-center gap-5 text-sm text-stone-600 md:flex"
          aria-label="Categories"
        >
          {CATEGORIES.map((c) => (
            <Link
              key={c}
              href={`/products?category=${c}`}
              className="transition-colors hover:text-orange-800"
            >
              {c}
            </Link>
          ))}
        </nav>

        <nav className="flex items-center gap-4 text-sm text-stone-700" aria-label="Account">
          <Link href="/products" className="transition-colors hover:text-orange-800">
            Shop
          </Link>
          {user ? (
            <>
              <Link href="/orders" className="transition-colors hover:text-orange-800">
                My orders
              </Link>
              {user.isAdmin && (
                <Link href="/admin" className="transition-colors hover:text-orange-800">
                  Admin
                </Link>
              )}
              <button
                className="transition-colors hover:text-orange-800"
                onClick={() => {
                  logout();
                  router.push('/');
                }}
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="transition-colors hover:text-orange-800">
                Log in
              </Link>
              <Link href="/register" className="transition-colors hover:text-orange-800">
                Sign up
              </Link>
            </>
          )}
          <Link
            href="/cart"
            className="rounded-md bg-orange-800 px-4 py-2 font-medium text-white transition-colors hover:bg-orange-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-800"
          >
            Cart ({count})
          </Link>
        </nav>
      </div>
    </header>
  );
}