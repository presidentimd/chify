import { useState, type FormEvent, type ReactNode } from 'react';
import { AlertCircle, Check, CheckCircle2, Copy, Loader2, MapPin, MessageCircle, Scale, Search, Send } from 'lucide-react';
import { copyText } from '@/lib/copyText';
import {
  deltaLocationGroups,
  formatNgn,
  serviceChargeByWeight,
  weightOptions,
  WHATSAPP_LINK_NUMBER,
  type LocationZone,
} from '@/lib/constants';
import { supabase, type ShoppingRequest, type DeliveryTime } from '@/lib/supabase';
import { ORDER_STEPS, normalizeTrackingCode, fetchOrder, type TrackedOrder } from '@/lib/tracking';

type Status = 'idle' | 'loading' | 'success' | 'error';
type SavedShoppingRequest = ShoppingRequest & { submitted_at: string };

const SHOPPING_REQUESTS_KEY = 'chify-shopping-requests';

const timeOptions: { value: DeliveryTime; label: string; hint: string }[] = [
  { value: 'urgent', label: 'Urgent', hint: 'Within 1–2 hours' },
  { value: 'today', label: 'Today', hint: 'Later today' },
  { value: 'schedule', label: 'Schedule', hint: 'Pick a future time' },
];

function timeLabel(value: DeliveryTime): string {
  return timeOptions.find((option) => option.value === value)?.label ?? value;
}

function formatTimeValue(value: string): string {
  const [hourValue, minuteValue] = value.split(':');
  const hour = Number(hourValue);
  const minute = minuteValue ?? '00';
  const period = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minute} ${period}`;
}

function formatDeliverySelection(deliveryTime: DeliveryTime, value: string): string {
  if (!value) {
    return timeLabel(deliveryTime);
  }
  if (deliveryTime === 'today') {
    return `Today at ${formatTimeValue(value)}`;
  }
  return new Intl.DateTimeFormat('en-NG', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value));
}

function formatBudget(value: string | undefined): string {
  const trimmed = value?.trim();
  if (!trimmed) {
    return 'Not specified';
  }
  const normalized = trimmed.replace(/\u20A6\s*/g, 'NGN ');
  return /^NGN\b/i.test(normalized) ? normalized : `NGN ${normalized}`;
}

function makeTrackingCode(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i += 1) {
    code += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `CHF-${code}`;
}

function saveShoppingRequestLocally(request: ShoppingRequest): void {
  try {
    const saved = localStorage.getItem(SHOPPING_REQUESTS_KEY);
    const requests = saved ? JSON.parse(saved) as SavedShoppingRequest[] : [];
    requests.push({ ...request, submitted_at: new Date().toISOString() });
    localStorage.setItem(SHOPPING_REQUESTS_KEY, JSON.stringify(requests));
  } catch {
    return;
  }
}

function buildWhatsAppMessage(request: ShoppingRequest): string {
  return [
    '*New ChiFy Errand Request*',
    '',
    `*Name:* ${request.customer_name}`,
    `*Phone:* ${request.phone}`,
    `*Delivery Address:* ${request.delivery_address}`,
    `*Location:* ${request.location}`,
    `*Location Zone:* ${request.location_zone}`,
    `*Delivery Time:* ${request.delivery_selection ?? request.delivery_time}`,
    `*Budget:* ${formatBudget(request.budget)}`,
    `*Weight / Load Size:* ${request.weight}`,
    '',
    '*Errand List:*',
    request.shopping_list,
    '',
    `*Service Charge:* ${formatNgn(request.service_charge)}`,
    '*Delivery Fee:* ChiFy Shopper confirms this based on distance (purchase point to delivery address)',
    'Service charge is locked. Shopper cannot change it unless customer adds more items.',
    `You also pay for items purchased. Item cost + Total Fees above = your total.`,
  ].join('\n');
}

const emptyForm: ShoppingRequest = {
  customer_name: '',
  phone: '',
  whatsapp: '',
  delivery_address: '',
  shopping_list: '',
  budget: '',
  delivery_time: 'today',
  delivery_selection: '',
  location: '',
  location_zone: '',
  weight: '',
  service_charge: 0,
  delivery_fee: 0,
  total_fees: 0,
};

export function ShoppingListForm() {
  const [form, setForm] = useState<ShoppingRequest>(emptyForm);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [deliveryDateTime, setDeliveryDateTime] = useState('');
  const [locationChoice, setLocationChoice] = useState('');
  const [customLocation, setCustomLocation] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [whatsappMessage, setWhatsappMessage] = useState('');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const [trackingCode, setTrackingCode] = useState('');
  const [trackInput, setTrackInput] = useState('');
  const [trackLoading, setTrackLoading] = useState(false);
  const [trackedOrder, setTrackedOrder] = useState<TrackedOrder | null>(null);
  const [trackError, setTrackError] = useState('');

  const selectedZone: LocationZone | '' = locationChoice === 'Other Delta Town'
    ? 'Other Delta Town'
    : deltaLocationGroups.find((group) => group.locations.includes(locationChoice))?.label ?? '';
  const selectedLocation = locationChoice === 'Other Delta Town' ? customLocation.trim() : locationChoice;
  const locationReady = Boolean(selectedZone && selectedLocation);
  const weightReady = Boolean(form.weight);
  const serviceCharge = form.weight ? serviceChargeByWeight[form.weight] : 0;

  const update = (key: keyof ShoppingRequest, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleLocationChange = (value: string) => {
    setLocationChoice(value);
    setCustomLocation('');
    const zone = value === 'Other Delta Town'
      ? 'Other Delta Town'
      : deltaLocationGroups.find((group) => group.locations.includes(value))?.label ?? '';
    setForm((current) => ({ ...current, location: value === 'Other Delta Town' ? '' : value, location_zone: zone }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (form.delivery_time !== 'urgent' && !deliveryDateTime) {
      setStatus('error');
      setError(`Please choose a ${form.delivery_time === 'today' ? 'time for later today' : 'date and time to schedule'} your request.`);
      return;
    }
    if (!locationReady) {
      setStatus('error');
      setError('Please select a Delta State delivery location before sending your list.');
      return;
    }
    if (!weightReady) {
      setStatus('error');
      setError('Please select a weight or load size before sending your list.');
      return;
    }

    setStatus('loading');
    const deliverySelection = formatDeliverySelection(form.delivery_time, deliveryDateTime);
    const trackingCode = makeTrackingCode();
    const request: ShoppingRequest = {
      ...form,
      location: selectedLocation,
      location_zone: selectedZone,
      delivery_selection: deliverySelection,
      service_charge: serviceCharge,
      delivery_fee: 0,
      total_fees: serviceCharge,
      tracking_code: trackingCode,
      status: 'received',
    };
    const message = buildWhatsAppMessage(request);
    const waUrl = `https://wa.me/${WHATSAPP_LINK_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(waUrl, '_blank', 'noopener,noreferrer');
    saveShoppingRequestLocally(request);
    if (supabase) {
      void Promise.resolve(supabase.from('shopping_requests').insert(request)).catch(() => undefined);
    }
    setWhatsappUrl(waUrl);
    setWhatsappMessage(message);
    setTrackingCode(trackingCode);
    setStatus('success');
  };

  const handleTrack = () => {
    const code = normalizeTrackingCode(trackInput);
    if (!code) {
      setTrackError('Enter the tracking code from your confirmation, e.g. CHF-4KP9QW.');
      return;
    }
    setTrackLoading(true);
    setTrackError('');
    void fetchOrder(code)
      .then((order) => {
        if (order) {
          setTrackedOrder(order);
        } else {
          setTrackedOrder(null);
          setTrackError('No order found for that code. Check the code and try again.');
        }
      })
      .finally(() => setTrackLoading(false));
  };

  if (status === 'success') {
    return (
      <section id="shopping-list" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-primary-200 bg-primary-50 p-10 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-600 text-white">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="mt-5 font-display text-2xl font-extrabold text-neutral-900">
              Request Sent Successfully! We will contact you soon.
            </h3>
            <p className="mt-3 text-neutral-600">
              Your request is saved. Keep your tracking code — use it any time to see your order progress as your shopper fulfills it.
            </p>
            <div className="mx-auto mt-5 max-w-xs rounded-2xl border-2 border-dashed border-primary-300 bg-white p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Your tracking code</div>
              <div className="mt-1 font-display text-2xl font-extrabold tracking-wide text-primary-700">{trackingCode}</div>
            </div>
            <p className="mt-3 text-sm font-semibold text-primary-800">Track this order in the Track My Order panel on this page.</p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1fb85a]"
              >
                <MessageCircle className="h-4 w-4" />
                Also send via WhatsApp
              </a>
              <button
                type="button"
                onClick={() => void copyText(whatsappMessage).then((copied) => setCopyStatus(copied ? 'copied' : 'error'))}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-300 bg-white px-6 py-3 text-sm font-bold text-primary-700 transition-colors hover:bg-primary-100"
              >
                {copyStatus === 'copied' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copyStatus === 'copied' ? 'Copied!' : copyStatus === 'error' ? 'Try Again' : 'Copy My List'}
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setForm(emptyForm);
                setDeliveryDateTime('');
                setLocationChoice('');
                setCustomLocation('');
                setWhatsappUrl('');
                setWhatsappMessage('');
                setCopyStatus('idle');
                setTrackingCode('');
                setStatus('idle');
              }}
              className="mt-6 rounded-full border border-primary-300 bg-white px-6 py-3 text-sm font-semibold text-primary-700 hover:bg-primary-100"
            >
              Send another errand
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="shopping-list" className="bg-gradient-to-b from-primary-50/40 to-white py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-primary-600">Errand List</span>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-neutral-900 sm:text-5xl">
            SEND US ANYTHING YOU WANT
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            Send your list from anywhere in Delta State and a verified ChiFy Shopper will handle it.
          </p>
        </div>

        <TrackOrderPanel
          trackInput={trackInput}
          setTrackInput={setTrackInput}
          trackLoading={trackLoading}
          trackedOrder={trackedOrder}
          trackError={trackError}
          onTrack={handleTrack}
        />

        <form id="errand-form" onSubmit={handleSubmit} className="mt-10 space-y-5 rounded-3xl border border-neutral-200 bg-white p-6 shadow-xl shadow-primary-900/5 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Your name" required>
              <input required value={form.customer_name} onChange={(event) => update('customer_name', event.target.value)} placeholder="e.g. Holland" className={inputCls} />
            </Field>
            <Field label="Phone number" required>
              <input required type="tel" value={form.phone} onChange={(event) => update('phone', event.target.value)} placeholder="e.g. 0703 100 9172" className={inputCls} />
            </Field>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="WhatsApp number" required>
              <input required type="tel" value={form.whatsapp} onChange={(event) => update('whatsapp', event.target.value)} placeholder="e.g. 0703 100 9172" className={inputCls} />
            </Field>
            <Field label="Delivery address" required>
              <input required value={form.delivery_address} onChange={(event) => update('delivery_address', event.target.value)} placeholder="e.g. Summit" className={inputCls} />
            </Field>
          </div>

          <Field label="Your errand / shopping list" required>
            <textarea required value={form.shopping_list} onChange={(event) => update('shopping_list', event.target.value)} rows={5} placeholder="List everything you need, e.g.&#10;• 5 Bags of rice&#10;• Pick up parcel&#10;• Buy items from the market" className={`${inputCls} resize-y`} />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Estimated budget (optional)">
              <input value={form.budget} onChange={(event) => update('budget', event.target.value)} placeholder="e.g. NGN 300,000" className={inputCls} />
            </Field>
            <Field label="Delivery time" required>
              <div className="grid grid-cols-3 gap-2">
                {timeOptions.map((option) => (
                  <button
                    type="button"
                    key={option.value}
                    onClick={() => {
                      update('delivery_time', option.value);
                      setDeliveryDateTime('');
                    }}
                    className={`rounded-xl border-2 px-2 py-2.5 text-center transition-all ${form.delivery_time === option.value ? 'border-primary-600 bg-primary-50' : 'border-neutral-200 hover:border-neutral-300'}`}
                  >
                    <div className="text-sm font-bold text-neutral-900">{option.label}</div>
                    <div className="text-[11px] text-neutral-500">{option.hint}</div>
                  </button>
                ))}
              </div>
              {form.delivery_time !== 'urgent' && (
                <div className="mt-3 rounded-2xl border border-primary-200 bg-primary-50 p-4">
                  <label className="block text-sm font-semibold text-primary-950">
                    {form.delivery_time === 'today' ? 'Choose a time for later today' : 'Choose a date and time'}
                    <span className="ml-1 text-accent-600">*</span>
                    <input required type={form.delivery_time === 'today' ? 'time' : 'datetime-local'} value={deliveryDateTime} onChange={(event) => setDeliveryDateTime(event.target.value)} className={`${inputCls} mt-2 bg-white`} />
                  </label>
                </div>
              )}
            </Field>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Delivery Location in Delta State" required>
              <select required value={locationChoice} onChange={(event) => handleLocationChange(event.target.value)} className={inputCls}>
                <option value="">Select your town or area</option>
                {deltaLocationGroups.map((group) => (
                  <optgroup key={group.label} label={group.label}>
                    {group.locations.map((location) => <option key={location} value={location}>{location}</option>)}
                  </optgroup>
                ))}
                <option value="Other Delta Town">Other Delta Town</option>
              </select>
              {locationChoice === 'Other Delta Town' && (
                <input required value={customLocation} onChange={(event) => { setCustomLocation(event.target.value); update('location', event.target.value); }} placeholder="Type any Delta State town" className={`${inputCls} mt-3 bg-white`} />
              )}
            </Field>
            <Field label="Weight / Load Size" required>
              <div className="grid grid-cols-2 gap-2">
                {weightOptions.map((option) => (
                  <button
                    type="button"
                    key={option.value}
                    aria-pressed={form.weight === option.value}
                    onClick={() => update('weight', option.value)}
                    className={`rounded-xl border-2 px-3 py-3 text-left transition-all ${form.weight === option.value ? 'border-primary-600 bg-primary-50' : 'border-neutral-200 hover:border-neutral-300'}`}
                  >
                    <span className="block text-sm font-bold text-neutral-900">{option.label}</span>
                    <span className="mt-1 block text-[11px] leading-snug text-neutral-500">{option.hint}</span>
                  </button>
                ))}
              </div>
            </Field>
          </div>

          {status === 'error' && (
            <div className="flex items-start gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {locationReady && weightReady ? (
            <div className="rounded-2xl border-2 border-primary-300 bg-primary-50 p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-primary-900">
                <Scale className="h-4 w-4" />
                Your fees for this request
              </div>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex items-center justify-between"><span className="text-neutral-600">Service Charge ({form.weight ? weightOptions.find((option) => option.value === form.weight)?.label : ''} load)</span><span className="font-semibold text-neutral-900">{formatNgn(serviceCharge)}</span></div>
                <div className="flex items-center justify-between"><span className="text-neutral-600">Delivery Fee</span><span className="font-semibold text-neutral-900">Confirmed by your shopper</span></div>
                <div className="flex items-center justify-between border-t border-primary-200 pt-3"><span className="font-extrabold text-neutral-900">Your Total Fees</span><span className="font-extrabold text-primary-700">{formatNgn(serviceCharge)} + delivery fee</span></div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-neutral-700">Service charge is locked. Shopper cannot change it unless customer adds more items. The delivery fee depends on the distance from the purchase point to your delivery address — your ChiFy Shopper confirms it before buying.</p>
              <p className="mt-2 text-xs leading-relaxed text-neutral-600">You also pay for items purchased. Item cost + Total Fees above = your total.</p>
            </div>
          ) : (
            <div className="flex items-center gap-3 rounded-2xl border border-dashed border-primary-200 bg-primary-50/50 p-4 text-sm text-primary-800">
              <MapPin className="h-5 w-5 shrink-0" />
              Select your Delta State location and load size to see your service charge.
            </div>
          )}

          <button type="submit" disabled={status === 'loading'} className="flex w-full items-center justify-center gap-2 rounded-full bg-primary-600 px-7 py-4 text-base font-bold text-white shadow-lg shadow-primary-600/25 transition-all hover:-translate-y-0.5 hover:bg-primary-700 disabled:translate-y-0 disabled:opacity-70">
            {status === 'loading' ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
            {status === 'loading' ? 'Opening WhatsApp...' : 'Send Errand List'}
          </button>
          <p className="text-center text-xs text-neutral-400">Your complete request opens in WhatsApp to ChiFy.</p>
        </form>
      </div>
    </section>
  );
}

const inputCls = 'w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 transition-colors focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20';

type TrackOrderPanelProps = {
  trackInput: string;
  setTrackInput: (value: string) => void;
  trackLoading: boolean;
  trackedOrder: TrackedOrder | null;
  trackError: string;
  onTrack: () => void;
};

function TrackOrderPanel({ trackInput, setTrackInput, trackLoading, trackedOrder, trackError, onTrack }: TrackOrderPanelProps) {
  const currentStep = trackedOrder ? ORDER_STEPS.findIndex((step) => step.value === trackedOrder.status) : -1;

  return (
    <div id="track-order" className="mt-10 rounded-3xl border border-neutral-200 bg-white p-6 shadow-xl shadow-primary-900/5 sm:p-8">
      <div className="flex items-center gap-2 text-sm font-bold text-primary-900">
        <Search className="h-4 w-4" />
        Track My Order
      </div>
      <p className="mt-2 text-sm text-neutral-600">Enter the tracking code from your confirmation to see your order progress.</p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <input
          value={trackInput}
          onChange={(event) => setTrackInput(event.target.value.toUpperCase())}
          onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); onTrack(); } }}
          placeholder="e.g. CHF-4KP9QW"
          className={`${inputCls} flex-1 uppercase tracking-wide`}
        />
        <button
          type="button"
          onClick={onTrack}
          disabled={trackLoading}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-primary-700 disabled:opacity-70"
        >
          {trackLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
          Track Order
        </button>
      </div>

      {trackError && (
        <div className="mt-4 flex items-start gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{trackError}</span>
        </div>
      )}

      {trackedOrder && (
        <div className="mt-5 rounded-2xl border border-primary-200 bg-primary-50 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-display text-lg font-extrabold text-primary-900">{trackedOrder.tracking_code}</span>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-primary-700">{trackedOrder.customer_name} · {trackedOrder.location}</span>
          </div>
          <ol className="mt-4 space-y-3">
            {ORDER_STEPS.map((step, index) => {
              const done = currentStep >= index;
              return (
                <li key={step.value} className="flex items-center gap-3">
                  <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${done ? 'bg-primary-600 text-white' : 'bg-white text-neutral-400 border border-neutral-200'}`}>
                    {done ? <Check className="h-4 w-4" /> : index + 1}
                  </span>
                  <span>
                    <span className={`block text-sm font-bold ${done ? 'text-neutral-900' : 'text-neutral-400'}`}>{step.label}</span>
                    <span className="block text-xs text-neutral-500">{step.hint}</span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      )}
    </div>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-neutral-800">{label} {required && <span className="text-accent-500">*</span>}</span>
      {children}
    </label>
  );
}
