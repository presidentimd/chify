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
      className={`fixed inset-x-0 top-0 z-50 overflow-hidden bg-[radial-gradient(circle_at_50%_0%,#fbf7ff_0%,#efe1ff_48%,#cba7f0_100%)] transition-all duration-300 ${
        scrolled ? 'shadow-lg shadow-primary-900/20' : 'shadow-md shadow-primary-900/10'
      }`}
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -bottom-20 -left-24 h-48 w-96 rotate-6 rounded-[50%] bg-primary-700/25 blur-xl" />
        <div className="absolute -bottom-24 -right-24 h-52 w-96 -rotate-6 rounded-[50%] bg-primary-800/25 blur-xl" />
        <svg className="absolute bottom-0 left-0 h-20 w-full" viewBox="0 0 1024 80" preserveAspectRatio="none">
          <path d="M0 52C150 92 268 7 438 42S750 86 1024 24V80H0Z" fill="#6c2bd9" fillOpacity=".18" />
          <path d="M0 66C175 100 292 30 452 55S770 96 1024 40V80H0Z" fill="#6c2bd9" fillOpacity=".22" />
        </svg>
        <div className="absolute inset-x-0 bottom-0 h-1 bg-primary-800/80" />
      </div>

      <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
        <div className="flex items-center gap-8 lg:w-1/3">
          <button
            onClick={() => setOpen((value) => !value)}
            className="flex h-14 w-14 items-center justify-center rounded-2xl text-primary-900 transition-colors hover:bg-white/50 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-8 w-8 stroke-[3]" /> : <Menu className="h-8 w-8 stroke-[3]" />}
          </button>
          <div className="hidden items-center gap-6 lg:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-primary-950/75 transition-colors hover:text-primary-800"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <a href="#top" className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center leading-none">
          <Logo className="h-[68px] w-[218px] sm:h-20 sm:w-72" />
          <span className="mt-2 whitespace-nowrap text-[10px] font-extrabold tracking-tight text-primary-950 sm:text-xs">
            Welcome Home! Relax, ChiFy Has Got You.
          </span>
        </a>

        <div className="hidden items-center justify-end gap-3 lg:flex lg:w-1/3">
          <a
            href="#shopper"
            className="rounded-full px-4 py-2 text-sm font-semibold text-primary-950/80 transition-colors hover:text-primary-800"
          >
            Become a Shopper
          </a>
          <a
            href="#shopping-list"
            className="rounded-full bg-primary-700 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary-900/25 transition-all hover:-translate-y-0.5 hover:bg-primary-800"
          >
            Send Shopping List
          </a>
        </div>
      </nav>

      {open && (
        <div className="relative z-10 border-t border-primary-900/10 bg-[#f3e7ff]/95 px-4 pb-6 pt-2 backdrop-blur sm:px-6 lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-semibold text-primary-950/80 hover:bg-white/60"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 flex flex-col gap-2">
              <a
                href="#shopper"
                onClick={() => setOpen(false)}
                className="rounded-full border border-primary-900/20 px-5 py-2.5 text-center text-sm font-semibold text-primary-950"
              >
                Become a Shopper
              </a>
              <a
                href="#shopping-list"
                onClick={() => setOpen(false)}
                className="rounded-full bg-primary-700 px-5 py-2.5 text-center text-sm font-semibold text-white"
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
