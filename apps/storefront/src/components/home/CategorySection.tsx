import Image from 'next/image';
import Link from 'next/link';
import { display } from '@/lib/fonts';

const categories = [
  { title: 'Shoes', href: '/shoes', image: '/images/home/category-shoes.jpg' },
  { title: 'Bags', href: '/bags', image: '/images/home/category-bags.jpg' },
  { title: 'New Arrivals', href: '/new-arrivals', image: '/images/home/category-new.png' },
];

export default function CategorySection() {
  return (
    <section className="bg-[#F8F7F4] text-[#292526]">
      <div className="mx-auto max-w-[1600px] px-6 py-20 md:px-16">
        <h2 className={`${display.className} mb-10 text-4xl md:text-5xl`}>Discover 33Club</h2>

        <div className="grid gap-5 md:grid-cols-3">
          {categories.map((category) => (
            <Link key={category.href} href={category.href} className="group block">
              <div className="relative aspect-4/5 overflow-hidden bg-white">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className={`${display.className} mt-4 text-3xl`}>{category.title}</h3>
              <span className="text-sm">Discover →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}  
