import Link from 'next/link';
import { FaFacebookF, FaInstagram } from 'react-icons/fa6';
import { display } from '@/lib/fonts';

const shopLinks = [
  { label: 'New Arrivals', href: '/new-arrivals' },
  { label: 'Shoes', href: '/shoes' },
  { label: 'Bags', href: '/bags' },
  { label: 'Collections', href: '/collections' },
];

const branches = [
  { name: 'Nasr City', map: 'https://www.google.com/maps?q=30.063047,31.338104' },
  { name: 'Shubra El-Kheima', map: '' },
  {
    name: 'Qalyoub',
    map: 'https://www.google.com/maps/search/?api=1&query=56H8%2BG89+Qalyub',
  },
];

const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/33clubstores', Icon: FaInstagram },
  { label: 'Facebook', href: 'https://www.facebook.com/share/1DtaR6w1kP/', Icon: FaFacebookF },
];

export default function Footer() {
  return (
    <footer className="bg-[#2A1622] text-white">
      <div className="mx-auto grid max-w-[1600px] gap-12 px-6 py-16 md:grid-cols-4 md:px-16">
        <div>
          <p className={`${display.className} text-4xl`}>33Club</p>
          <p className="mt-4 max-w-xs text-sm leading-7 text-white/70">
            Women&apos;s shoes and bags, chosen to complete your look.
          </p>
        </div>

        <nav aria-label="Shop">
          <h2 className="text-xs uppercase tracking-[0.25em] text-white/60">Shop</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {shopLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-xs uppercase tracking-[0.25em] text-white/60">Our Branches</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {branches.map((branch) => (
              <li key={branch.name}>
                {branch.map ? (
                  <a href={branch.map} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {branch.name} ↗
                  </a>
                ) : (
                  branch.name
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs uppercase tracking-[0.25em] text-white/60">Follow Us</h2>
          <div className="mt-5 flex gap-3">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 transition-colors hover:bg-white hover:text-[#2A1622]"
              >
                <Icon aria-hidden className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/15 px-6 py-6 text-center text-xs text-white/50">
        © 33Club. All rights reserved.
      </div>
    </footer>
  );
}