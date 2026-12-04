import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';

const links = [
  { label: 'How It Works', href: '#how' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Why ChiFy', href: '#why' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-[#f4eaff] transition-all duration-300 ${
        scrolled ? 'shadow-lg shadow-primary-900/10' : 'shadow-sm'
      }`}
    >
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
        <a href="#top" className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center leading-none">
          <Logo className="h-[68px] w-[218px] sm:h-20 sm:w-72" />
          <span className="mt-2 whitespace-nowrap text-[10px] font-extrabold tracking-tight text-primary-800 sm:text-xs">
            Welcome Home! Relax, ChiFy Has Got You.
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex lg:w-1/3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-neutral-600 transition-colors hover:text-primary-700"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center justify-end gap-3 lg:flex lg:w-1/3">
          <a
            href="#shopper"
            className="rounded-full px-4 py-2 text-sm font-semibold text-neutral-700 transition-colors hover:text-primary-700"
          >
            Become a Shopper
          </a>
          <a
            href="#shopping-list"
            className="rounded-full bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary-600/25 transition-all hover:-translate-y-0.5 hover:bg-primary-700"
          >
            Send Shopping List
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-14 w-14 items-center justify-center rounded-2xl text-primary-900 transition-colors hover:bg-white/60 lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-8 w-8 stroke-[3]" /> : <Menu className="h-8 w-8 stroke-[3]" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-neutral-100 bg-white px-4 pb-6 pt-2 lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-neutral-700 hover:bg-neutral-50"
              >
                {l.label}
              </a>
            ))}
            <div className="mt-3 flex flex-col gap-2">
              <a
                href="#shopper"
                onClick={() => setOpen(false)}
                className="rounded-full border border-neutral-200 px-5 py-2.5 text-center text-sm font-semibold text-neutral-800"
              >
                Become a Shopper
              </a>
              <a
                href="#shopping-list"
                onClick={() => setOpen(false)}
                className="rounded-full bg-primary-600 px-5 py-2.5 text-center text-sm font-semibold text-white"
              >
                Send Shopping List
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
