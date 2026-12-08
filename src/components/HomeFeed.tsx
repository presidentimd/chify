import { useState, type ReactNode } from 'react';
import {
  ArrowRight,
  Bike,
  Building2,
  Car,
  ChevronRight,
  CookingPot,
  Fuel,
  Hotel,
  MapPin,
  Package,
  Pill,
  Plane,
  Printer,
  ReceiptText,
  ShoppingBasket,
  Store,
  UtensilsCrossed,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const filters = ['All', 'Market', 'Food', 'Errands', 'Pharmacy', 'More'] as const;
type Filter = (typeof filters)[number];

type ServiceCard = {
  title: string;
  category: Filter;
  description: string;
  icon: LucideIcon;
  tone: string;
};

const serviceCards: ServiceCard[] = [
  { title: 'Market Runs', category: 'Market', description: 'Fresh picks, sorted and delivered.', icon: Store, tone: 'bg-[#6c2bd9]' },
  { title: 'Food Delivery', category: 'Food', description: 'Your favourite meal, on the move.', icon: UtensilsCrossed, tone: 'bg-[#f3b900]' },
  { title: 'Errands', category: 'Errands', description: 'Small task or big run, handled.', icon: Bike, tone: 'bg-[#8d43ef]' },
  { title: 'Pharmacy', category: 'Pharmacy', description: 'Carefully picked up for you.', icon: Pill, tone: 'bg-[#d79a00]' },
  { title: 'Fuel', category: 'More', description: 'Fuel station runs without the queue.', icon: Fuel, tone: 'bg-[#5520aa]' },
  { title: 'Cooking Gas', category: 'More', description: 'Refills made simple and easy.', icon: CookingPot, tone: 'bg-[#edaa00]' },
  { title: 'Branding & Printing', category: 'More', description: 'Print, brand and build your business.', icon: Printer, tone: 'bg-[#6c2bd9]' },
  { title: 'Hotel Bookings', category: 'More', description: 'Find your stay around Asaba.', icon: Hotel, tone: 'bg-[#f3b900]' },
  { title: 'Flight Booking', category: 'More', description: 'Travel plans, sorted for you.', icon: Plane, tone: 'bg-[#8d43ef]' },
  { title: 'Bill Payments', category: 'More', description: 'Airtime, data and bills handled.', icon: ReceiptText, tone: 'bg-[#d79a00]' },
];

const recentLists = [
  { title: 'Weekend restock', detail: 'Rice, vegetables, drinks + 4 more', icon: ShoppingBasket },
  { title: 'Market lunch', detail: 'Fresh ingredients for today', icon: UtensilsCrossed },
  { title: 'Office essentials', detail: 'Printouts, stationery and delivery', icon: Package },
  { title: 'Quick pharmacy run', detail: 'Care items from a trusted pharmacy', icon: Pill },
];

const popularPlaces = [
  'Ogbeogonogo Market',
  'Ugbolu Market',
  'Illah Market',
  'Everyday Supermarket',
  'Town Square',
  'Kowea Plaza',
  'Summit',
  'Okpanam City',
  'Rainoil',
  'Legend Interiors',
  'Inter-bua',
  'Shoprite',
  'Pepper Rice',
  'FMC',
  'Asaba Specialist Hospital',
  'Pharmacy',
  'Mariam Babangida Leisure Center',
  'Mandela Garden Center',
  'Best Western Hotel',
];

const posters = [
  { src: '/d836eeb6-b1d9-4bd4-bce4-2356d04f4565.jpeg', alt: 'Send us your list and relax with ChiFy Shopper' },
  { src: '/4aad633b-7463-4feb-829d-9c2e933a3ca4.jpeg', alt: 'ChiFy Shopper brings joy in abundance' },
  { src: '/db3eb536-ea4d-42c1-bcc9-47162798f9a2.jpeg', alt: 'ChiFy your personal shopper in Asaba' },
  { src: '/4b648abf-b234-4c3e-803c-d447f56845b5.jpeg', alt: 'Become a ChiFy Shopper' },
  { src: '/a04191d8-aac6-45ec-8d41-6b5ee22d9d69.jpeg', alt: 'Too much traffic? ChiFy has got you' },
];

export function HomeFeed() {
  const [activeFilter, setActiveFilter] = useState<Filter>('All');
  const visibleServices = activeFilter === 'All'
    ? serviceCards
    : serviceCards.filter((service) => service.category === activeFilter);

  return (
    <section id="feed" className="overflow-hidden bg-[#120b1d] py-14 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#f3c400]">ChiFy feed</span>
            <h2 className="mt-3 max-w-xl font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Pick a service. Send a list. Get your life back.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/60 sm:text-right">
            Your everyday Asaba shortcuts, all in one calm place.
          </p>
        </div>

        <div className="mt-8 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-bold transition-colors ${
                activeFilter === filter
                  ? 'border-[#f3c400] bg-[#f3c400] text-[#291048]'
                  : 'border-white/15 bg-white/5 text-white/75 hover:border-white/30 hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <FeedRow title="Services for your day" action="Send a list" href="#shopping-list">
          {visibleServices.map((service) => (
            <a
              key={service.title}
              href="#shopping-list"
              className="group w-[220px] shrink-0 rounded-3xl border border-white/10 bg-white/[0.07] p-4 transition-all hover:-translate-y-1 hover:border-[#f3c400]/70 hover:bg-white/10 sm:w-[246px]"
            >
              <div className={`flex h-12 w-12 items-center justify-center rounded-2xl text-[#26103f] ${service.tone}`}>
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-extrabold">{service.title}</h3>
              <p className="mt-2 min-h-10 text-sm leading-relaxed text-white/60">{service.description}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-[#f3c400]">
                Add to list <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </a>
          ))}
        </FeedRow>

        <FeedRow title="Your Recent Lists" action="Show all" href="#shopping-list">
          {recentLists.map((list) => (
            <a
              key={list.title}
              href="#shopping-list"
              className="flex w-[260px] shrink-0 items-center gap-4 rounded-3xl border border-white/10 bg-[#241238] p-4 transition-colors hover:border-[#f3c400]/60"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#f3c400] text-[#321052]">
                <list.icon className="h-6 w-6" />
              </span>
              <span className="min-w-0">
                <span className="block truncate font-extrabold">{list.title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-white/55">{list.detail}</span>
              </span>
            </a>
          ))}
        </FeedRow>

        <FeedRow title="Popular in Asaba" action="Explore" href="#shopping-list">
          {popularPlaces.map((place, index) => (
            <a
              key={place}
              href="#shopping-list"
              className="flex w-[210px] shrink-0 items-center gap-3 rounded-3xl border border-white/10 bg-white/[0.07] p-4 transition-all hover:-translate-y-1 hover:border-[#f3c400]/70"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#6c2bd9] text-[#f3c400]">
                {index % 3 === 0 ? <MapPin className="h-5 w-5" /> : index % 3 === 1 ? <Building2 className="h-5 w-5" /> : <Car className="h-5 w-5" />}
              </span>
              <span className="text-sm font-bold leading-snug">{place}</span>
            </a>
          ))}
        </FeedRow>

        <Gallery />
      </div>
    </section>
  );
}

function FeedRow({ title, action, href, children }: { title: string; action: string; href: string; children: ReactNode }) {
  return (
    <div className="mt-12">
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-display text-xl font-extrabold sm:text-2xl">{title}</h3>
        <a href={href} className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-[#f3c400] hover:text-white">
          {action} <ChevronRight className="h-4 w-4" />
        </a>
      </div>
      <div className="mt-5 flex snap-x gap-4 overflow-x-auto pb-3 scrollbar-hide">{children}</div>
    </div>
  );
}

function Gallery() {
  return (
    <div id="gallery" className="mt-16 border-t border-white/10 pt-12">
      <div className="flex items-end justify-between gap-4">
        <div>
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#f3c400]">The ChiFy wall</span>
          <h3 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">A little more ChiFy for your day</h3>
        </div>
        <span className="hidden text-xs text-white/45 sm:block">Swipe through the posters</span>
      </div>
      <div className="mt-6 flex snap-x gap-4 overflow-x-auto pb-4 scrollbar-hide">
        {posters.map((poster) => (
          <div key={poster.src} className="w-[76vw] max-w-[330px] shrink-0 snap-start overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-2xl shadow-black/20">
            <img src={poster.src} alt={poster.alt} loading="lazy" className="mx-auto block max-h-[85vh] w-auto max-w-full object-contain" />
          </div>
        ))}
      </div>
    </div>
  );
}
