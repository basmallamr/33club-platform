import Link from 'next/link';
import { display } from '@/lib/fonts';

export default function HeroSection() {
  return (
    <section className="relative flex h-svh min-h-[600px] items-center overflow-hidden bg-[#3d1838]">
      <div
        className="absolute inset-0 bg-cover bg-[position:72%_center]"
        style={{ backgroundImage: "url('/images/home/hero.jpg')" }}
      />
      <div className="absolute inset-0 bg-linear-to-r from-black/35 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pt-20 text-white md:px-16">
        <p className="mb-6 text-xs tracking-[0.3em]">NEW COLLECTION</p>
        <h1 className={`${display.className} mb-8 text-6xl leading-none md:text-8xl`}>
          Step into
          <br />
          Your Style
        </h1>
        <Link href="/new-arrivals" className="inline-block border-b border-white/70 pb-2 text-base">
          Explore Collection →
        </Link>
      </div>
    </section>
  );
}