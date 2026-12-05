import { MessageCircle, ShoppingBag } from 'lucide-react';
import { WHATSAPP_LINK_NUMBER } from '@/lib/constants';

export function WhatsAppButton() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-20 z-[60] flex justify-center px-4 sm:bottom-6">
      <a
        href="#shopping-list"
        aria-label="Send your shopping list"
        className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-accent-500 px-5 py-3.5 text-sm font-extrabold text-neutral-950 shadow-2xl shadow-accent-500/30 transition-all hover:-translate-y-1 hover:bg-accent-400 sm:px-6 sm:text-base"
      >
        <ShoppingBag className="h-5 w-5" />
        Send Your List
      </a>
      <a
        href={`https://wa.me/${WHATSAPP_LINK_NUMBER}`}
        title="+234 802 502 9327"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with ChiFy on WhatsApp"
        className="pointer-events-auto absolute bottom-0 left-5 flex h-14 w-14 items-center justify-center rounded-full bg-primary-600 text-white shadow-2xl shadow-primary-600/40 transition-all hover:-translate-y-1 hover:scale-105"
      >
        <MessageCircle className="h-7 w-7" />
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-600 opacity-30" />
      </a>
    </div>
  );
}
