import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export type DeliveryTime = 'urgent' | 'today' | 'schedule';
export type TransportMode = 'bike' | 'car' | 'keke' | 'foot';

export interface ShoppingRequest {
  customer_name: string;
  phone: string;
  whatsapp: string;
  delivery_address: string;
  shopping_list: string;
  budget?: string;
  delivery_time: DeliveryTime;
}

export interface ShopperApplication {
  name: string;
  phone: string;
  area: string;
  transport: TransportMode;
}
