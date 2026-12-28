import Link from 'next/link';
import { display } from '@/lib/fonts';

const navigation = [
  { label: 'New Arrivals', href: '/new-arrivals' },
  { label: 'Shoes', href: '/shoes' },
  { label: 'Bags', href: '/bags' },
  { label: 'Collections', href: '/collections' },
];

export default function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-20 text-white">
      <div className="border-b border-white/15 py-2 text-center text-[10px] tracking-[0.25em]">
        DISCOVER THE LATEST COLLECTION
      </div>

      <div className="mx-auto grid max-w-[1600px] grid-cols-[1fr_auto] items-center gap-6 px-6 py-5 md:grid-cols-[1fr_auto_1fr] md:px-16">
        <Link href="/" aria-label="33Club home" className={`${display.className} text-4xl`}>
          33Club
        </Link>

        <nav aria-label="Main navigation" className="hidden gap-10 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm tracking-wide transition-opacity hover:opacity-60"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-6">
          <Link href="/search" aria-label="Search" className="hover:opacity-60">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
          </Link>
          <Link href="/cart" aria-label="Shopping bag, 0 items" className="relative hover:opacity-60">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M5 8h14l-1 13H6L5 8Z" />
              <path d="M9 10V6a3 3 0 0 1 6 0v4" />
            </svg>
            <span className="absolute -top-2 -right-2 flex size-4 items-center justify-center rounded-full bg-white text-[10px] text-black">
              0
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}