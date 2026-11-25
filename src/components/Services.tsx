import { ShoppingBasket, Store, UtensilsCrossed, Pill, Package, ReceiptText } from 'lucide-react';

const services = [
  {
    icon: ShoppingBasket,
    title: 'Grocery Shopping',
    desc: 'Groceries and household essentials picked up from supermarkets and delivered to your door.',
  },
  {
    icon: Store,
    title: 'Market Runs',
    desc: 'Fresh produce from the local market — tomatoes, peppers, onions, fruits and more, sorted for you.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Food Delivery',
    desc: 'Hungry? We pick up food from your favourite spots and bring it hot to your doorstep.',
  },
  {
    icon: Pill,
    title: 'Pharmacy Runs',
    desc: 'Prescriptions and over-the-counter medicine picked up and delivered carefully.',
  },
  {
    icon: Package,
    title: 'Parcel Pickup & Delivery',
    desc: 'Need to send or receive a package? We pick it up and deliver it across Asaba + Environs.',
  },
  {
    icon: ReceiptText,
    title: 'Bill Payments',
    desc: 'Electricity, data, airtime and other bills — we handle the payments so you do not have to queue.',
  },
];

export function Services() {
  return (
    <section id="services" className="bg-neutral-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-primary-600">
            Our Services
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
            All your errands, handled
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            From groceries to bill payments — one list covers any errand in Asaba + Environs.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.title}
              className="group rounded-3xl border border-neutral-200 bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary-900/5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-700 transition-colors group-hover:bg-primary-600 group-hover:text-white">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-neutral-900">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-neutral-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
