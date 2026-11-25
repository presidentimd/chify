import { ShoppingBag, MessageCircle, Mail, MapPin } from 'lucide-react';
import { Logo } from './Logo';
import { WHATSAPP_LINK_NUMBER, WHATSAPP_DISPLAY_NUMBER } from '@/lib/constants';

export function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-400">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo light />
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              ChiFy Group handles all your errands and general services in Asaba + Environs.
              Send us any list and our verified shoppers will handle it and deliver
              to your doorstep — fast, trusted and affordable.
            </p>
            <a
              href="#shopping-list"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
            >
              <ShoppingBag className="h-4 w-4" />
              Send Shopping List
            </a>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Explore</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><a href="#how" className="hover:text-primary-400">How It Works</a></li>
              <li><a href="#services" className="hover:text-primary-400">Services</a></li>
              <li><a href="#pricing" className="hover:text-primary-400">Pricing</a></li>
              <li><a href="#why" className="hover:text-primary-400">Why ChiFy</a></li>
              <li><a href="#faq" className="hover:text-primary-400">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary-400" />
                <a href="mailto:info@chify.com.ng" className="hover:text-primary-400">info@chify.com.ng</a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-primary-400" />
                <a href={`https://wa.me/${WHATSAPP_LINK_NUMBER}`} target="_blank" rel="noopener noreferrer" className="hover:text-primary-400">{WHATSAPP_DISPLAY_NUMBER}</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary-400" />
                Asaba + Environs
              </li>
            </ul>
            <a
              href="#shopper"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary-600/25 transition-colors hover:bg-primary-700"
            >
              Become a ChiFy Shopper
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm sm:flex-row">
          <p>© {new Date().getFullYear()} ChiFy Group. All rights reserved.</p>
          <p className="text-neutral-500">chify.com.ng — Errands &amp; Delivery in Asaba + Environs</p>
        </div>
      </div>
    </footer>
  );
}
