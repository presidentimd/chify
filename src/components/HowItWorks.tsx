import { ClipboardList, UserCheck, Bike } from 'lucide-react';

const steps = [
  {
    icon: ClipboardList,
    title: 'Send Your List',
    desc: 'Tell us what you need — groceries, market runs, food delivery, pharmacy runs, parcel pickup, bill payments, any errand. Drop your list and delivery address in Asaba + Environs.',
    accent: 'bg-primary-600',
    soft: 'bg-primary-50 text-primary-700',
  },
  {
    icon: UserCheck,
    title: 'We Assign A Shopper',
    desc: 'ChiFy connects your list to a nearby verified ChiFy Shopper and keeps you updated in real-time on WhatsApp.',
    accent: 'bg-accent-500',
    soft: 'bg-accent-50 text-accent-600',
  },
  {
    icon: Bike,
    title: 'We Handle & Deliver',
    desc: 'Your shopper handles everything exactly as listed and delivers to your doorstep fast. You pay for items + service charge + delivery fee.',
    accent: 'bg-primary-700',
    soft: 'bg-primary-50 text-primary-700',
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-neutral-200 bg-white shadow-xl shadow-primary-900/10">
          <img
            src="/db3eb536-ea4d-42c1-bcc9-47162798f9a2.jpeg"
            alt="ChiFy your personal shopper in Asaba"
            loading="lazy"
            className="mx-auto block max-h-[85vh] w-auto max-w-full object-contain"
          />
        </div>
        <div className="mx-auto mt-14 max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-primary-600">
            How ChiFy Works
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
            Errands made simple in 3 steps
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            No stress, no wahala. Just send your list and relax — ChiFy handles the rest across Asaba + Environs.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <div
              key={s.title}
              className="group relative rounded-3xl border border-neutral-200 bg-white p-8 transition-all hover:-translate-y-1 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-900/5"
            >
              <div className="absolute -top-4 left-8 flex h-8 w-8 items-center justify-center rounded-full bg-neutral-900 text-sm font-bold text-white">
                {i + 1}
              </div>
              <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${s.soft}`}>
                <s.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-neutral-900">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-neutral-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
