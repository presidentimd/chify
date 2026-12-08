import { ShieldCheck, Zap, Receipt, MessageCircle, Smile } from 'lucide-react';

const reasons = [
  {
    icon: ShieldCheck,
    title: 'Trusted verified shoppers',
    desc: 'Every ChiFy Shopper is verified and rated. You are always in safe hands.',
  },
  {
    icon: Zap,
    title: 'Fast delivery',
    desc: 'Urgent, same-day, or scheduled — your list reaches you quickly.',
  },
  {
    icon: Receipt,
    title: 'You pay for what we buy',
    desc: 'No hidden markups. You see the real cost of your items plus clear fees.',
  },
  {
    icon: MessageCircle,
    title: 'Real-time updates on WhatsApp',
    desc: 'Track your order and chat with your shopper every step of the way.',
  },
  {
    icon: Smile,
    title: 'No stress of market wahala',
    desc: 'Skip the traffic, queues and hassle. We do the running around for you across Asaba + Environs.',
  },
];

export function WhyChiFy() {
  return (
    <section id="why" className="bg-neutral-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-neutral-200 bg-[#0e071c] shadow-xl shadow-primary-900/10">
          <img
            src="/4aad633b-7463-4feb-829d-9c2e933a3ca4.jpeg"
            alt="ChiFy brings joy in abundance"
            loading="lazy"
            className="mx-auto block max-h-[85vh] w-auto max-w-full object-contain"
          />
        </div>
        <div className="mx-auto mt-14 max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-primary-600">
            Why ChiFy
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
            Why Asaba + Environs chooses ChiFy
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            Built for the way Asaba runs errands — fast, trusted, and stress-free.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className={`rounded-3xl border border-neutral-200 bg-white p-7 ${
                i === 0 ? 'lg:col-span-1' : ''
              }`}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-700">
                <r.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-neutral-900">{r.title}</h3>
              <p className="mt-2 leading-relaxed text-neutral-600">{r.desc}</p>
            </div>
          ))}
          <div className="flex flex-col justify-center rounded-3xl bg-gradient-to-br from-primary-600 to-primary-800 p-7 text-white">
            <div className="font-display text-3xl font-extrabold">5,000+</div>
            <p className="mt-2 text-primary-100">errands completed across Asaba + Environs and counting.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
