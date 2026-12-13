import { ShoppingBag } from 'lucide-react';
import { scrollToForm } from '@/lib/scrollToForm';
import { WHATSAPP_LINK_NUMBER } from '@/lib/constants';

const waUrl = `https://wa.me/${WHATSAPP_LINK_NUMBER}?text=${encodeURIComponent('Hello Chify, I want to send my errand list')}`;

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

export function WhatsAppButton() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-20 z-[60] flex justify-center px-4 sm:bottom-6">
      <div className="pointer-events-auto flex flex-nowrap items-center justify-center gap-2 rounded-full border border-neutral-200/60 bg-white/85 p-1.5 pl-2 shadow-2xl shadow-primary-900/20 backdrop-blur sm:gap-3">
        <a
          href={waUrl}
          title="Chat with ChiFy on WhatsApp"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with ChiFy on WhatsApp"
          className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/40 transition-all hover:scale-105"
        >
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-30" />
          <WhatsAppGlyph className="relative h-6 w-6" />
        </a>
        <button
          type="button"
          onClick={() => scrollToForm('errand-form')}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-accent-500 px-3.5 py-2.5 text-[13px] font-extrabold text-neutral-950 transition-all hover:bg-accent-400 sm:px-4 sm:text-sm"
        >
          <ShoppingBag className="h-4 w-4" />
          Send Your List
        </button>
        <a
          href="https://www.netlify.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-neutral-950 px-2.5 py-2 text-[10px] font-semibold text-white transition-colors hover:bg-neutral-800 sm:gap-1.5 sm:px-3 sm:text-[11px]"
        >
          Powered by Netlify
        </a>
      </div>
    </div>
  );
}
