import { useEffect, useState } from 'react';
import { Menu, Sparkles, X } from 'lucide-react';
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
      className={`fixed inset-x-0 top-0 z-50 overflow-hidden rounded-b-[2rem] border-b border-white/20 bg-[radial-gradient(circle_at_18%_0%,rgba(190,128,255,0.95),transparent_34%),radial-gradient(circle_at_84%_18%,rgba(104,43,217,0.9),transparent_42%),linear-gradient(135deg,#32106f_0%,#6c2bd9_48%,#351074_100%)] transition-all duration-300 ${
        scrolled ? 'shadow-2xl shadow-primary-950/35' : 'shadow-xl shadow-primary-950/25'
      }`}
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-16 top-2 h-20 w-48 rounded-full bg-white/15 blur-2xl animate-[pulse_7s_ease-in-out_infinite]" />
        <div className="absolute -right-20 bottom-0 h-24 w-64 rounded-full bg-accent-300/20 blur-2xl animate-[pulse_9s_ease-in-out_infinite]" />
        <svg className="absolute bottom-0 left-0 h-14 w-full opacity-50" viewBox="0 0 1024 80" preserveAspectRatio="none">
          <path d="M0 48C150 84 276 14 438 42S760 86 1024 20V80H0Z" fill="#a96df2" fillOpacity=".38" />
          <path d="M0 66C170 98 300 32 454 56S778 94 1024 38V80H0Z" fill="#260750" fillOpacity=".32" />
        </svg>
        <Sparkles className="absolute left-[22%] top-4 h-3.5 w-3.5 text-white/75 animate-[pulse_4s_ease-in-out_infinite]" />
        <Sparkles className="absolute right-[24%] top-8 h-3 w-3 text-accent-200/80 animate-[pulse_5s_ease-in-out_infinite]" />
        <span className="absolute bottom-8 left-[9%] h-1.5 w-1.5 rounded-full bg-white/70 animate-[pulse_6s_ease-in-out_infinite]" />
      </div>

      <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-3.5 lg:px-8">
        <div className="flex items-center gap-5 lg:w-1/3">
          <button
            onClick={() => setOpen((value) => !value)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/60 bg-white/85 text-primary-900 shadow-lg shadow-primary-950/20 backdrop-blur transition-transform hover:scale-105 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5 stroke-[2.5]" /> : <Menu className="h-5 w-5 stroke-[2.5]" />}
          </button>
          <div className="hidden items-center gap-5 lg:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-white/85 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <a href="#top" className="relative flex min-w-0 flex-1 items-center justify-center gap-1.5 leading-none lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2">
          <span className="shrink-0 rounded-[1rem] border border-white/75 bg-white/90 px-1.5 py-1 shadow-xl shadow-primary-950/25 backdrop-blur sm:rounded-[1.1rem] sm:px-2 sm:py-1.5">
            <Logo className="h-8 w-20 object-contain sm:h-10 sm:w-32" />
          </span>
          <span className="max-w-[112px] rounded-xl border border-white/60 bg-white/85 px-2 py-1 text-center text-[8px] font-extrabold leading-[1.1] tracking-tight text-primary-950 shadow-lg shadow-primary-950/15 backdrop-blur sm:max-w-[158px] sm:rounded-full sm:px-3 sm:py-1.5 sm:text-[10px]">
            Welcome Home! Relax, ChiFy Has Got You.
          </span>
        </a>

        <div className="flex w-11 shrink-0 items-center justify-end gap-2 lg:w-1/3">
          <div className="hidden items-center justify-end gap-2 lg:flex">
          <a
            href="#shopper"
            className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white/85 transition-colors hover:bg-white/10 hover:text-white"
          >
            Become a Shopper
          </a>
          <a
            href="#shopping-list"
            className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-primary-800 shadow-lg shadow-primary-950/25 transition-all hover:-translate-y-0.5 hover:bg-primary-50"
          >
            Send Shopping List
          </a>
          </div>
        </div>
      </nav>

      {open && (
        <div className="relative z-10 border-t border-white/15 bg-primary-950/45 px-4 pb-5 pt-2 backdrop-blur-xl sm:px-6 lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-semibold text-white/90 hover:bg-white/10"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2">
              <a
                href="#shopper"
                onClick={() => setOpen(false)}
                className="rounded-full border border-white/35 px-5 py-2.5 text-center text-sm font-semibold text-white"
              >
                Become a Shopper
              </a>
              <a
                href="#shopping-list"
                onClick={() => setOpen(false)}
                className="rounded-full bg-white px-5 py-2.5 text-center text-sm font-semibold text-primary-800"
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
