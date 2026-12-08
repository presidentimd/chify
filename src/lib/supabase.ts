import { createClient } from '@supabase/supabase-js';
import type { LocationZone, WeightOption } from '@/lib/constants';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export type DeliveryTime = 'urgent' | 'today' | 'schedule';
export type TransportMode = 'bike' | 'bicycle' | 'car' | 'keke' | 'foot';

export interface ShoppingRequest {
  customer_name: string;
  phone: string;
  whatsapp: string;
  delivery_address: string;
  shopping_list: string;
  budget?: string;
  delivery_time: DeliveryTime;
  delivery_selection?: string;
  location: string;
  location_zone: LocationZone | '';
  weight: WeightOption | '';
  service_charge: number;
  delivery_fee: number;
  total_fees: number;
  tracking_code?: string;
  status?: string;
}

export interface ShopperApplication {
  name: string;
  phone: string;
  whatsapp: string;
  area: string;
  age: string;
  transport: TransportMode;
  available_days: string;
  bank_name: string;
  account_number: string;
  account_name: string;
}
