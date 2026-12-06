import { useState } from 'react';
import { Bike, Car, Truck, Footprints, Loader2, CheckCircle2, Wallet } from 'lucide-react';
import { supabase, type ShopperApplication, type TransportMode } from '@/lib/supabase';

type Status = 'idle' | 'loading' | 'success';

const FORMSUBMIT_EMAIL = 'info@chify.com.ng';
const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;
const SHOPPER_REQUESTS_KEY = 'chify-shopper-requests';

const transportOptions: { value: TransportMode; label: string; icon: typeof Bike }[] = [
  { value: 'bike', label: 'Bike', icon: Bike },
  { value: 'car', label: 'Car', icon: Car },
  { value: 'keke', label: 'Keke', icon: Truck },
  { value: 'foot', label: 'On foot', icon: Footprints },
];

function transportLabel(value: TransportMode): string {
  return transportOptions.find((option) => option.value === value)?.label ?? value;
}

function saveShopperRequestLocally(form: ShopperApplication): void {
  try {
    const saved = localStorage.getItem(SHOPPER_REQUESTS_KEY);
    const requests = saved ? JSON.parse(saved) as Array<ShopperApplication & { submitted_at: string }> : [];
    requests.push({ ...form, submitted_at: new Date().toISOString() });
    localStorage.setItem(SHOPPER_REQUESTS_KEY, JSON.stringify(requests));
  } catch {
    return;
  }
}

export function ShopperSection() {
  const [form, setForm] = useState<ShopperApplication>({
    name: '', phone: '', area: '', transport: 'bike',
  });
  const [status, setStatus] = useState<Status>('idle');
  const update = (k: keyof ShopperApplication, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    const message = [
      '*New ChiFy Shopper Application*',
      '',
      `*Full Name:* ${form.name}`,
      `*Phone Number:* ${form.phone}`,
      `*Area in Asaba:* ${form.area}`,
      `*Means of Transport:* ${transportLabel(form.transport)}`,
    ].join('\n');
    const waUrl = `https://wa.me/2348025029327?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    const emailEndpoint = FORMSPREE_ENDPOINT ?? `https://formsubmit.co/ajax/${encodeURIComponent(FORMSUBMIT_EMAIL)}`;
    const emailPromise = fetch(emailEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: `New ChiFy Shopper Application — ${form.name}`,
        _template: 'table',
        'Full Name': form.name,
        Phone: form.phone,
        Area: form.area,
        'Mode of Transport': transportLabel(form.transport),
      }),
    }).catch(() => undefined);

    saveShopperRequestLocally(form);
    const dbPromise = supabase
      ? supabase.from('shopper_applications').insert(form)
      : Promise.resolve();
    void Promise.all([emailPromise, dbPromise]).catch(() => undefined);
    setStatus('success');
  };

  return (
    <section id="shopper" className="relative overflow-hidden bg-neutral-900 py-20 text-white sm:py-28">
      <div className="absolute inset-0 -z-10 bg-hero-pattern opacity-40" />
      <div className="absolute -right-32 top-10 -z-10 h-80 w-80 rounded-full bg-primary-600/20 blur-3xl" />
      <div className="absolute -left-32 bottom-0 -z-10 h-80 w-80 rounded-full bg-accent-500/20 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-primary-400/20 bg-white shadow-2xl shadow-black/20">
          <img
            src="/4b648abf-b234-4c3e-803c-d447f56845b5.jpeg"
            alt="Become a ChiFy Shopper"
            loading="lazy"
            className="block h-auto w-full object-contain"
          />
        </div>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary-400/30 bg-primary-500/10 px-4 py-1.5 text-sm font-semibold text-primary-300">
            <Bike className="h-4 w-4" />
            ChiFy Shopper Program
          </span>
          <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Earn as a ChiFy Shopper
          </h2>
          <p className="mt-4 text-lg text-neutral-300">
            Join ChiFy and earn up to{' '}
            <span className="font-bold text-primary-300">NGN 1,000 per errand task</span>.
            Handle errands for customers in your area, deliver on your own schedule, and get paid.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <Benefit icon={<Wallet className="h-5 w-5" />} title="Earn per task" desc="Up to NGN 1,000+" />
            <Benefit icon={<Bike className="h-5 w-5" />} title="Flexible hours" desc="Work when you want" />
            <Benefit icon={<CheckCircle2 className="h-5 w-5" />} title="Get verified" desc="Join the team" />
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 text-neutral-900 shadow-2xl sm:p-8">
          {status === 'success' ? (
            <div className="py-10 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-600 text-white">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-extrabold">Request Sent Successfully! We will contact you soon.</h3>
              <p className="mt-3 text-neutral-600">
                Thank you for applying to become a ChiFy Shopper.
              </p>
              <button
                onClick={() => {
                  setForm({ name: '', phone: '', area: '', transport: 'bike' });
                  setStatus('idle');
                }}
                className="mt-6 rounded-full border border-primary-300 px-6 py-3 text-sm font-semibold text-primary-700 hover:bg-primary-50"
              >
                Submit another application
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h3 className="font-display text-xl font-bold">Join as a ChiFy Shopper</h3>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name" required>
                  <input required value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="e.g. Tunde Bello" className={inputCls} />
                </Field>
                <Field label="Phone number" required>
                  <input required type="tel" value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="e.g. 0803 123 4567" className={inputCls} />
                </Field>
              </div>

              <Field label="Area in Asaba" required>
                <input required value={form.area} onChange={(e) => update('area', e.target.value)} placeholder="e.g. Ogbeogonogo, Abeke, Nnebisi" className={inputCls} />
              </Field>

              <Field label="Means of transport" required>
                <div className="grid grid-cols-4 gap-2">
                  {transportOptions.map((o) => (
                    <button
                      type="button"
                      key={o.value}
                      onClick={() => update('transport', o.value)}
                      className={`flex flex-col items-center gap-1 rounded-xl border-2 px-2 py-3 transition-all ${
                        form.transport === o.value
                          ? 'border-primary-600 bg-primary-50'
                          : 'border-neutral-200 hover:border-neutral-300'
                      }`}
                    >
                      <o.icon className={`h-5 w-5 ${form.transport === o.value ? 'text-primary-700' : 'text-neutral-500'}`} />
                      <span className="text-xs font-semibold text-neutral-900">{o.label}</span>
                    </button>
                  ))}
                </div>
              </Field>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-primary-600 px-7 py-4 text-base font-bold text-white shadow-lg shadow-primary-600/25 transition-all hover:-translate-y-0.5 hover:bg-primary-700 disabled:opacity-70"
              >
                {status === 'loading' ? <Loader2 className="h-5 w-5 animate-spin" /> : <Bike className="h-5 w-5" />}
                {status === 'loading' ? 'Submitting...' : 'Join ChiFy Now'}
              </button>
            </form>
          )}
        </div>
        </div>
      </div>
    </section>
  );
}

function Benefit({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-500/20 text-primary-300">
        {icon}
      </div>
      <div className="mt-3 text-sm font-bold">{title}</div>
      <div className="text-xs text-neutral-400">{desc}</div>
    </div>
  );
}

const inputCls =
  'w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 transition-colors focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20';

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-neutral-800">
        {label} {required && <span className="text-accent-500">*</span>}
      </span>
      {children}
    </label>
  );
}
