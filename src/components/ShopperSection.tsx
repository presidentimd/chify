import { useState, type FormEvent, type ReactNode } from 'react';
import {
  Bike, Car, Check, CheckCircle2, Copy, Footprints, Loader2, Truck, Wallet,
} from 'lucide-react';
import { copyText } from '@/lib/copyText';
import { WHATSAPP_LINK_NUMBER } from '@/lib/constants';
import { supabase, type ShopperApplication, type TransportMode } from '@/lib/supabase';

type Status = 'idle' | 'loading' | 'success';
type SavedShopperRequest = ShopperApplication & { submitted_at: string };

const SHOPPER_REQUESTS_KEY = 'chify-shopper-requests';

const emptyForm: ShopperApplication = {
  name: '',
  phone: '',
  whatsapp: '',
  area: '',
  age: '',
  transport: 'bike',
  available_days: '',
  bank_name: '',
  account_number: '',
  account_name: '',
};

const transportOptions: { value: TransportMode; label: string; icon: typeof Bike }[] = [
  { value: 'bike', label: 'Bike', icon: Bike },
  { value: 'bicycle', label: 'Bicycle', icon: Bike },
  { value: 'keke', label: 'Keke', icon: Truck },
  { value: 'car', label: 'Car', icon: Car },
  { value: 'foot', label: 'On foot', icon: Footprints },
];

function transportLabel(value: TransportMode): string {
  return transportOptions.find((option) => option.value === value)?.label ?? value;
}

function saveShopperRequestLocally(form: ShopperApplication): void {
  try {
    const saved = localStorage.getItem(SHOPPER_REQUESTS_KEY);
    const requests = saved ? JSON.parse(saved) as SavedShopperRequest[] : [];
    requests.push({ ...form, submitted_at: new Date().toISOString() });
    localStorage.setItem(SHOPPER_REQUESTS_KEY, JSON.stringify(requests));
  } catch {
    return;
  }
}

function buildWhatsAppMessage(form: ShopperApplication): string {
  return [
    '*New ChiFy Shopper Application*',
    '',
    `*Full Name:* ${form.name}`,
    `*Phone:* ${form.phone}`,
    `*WhatsApp Number:* ${form.whatsapp}`,
    `*Area / Location:* ${form.area}`,
    `*Age:* ${form.age}`,
    `*Means of Movement:* ${transportLabel(form.transport)}`,
    `*Available Days:* ${form.available_days}`,
    `*Bank Name:* ${form.bank_name}`,
    `*Account Number:* ${form.account_number}`,
    `*Account Name:* ${form.account_name}`,
  ].join('\n');
}

export function ShopperSection() {
  const [form, setForm] = useState<ShopperApplication>(emptyForm);
  const [status, setStatus] = useState<Status>('idle');
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [whatsappMessage, setWhatsappMessage] = useState('');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const update = (key: keyof ShopperApplication, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('loading');

    const message = buildWhatsAppMessage(form);
    const waUrl = `https://wa.me/${WHATSAPP_LINK_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(waUrl, '_blank', 'noopener,noreferrer');
    saveShopperRequestLocally(form);
    if (supabase) {
      void Promise.resolve(supabase.from('shopper_applications').insert(form)).catch(() => undefined);
    }
    setWhatsappUrl(waUrl);
    setWhatsappMessage(message);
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
            className="mx-auto block max-h-[85vh] w-auto max-w-full object-contain"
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
                <h3 className="mt-5 font-display text-2xl font-extrabold">
                  Request Sent Successfully! We will contact you soon.
                </h3>
                <p className="mt-3 text-neutral-600">
                  Thank you for applying to become a ChiFy Shopper. Your application is saved.
                </p>
                <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1fb85a]"
                  >
                    Also send via WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => void copyText(whatsappMessage).then((copied) => setCopyStatus(copied ? 'copied' : 'error'))}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-300 bg-white px-6 py-3 text-sm font-bold text-primary-700 transition-colors hover:bg-primary-50"
                  >
                    {copyStatus === 'copied' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    {copyStatus === 'copied' ? 'Copied!' : copyStatus === 'error' ? 'Try Again' : 'Copy My List'}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setForm(emptyForm);
                    setWhatsappUrl('');
                    setWhatsappMessage('');
                    setCopyStatus('idle');
                    setStatus('idle');
                  }}
                  className="mt-6 rounded-full border border-primary-300 px-6 py-3 text-sm font-semibold text-primary-700 hover:bg-primary-50"
                >
                  Submit another application
                </button>
              </div>
            ) : (
              <form id="shopper-form" onSubmit={handleSubmit} className="space-y-5">
                <h3 className="font-display text-xl font-bold">Join as a ChiFy Shopper</h3>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full name" required>
                    <input required value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="e.g. John" className={inputCls} />
                  </Field>
                  <Field label="Phone number" required>
                    <input required type="tel" value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="e.g. 0703 100 9172" className={inputCls} />
                  </Field>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="WhatsApp number" required>
                    <input required type="tel" value={form.whatsapp} onChange={(e) => update('whatsapp', e.target.value)} placeholder="e.g. 0703 100 9172" className={inputCls} />
                  </Field>
                  <Field label="Area / Location in Delta State" required>
                    <input required value={form.area} onChange={(e) => update('area', e.target.value)} placeholder="e.g. Nnebisi Road, Asaba" className={inputCls} />
                  </Field>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Age" required>
                    <input required type="number" min={18} max={70} value={form.age} onChange={(e) => update('age', e.target.value)} placeholder="e.g. 25" className={inputCls} />
                  </Field>
                  <Field label="Available days" required>
                    <input required value={form.available_days} onChange={(e) => update('available_days', e.target.value)} placeholder="e.g. Mon–Fri, weekends" className={inputCls} />
                  </Field>
                </div>

                <Field label="Means of movement" required>
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                    {transportOptions.map((option) => (
                      <button
                        type="button"
                        key={option.value}
                        onClick={() => update('transport', option.value)}
                        aria-pressed={form.transport === option.value}
                        className={`flex flex-col items-center gap-1 rounded-xl border-2 px-2 py-3 transition-all ${
                          form.transport === option.value
                            ? 'border-primary-600 bg-primary-50'
                            : 'border-neutral-200 hover:border-neutral-300'
                        }`}
                      >
                        <option.icon className={`h-5 w-5 ${form.transport === option.value ? 'text-primary-700' : 'text-neutral-500'}`} />
                        <span className="text-xs font-semibold text-neutral-900">{option.label}</span>
                      </button>
                    ))}
                  </div>
                </Field>

                <div className="grid gap-5 sm:grid-cols-3">
                  <Field label="Bank name" required>
                    <input required value={form.bank_name} onChange={(e) => update('bank_name', e.target.value)} placeholder="e.g. GTBank" className={inputCls} />
                  </Field>
                  <Field label="Account number" required>
                    <input required type="tel" inputMode="numeric" value={form.account_number} onChange={(e) => update('account_number', e.target.value)} placeholder="10 digits" className={inputCls} />
                  </Field>
                  <Field label="Account name" required>
                    <input required value={form.account_name} onChange={(e) => update('account_name', e.target.value)} placeholder="As on the bank record" className={inputCls} />
                  </Field>
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-primary-600 px-7 py-4 text-base font-bold text-white shadow-lg shadow-primary-600/25 transition-all hover:-translate-y-0.5 hover:bg-primary-700 disabled:translate-y-0 disabled:opacity-70"
                >
                  {status === 'loading' ? <Loader2 className="h-5 w-5 animate-spin" /> : <Bike className="h-5 w-5" />}
                  {status === 'loading' ? 'Opening WhatsApp...' : 'Join ChiFy Now'}
                </button>
                <p className="text-center text-xs text-neutral-400">Your application opens in WhatsApp to ChiFy.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Benefit({ icon, title, desc }: { icon: ReactNode; title: string; desc: string }) {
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

function Field({ label, required, children }: { label: string; required?: boolean; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-neutral-800">
        {label} {required && <span className="text-accent-500">*</span>}
      </span>
      {children}
    </label>
  );
}
