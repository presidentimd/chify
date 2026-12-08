import { Bike, Clock, MapPin, ShieldCheck, ShoppingBag, Star } from 'lucide-react';

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#f4e6ff] pb-12 pt-44 sm:pb-20 sm:pt-52">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#f4e6ff] via-[#f7edff] to-white" />
      <div className="absolute -right-24 top-24 -z-10 h-72 w-72 rounded-full bg-accent-200/35 blur-3xl" />
      <div className="absolute -left-24 top-52 -z-10 h-72 w-72 rounded-full bg-primary-200/45 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white/75 px-4 py-2 text-sm font-bold text-primary-700 shadow-sm backdrop-blur">
            <MapPin className="h-4 w-4" />
            Serving Asaba + Environs
          </div>
          <h1 className="mx-auto max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-neutral-950 text-balance sm:text-6xl">
            Your day, without the running around.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-neutral-600 sm:text-xl">
            Send us your list and a verified ChiFy Shopper will handle the market, the errands, and the delivery.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-2xl shadow-primary-900/15 sm:mt-14">
          <img
            src="/d836eeb6-b1d9-4bd4-bce4-2356d04f4565.jpeg"
            alt="Send us your list and relax with ChiFy Shopper"
            className="mx-auto block max-h-[85vh] w-auto max-w-full object-contain"
            fetchPriority="high"
          />
        </div>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <a href="#shopping-list" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-600 px-7 py-4 text-base font-bold text-white shadow-xl shadow-primary-600/25 transition-all hover:-translate-y-0.5 hover:bg-primary-700">
            <ShoppingBag className="h-5 w-5" />
            Send Your List
          </a>
          <a href="#shopper" className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-accent-500 bg-white px-7 py-4 text-base font-bold text-accent-700 transition-all hover:-translate-y-0.5 hover:bg-accent-50">
            <Bike className="h-5 w-5" />
            Join as Shopper
          </a>
        </div>

        <div className="mt-9 flex flex-wrap justify-center gap-x-8 gap-y-4">
          <Stat icon={<Clock className="h-5 w-5" />} label="Fast delivery" value="Same-day" />
          <Stat icon={<ShieldCheck className="h-5 w-5" />} label="Verified" value="Trusted shoppers" />
          <Stat icon={<Star className="h-5 w-5" />} label="Rated" value="4.9/5 by users" />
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
