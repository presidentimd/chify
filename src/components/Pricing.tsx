import { Tag, MapPin, Bike, Wrench } from 'lucide-react';
import { SERVICE_CHARGE_DISPLAY, DELIVERY_FEE_DISPLAY, TOTAL_FEES_DISPLAY } from '@/lib/constants';

export function Pricing() {
  return (
    <section id="pricing" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-primary-600">
            Pricing
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
            Transparent &amp; affordable
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            You pay for your items plus a service charge and delivery fee. No hidden charges, ever.
          </p>
        </div>

        <div className="mx-auto mt-14 max-w-5xl">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-neutral-200 bg-neutral-50 p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-100 text-primary-700">
                  <Tag className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-neutral-900">Item cost</h3>
              </div>
              <p className="mt-4 text-neutral-600">
                You pay exactly what your shopper pays for your items. We show you the receipts. No markups.
              </p>
              <div className="mt-5 rounded-2xl bg-white p-4 text-sm text-neutral-700">
                <span className="font-semibold text-neutral-900">You pay for what we buy.</span>{' '}
                Items total may be zero for non-shopping errands.
              </div>
            </div>

            <div className="rounded-3xl border border-neutral-200 bg-white p-8 shadow-md">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-100 text-accent-600">
                  <Wrench className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-neutral-900">Service charge</h3>
              </div>
              <div className="mt-4">
                <span className="font-display text-4xl font-extrabold text-accent-600">{SERVICE_CHARGE_DISPLAY}</span>
              </div>
              <p className="mt-3 text-neutral-600">
                A flat service charge added to every order. This covers the shopper's time and effort.
              </p>
              <div className="mt-5 flex items-center gap-2 rounded-2xl bg-accent-50 p-4 text-sm text-accent-700">
                <span>Always added, every order.</span>
              </div>
            </div>

            <div className="relative rounded-3xl border-2 border-primary-500 bg-white p-8 shadow-xl shadow-primary-900/10">
              <span className="absolute -top-3 right-6 rounded-full bg-primary-600 px-3 py-1 text-xs font-bold text-white">
                Delivery
              </span>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-100 text-primary-700">
                  <Bike className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-neutral-900">Delivery fee</h3>
              </div>
              <div className="mt-4">
                <span className="font-display text-4xl font-extrabold text-primary-700">{DELIVERY_FEE_DISPLAY}</span>
              </div>
              <p className="mt-3 text-neutral-600">
                Flat delivery fee for every order across Asaba + Environs.
              </p>
              <div className="mt-5 flex items-center gap-2 rounded-2xl bg-primary-50 p-4 text-sm text-primary-800">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>Always added, every order.</span>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-2xl bg-neutral-50 p-6 text-center">
            <p className="text-sm font-semibold text-neutral-700">
              Total fees = Service Charge {SERVICE_CHARGE_DISPLAY} + Delivery Fee {DELIVERY_FEE_DISPLAY} = {' '}
              <span className="text-primary-700">{TOTAL_FEES_DISPLAY}</span>
            </p>
            <p className="mt-2 text-sm text-neutral-500">
              Example: NGN 15,000 items + {TOTAL_FEES_DISPLAY} fees = NGN 18,000 total.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
