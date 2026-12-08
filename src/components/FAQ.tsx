import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    q: 'How do I pay?',
    a: 'You pay for your items plus a service charge based on your load size (from NGN 1,500) and a delivery fee your ChiFy Shopper confirms based on the distance from the purchase point to your address. Payment details are shared with you on WhatsApp before delivery. You can pay via transfer or cash on delivery, depending on what works for you.',
  },
  {
    q: 'How fast is delivery?',
    a: 'For urgent orders, we aim to deliver within 1–2 hours. Most same-day orders arrive within a few hours. You can also schedule a delivery for a future time that suits you.',
  },
  {
    q: 'What areas do you cover?',
    a: 'ChiFy serves Asaba + Environs. If you are within Asaba or the surrounding areas, we have got you covered.',
  },
  {
    q: 'Who handles my errand?',
    a: 'A verified ChiFy Shopper in your area is assigned to your list. They handle your errand exactly as listed and deliver to your doorstep. You can chat with them on WhatsApp throughout.',
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-neutral-50 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-primary-600">
            FAQ
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            Everything you need to know about running errands with ChiFy.
          </p>
        </div>

        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={`overflow-hidden rounded-2xl border bg-white transition-all ${
                  isOpen ? 'border-primary-300 shadow-md' : 'border-neutral-200'
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className={`h-5 w-5 shrink-0 ${isOpen ? 'text-primary-600' : 'text-neutral-400'}`} />
                    <span className="font-bold text-neutral-900">{f.q}</span>
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-neutral-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 pl-14 leading-relaxed text-neutral-600">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
