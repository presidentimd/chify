import { useState } from 'react';
import { Send, Loader2, CheckCircle2, AlertCircle, MessageCircle, Copy, Check } from 'lucide-react';
import { supabase, type ShoppingRequest, type DeliveryTime } from '@/lib/supabase';
import {
  WHATSAPP_LINK_NUMBER,
  SERVICE_AREA,
  SERVICE_CHARGE_DISPLAY,
  DELIVERY_FEE_DISPLAY,
  TOTAL_FEES_DISPLAY,
} from '@/lib/constants';

type Status = 'idle' | 'loading' | 'success' | 'error';

const FORMSUBMIT_EMAIL = 'info@chify.com.ng';
const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;
const SHOPPING_REQUESTS_KEY = 'chify-shopping-requests';

const timeOptions: { value: DeliveryTime; label: string; hint: string }[] = [
  { value: 'urgent', label: 'Urgent', hint: 'Within 1–2 hours' },
  { value: 'today', label: 'Today', hint: 'Later today' },
  { value: 'schedule', label: 'Schedule', hint: 'Pick a future time' },
];

function timeLabel(value: DeliveryTime): string {
  return timeOptions.find((o) => o.value === value)?.label ?? value;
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

function saveShoppingRequestLocally(form: ShoppingRequest, deliverySelection: string): void {
  try {
    const saved = localStorage.getItem(SHOPPING_REQUESTS_KEY);
    const requests = saved
      ? JSON.parse(saved) as Array<ShoppingRequest & { delivery_selection: string; submitted_at: string }>
      : [];
    requests.push({ ...form, delivery_selection: deliverySelection, submitted_at: new Date().toISOString() });
    localStorage.setItem(SHOPPING_REQUESTS_KEY, JSON.stringify(requests));
  } catch {
    return;
  }
}

function formatBudget(value: string | undefined): string {
  const trimmed = value?.trim();
  if (!trimmed) {
    return 'Not specified';
  }
  const normalized = trimmed.replace(/\u20A6\s*/g, 'NGN ');
  return /^NGN\b/i.test(normalized) ? normalized : `NGN ${normalized}`;
}

function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text).then(() => true).catch(() => copyTextWithTextArea(text));
  }
  return copyTextWithTextArea(text);
}

function copyTextWithTextArea(text: string): Promise<boolean> {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.setAttribute('readonly', '');
  textArea.style.position = 'fixed';
  textArea.style.opacity = '0';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  const copied = document.execCommand('copy');
  document.body.removeChild(textArea);
  return Promise.resolve(copied);
}

function buildWhatsAppMessage(form: ShoppingRequest, deliverySelection: string): string {
  const lines: string[] = [
    '*New ChiFy Errand Request*',
    '',
    `*Name:* ${form.customer_name}`,
    `*Phone:* ${form.phone}`,
    `*WhatsApp:* ${form.whatsapp}`,
    `*Delivery Address:* ${form.delivery_address}`,
    `*Location:* ${SERVICE_AREA}`,
    `*Delivery Time:* ${deliverySelection}`,
  ];
  if (form.budget?.trim()) {
    lines.push(`*Budget:* ${formatBudget(form.budget)}`);
  }
  lines.push('');
  lines.push('*Errand / Shopping List:*');
  lines.push(form.shopping_list);
  lines.push('');
  lines.push('*Fees:*');
  lines.push(`Service Charge: ${SERVICE_CHARGE_DISPLAY}`);
  lines.push(`Delivery Fee: ${DELIVERY_FEE_DISPLAY}`);
  lines.push(`Total Fees: ${TOTAL_FEES_DISPLAY}`);
  return lines.join('\n');
}

export function ShoppingListForm() {
  const [form, setForm] = useState<ShoppingRequest>({
    customer_name: '',
    phone: '',
    whatsapp: '',
    delivery_address: '',
    shopping_list: '',
    budget: '',
    delivery_time: 'today',
  });
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [deliveryDateTime, setDeliveryDateTime] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [whatsappMessage, setWhatsappMessage] = useState('');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const update = (k: keyof ShoppingRequest, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (form.delivery_time !== 'urgent' && !deliveryDateTime) {
      setStatus('error');
      setError(`Please choose a ${form.delivery_time === 'today' ? 'time for later today' : 'date and time to schedule'} your request.`);
      return;
    }

    setStatus('loading');
    const deliverySelection = formatDeliverySelection(form.delivery_time, deliveryDateTime);
    const message = buildWhatsAppMessage(form, deliverySelection);

    const waUrl = `https://wa.me/${WHATSAPP_LINK_NUMBER}?text=${encodeURIComponent(message)}`;
    setWhatsappUrl(waUrl);
    setWhatsappMessage(message);

    const emailEndpoint = FORMSPREE_ENDPOINT ?? `https://formsubmit.co/ajax/${encodeURIComponent(FORMSUBMIT_EMAIL)}`;
    const emailPromise = fetch(emailEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: `New ChiFy Errand Request — ${form.customer_name}`,
        _template: 'table',
        'Customer Name': form.customer_name,
        Phone: form.phone,
        WhatsApp: form.whatsapp,
        'Delivery Address': form.delivery_address,
        Location: SERVICE_AREA,
        'Delivery Time': deliverySelection,
        Budget: formatBudget(form.budget),
        'Errand / Shopping List': form.shopping_list,
        'Service Charge': SERVICE_CHARGE_DISPLAY,
        'Delivery Fee': DELIVERY_FEE_DISPLAY,
        'Total Fees': TOTAL_FEES_DISPLAY,
      }),
    }).catch(() => undefined);

    saveShoppingRequestLocally(form, deliverySelection);
    const dbPromise = supabase
      ? supabase.from('shopping_requests').insert({ ...form, delivery_selection: deliverySelection })
      : Promise.resolve();
    void Promise.all([emailPromise, dbPromise]).catch(() => undefined);
    setStatus('success');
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
              Your errand details have been received and saved. Our team will contact you to confirm your request.
            </p>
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
                onClick={() => {
                  void copyText(whatsappMessage).then((copied) => setCopyStatus(copied ? 'copied' : 'error'));
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-300 bg-white px-6 py-3 text-sm font-bold text-primary-700 transition-colors hover:bg-primary-100"
              >
                {copyStatus === 'copied' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copyStatus === 'copied' ? 'Copied!' : copyStatus === 'error' ? 'Try Again' : 'Copy My List'}
              </button>
            </div>
            <p className="mt-3 text-xs text-neutral-500">
              WhatsApp opens only if you choose it. Copy My List copies the full request message.
            </p>
            <button
              onClick={() => {
                setForm({
                  customer_name: '', phone: '', whatsapp: '', delivery_address: '',
                  shopping_list: '', budget: '', delivery_time: 'today',
                });
                setDeliveryDateTime('');
                setWhatsappUrl('');
                setWhatsappMessage('');
                setCopyStatus('idle');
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
          <span className="text-sm font-bold uppercase tracking-wider text-primary-600">
            Errand List
          </span>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-neutral-900 text-center sm:text-5xl">
            SEND US ANYTHING YOU WANT
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            Fill in the details below and we'll connect you to a verified ChiFy Shopper in Asaba + Environs.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-10 space-y-5 rounded-3xl border border-neutral-200 bg-white p-6 shadow-xl shadow-primary-900/5 sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Your name" required>
              <input
                required
                value={form.customer_name}
                onChange={(e) => update('customer_name', e.target.value)}
                placeholder="e.g. Chioma Okafor"
                className={inputCls}
              />
            </Field>
            <Field label="Phone number" required>
              <input
                required
                type="tel"
                value={form.phone}
                onChange={(e) => update('phone', e.target.value)}
                placeholder="e.g. 0803 123 4567"
                className={inputCls}
              />
            </Field>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="WhatsApp number" required>
              <input
                required
                type="tel"
                value={form.whatsapp}
                onChange={(e) => update('whatsapp', e.target.value)}
                placeholder="e.g. 0803 123 4567"
                className={inputCls}
              />
            </Field>
            <Field label="Delivery address in Asaba + Environs" required>
              <input
                required
                value={form.delivery_address}
                onChange={(e) => update('delivery_address', e.target.value)}
                placeholder="e.g. 12 Nnebisi Rd, Asaba"
                className={inputCls}
              />
            </Field>
          </div>

          <Field label="Your errand / shopping list" required>
            <textarea
              required
              value={form.shopping_list}
              onChange={(e) => update('shopping_list', e.target.value)}
              rows={5}
              placeholder="List everything you need, e.g.&#10;• 1 bag of rice (5kg)&#10;• Pick up parcel from ABC Logistics&#10;• Pay electricity bill&#10;• Buy Dettol soap from pharmacy"
              className={`${inputCls} resize-y`}
            />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Estimated budget (optional)">
              <input
                value={form.budget}
                onChange={(e) => update('budget', e.target.value)}
                placeholder="e.g. NGN 150,000"
                className={inputCls}
              />
            </Field>
            <Field label="Delivery time" required>
              <div className="grid grid-cols-3 gap-2">
                {timeOptions.map((o) => (
                  <button
                    type="button"
                    key={o.value}
                    onClick={() => {
                      update('delivery_time', o.value);
                      setDeliveryDateTime('');
                    }}
                    className={`rounded-xl border-2 px-2 py-2.5 text-center transition-all ${
                      form.delivery_time === o.value
                        ? 'border-primary-600 bg-primary-50'
                        : 'border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    <div className="text-sm font-bold text-neutral-900">{o.label}</div>
                    <div className="text-[11px] text-neutral-500">{o.hint}</div>
                  </button>
                ))}
              </div>
              {form.delivery_time !== 'urgent' && (
                <div className="mt-3 rounded-2xl border border-primary-200 bg-primary-50 p-4">
                  <label className="block text-sm font-semibold text-primary-950">
                    {form.delivery_time === 'today' ? 'Choose a time for later today' : 'Choose a date and time'}
                    <span className="ml-1 text-accent-600">*</span>
                    <input
                      required
                      type={form.delivery_time === 'today' ? 'time' : 'datetime-local'}
                      value={deliveryDateTime}
                      onChange={(event) => setDeliveryDateTime(event.target.value)}
                      className={`${inputCls} mt-2 bg-white`}
                    />
                  </label>
                </div>
              )}
            </Field>
          </div>

          {status === 'error' && (
            <div className="flex items-start gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
            <h4 className="text-sm font-bold text-neutral-900">Suggested fees breakdown</h4>
            <div className="mt-3 space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-neutral-600">Service Charge</span>
                <span className="font-semibold text-neutral-900">{SERVICE_CHARGE_DISPLAY}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-neutral-600">Delivery Fee</span>
                <span className="font-semibold text-neutral-900">{DELIVERY_FEE_DISPLAY}</span>
              </div>
              <div className="flex items-center justify-between border-t border-neutral-200 pt-2">
                <span className="font-bold text-neutral-900">Suggested Total Fees</span>
                <span className="font-bold text-primary-700">{TOTAL_FEES_DISPLAY}</span>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-neutral-600">
              Suggested payment only. Final fees will be calculated by your ChiFy Shopper based on location, weight, and shopper value to purchase / go for errands.
            </p>
            <p className="mt-2 text-xs text-neutral-500">
              You also pay for any items purchased. Item cost + {TOTAL_FEES_DISPLAY} suggested fees = your total.
            </p>
          </div>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-primary-600 px-7 py-4 text-base font-bold text-white shadow-lg shadow-primary-600/25 transition-all hover:-translate-y-0.5 hover:bg-primary-700 disabled:translate-y-0 disabled:opacity-70"
          >
            {status === 'loading' ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Send className="h-5 w-5" />
            )}
            {status === 'loading' ? 'Sending your list...' : 'Send Errand List'}
          </button>
          <p className="text-center text-xs text-neutral-400">
            By submitting, you agree to be contacted on WhatsApp about your order.
          </p>
        </form>
      </div>
    </section>
  );
}

const inputCls =
  'w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 transition-colors focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20';

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-neutral-800">
        {label} {required && <span className="text-accent-500">*</span>}
      </span>
      {children}
    </label>
  );
}
