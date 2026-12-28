import Image from 'next/image';
import Link from 'next/link';
import { display } from '@/lib/fonts';

export default function EditSection() {
  return (
    <section className="bg-[#F8F7F4]">
      <div className="mx-auto grid max-w-[1600px] px-6 pb-20 md:grid-cols-2 md:px-16">
        <div className="relative aspect-4/3 bg-white md:aspect-auto md:min-h-[520px]">
          <Image
            src="/images/home/category-new.png"
            alt="Burgundy suede shoulder bag"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-contain p-4"
          />
        </div>

        <div className="flex flex-col items-start justify-center bg-[#512B40] px-8 py-16 text-white md:px-16">
          <p className="text-xs uppercase tracking-[0.3em] text-white/70">The 33Club Edit</p>
          <h2 className={`${display.className} mt-4 text-5xl leading-tight md:text-6xl`}>
            The Burgundy
            <br />
            Season
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/80">
            Deep, warm tones for winter. Discover the boots and bags that complete your look.
          </p>
          <Link href="/collections" className="mt-8 border-b border-white pb-1 text-sm">
            Shop the Edit →
          </Link>
        </div>
      </div>
    </section>
  );
}