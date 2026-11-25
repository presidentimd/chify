import { MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK_NUMBER } from '@/lib/constants';

export function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_LINK_NUMBER}`}
      title="+234 802 502 9327"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ChiFy on WhatsApp"
      className="fixed bottom-6 left-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-primary-600 text-white shadow-2xl shadow-primary-600/40 transition-all hover:-translate-y-1 hover:scale-105"
    >
      <MessageCircle className="h-7 w-7" />
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-600 opacity-30" />
    </a>
  );
}
