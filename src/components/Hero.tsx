import { ShoppingBag, Bike, Star, MapPin, Clock, ShieldCheck } from 'lucide-react';

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#F4EFFF] pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#F4EFFF] via-[#F4EFFF] to-white" />
      <div className="absolute -right-24 top-24 -z-10 h-72 w-72 rounded-full bg-accent-200/30 blur-3xl" />
      <div className="absolute -left-24 top-40 -z-10 h-72 w-72 rounded-full bg-primary-200/40 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white/70 px-4 py-1.5 text-sm font-semibold text-primary-700 backdrop-blur">
            <MapPin className="h-4 w-4" />
            Serving Asaba + Environs
          </span>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-neutral-900 text-balance sm:text-5xl lg:text-6xl">
            Your Errands, Done in
            <span className="bg-gradient-to-r from-primary-600 to-primary-500 bg-clip-text text-transparent"> Asaba + Environs</span>
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-neutral-600">
            Anything you need, just send your list. A verified ChiFy Shopper will
            handle your order and deliver it straight to your doorstep.
          </p>
          <p className="mt-2 max-w-xl text-base font-medium text-primary-700">
            Send us any errand, we handle it.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#shopping-list"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary-600 px-7 py-4 text-base font-bold text-white shadow-xl shadow-primary-600/30 transition-all hover:-translate-y-0.5 hover:bg-primary-700"
            >
              <ShoppingBag className="h-5 w-5" />
              Send Shopping List Now
            </a>
            <a
              href="#shopper"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-accent-500 bg-white px-7 py-4 text-base font-bold text-accent-600 transition-all hover:-translate-y-0.5 hover:bg-accent-50"
            >
              <Bike className="h-5 w-5" />
              Become a ChiFy Shopper
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Stat icon={<Clock className="h-5 w-5" />} label="Fast delivery" value="Same-day" />
            <Stat icon={<ShieldCheck className="h-5 w-5" />} label="Verified" value="Trusted shoppers" />
            <Stat icon={<Star className="h-5 w-5" />} label="Rated" value="4.9/5 by users" />
          </div>
        </div>

        <div className="relative animate-fade-up [animation-delay:120ms]">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-100 text-primary-700">
        {icon}
      </span>
      <div className="leading-tight">
        <div className="text-sm font-bold text-neutral-900">{value}</div>
        <div className="text-xs text-neutral-500">{label}</div>
      </div>
    </div>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto max-w-md lg:max-w-none">
      <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-neutral-200 bg-white p-4 shadow-xl sm:block animate-float">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-500 text-white">
            <Bike className="h-5 w-5" />
          </div>
          <div>
            <div className="text-xs text-neutral-500">Your shopper</div>
            <div className="text-sm font-bold text-neutral-900">Tunde is on the way</div>
          </div>
        </div>
      </div>

      <div className="absolute -right-3 top-8 hidden rounded-2xl border border-neutral-200 bg-white p-3 shadow-xl sm:flex sm:items-center sm:gap-2 animate-float [animation-delay:1.5s]">
        <Star className="h-4 w-4 fill-accent-400 text-accent-400" />
        <span className="text-sm font-bold text-neutral-900">4.9</span>
        <span className="text-xs text-neutral-500">rating</span>
      </div>
    </div>
  );
}
