import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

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
