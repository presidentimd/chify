import { supabase } from '@/lib/supabase';

export type OrderStatus = 'received' | 'shopping' | 'on_the_way' | 'delivered';

export type TrackedOrder = {
  tracking_code: string;
  status: OrderStatus;
  customer_name: string;
  location: string;
  created_at?: string;
};

export const ORDER_STEPS: { value: OrderStatus; label: string; hint: string }[] = [
  { value: 'received', label: 'Order Received', hint: 'We have your list' },
  { value: 'shopping', label: 'Shopping', hint: 'Your shopper is buying' },
  { value: 'on_the_way', label: 'On the Way', hint: 'Rider heading to you' },
  { value: 'delivered', label: 'Delivered', hint: 'Enjoy your order' },
];

export function normalizeTrackingCode(raw: string): string {
  const trimmed = raw.trim().toUpperCase();
  if (!trimmed) return '';
  return /^CHF-/.test(trimmed) ? trimmed : `CHF-${trimmed}`;
}

export async function fetchOrder(rawCode: string): Promise<TrackedOrder | null> {
  const code = normalizeTrackingCode(rawCode);
  if (!code || !supabase) return null;

  const { data, error } = await supabase.rpc('track_order', { p_code: code });
  if (error || !data || data.length === 0) return null;

  const row = data[0];
  return {
    tracking_code: row.tracking_code,
    status: (row.status as OrderStatus) ?? 'received',
    customer_name: row.customer_name,
    location: row.location,
    created_at: row.created_at ?? undefined,
  };
}
