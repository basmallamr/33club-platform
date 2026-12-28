import Image from 'next/image';
import Link from 'next/link';
import { newArrivals } from '@/lib/demo-products';
import { display } from '@/lib/fonts';

export default function NewArrivalsSection() {
  return (
    <section className="bg-[#F8F7F4] text-[#292526]">
      <div className="mx-auto max-w-[1600px] px-6 pb-20 md:px-16">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <h2 className={`${display.className} text-4xl md:text-5xl`}>New Arrivals</h2>
            <p className="mt-2 text-sm text-[#292526]/70">The latest shoes and bags at 33Club.</p>
          </div>
          <Link href="/new-arrivals" className="shrink-0 border-b border-current pb-1 text-sm">
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
          {newArrivals.map((product) => (
            <Link key={product.slug} href={`/products/${product.slug}`} className="group block">
              <div className="relative aspect-square overflow-hidden bg-white">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-4 text-base">{product.name}</h3>
              <p className="mt-1 text-sm text-[#512B40]">EGP {product.price.toLocaleString('en-US')}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
} 