import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Chioma O.',
    area: 'Nnebisi Rd, Asaba',
    text: 'ChiFy saved my day. I sent my errand list from work and everything was at my door before I got home. The shopper even sent photos of the tomatoes!',
    rating: 5,
  },
  {
    name: 'Emeka N.',
    area: 'Ogbeogonogo, Asaba',
    text: 'No more market wahala. I just WhatsApp my list and ChiFy handles it. The delivery fee is fair and the items are always correct.',
    rating: 5,
  },
  {
    name: 'Aisha B.',
    area: 'Abeke, Asaba',
    text: 'I use ChiFy for my pharmacy runs now. Fast, reliable and the real-time updates on WhatsApp make me trust them completely.',
    rating: 5,
  },
  {
    name: 'Tunde A.',
    area: 'DBS Rd, Asaba',
    text: 'Becoming a ChiFy Shopper gave me extra income on my own schedule. The team is supportive and payments are prompt.',
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-primary-600">
            Testimonials
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
            Loved by Asaba customers
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            Real stories from people who let ChiFy handle their errands.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="flex flex-col rounded-3xl border border-neutral-200 bg-neutral-50 p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <Quote className="h-7 w-7 text-primary-300" />
              <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-700">
                "{t.text}"
              </p>
              <div className="mt-4 flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent-400 text-accent-400" />
                ))}
              </div>
              <div className="mt-3 border-t border-neutral-200 pt-3">
                <div className="text-sm font-bold text-neutral-900">{t.name}</div>
                <div className="text-xs text-neutral-500">{t.area}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
