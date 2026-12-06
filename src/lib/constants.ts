export const WHATSAPP_LINK_NUMBER = '2348025029327';
export const WHATSAPP_DISPLAY_NUMBER = '+234 802 502 9327';

export const SERVICE_AREA = 'Delta State';

export type LocationZone =
  | 'Asaba Central'
  | 'Asaba Nearby'
  | 'Warri / Effurun / Uvwie'
  | 'Ughelli / Sapele / Abraka'
  | 'Agbor / Oleh / Ozoro / Kwale'
  | 'Other Delta Town';

export type WeightOption = 'light' | 'medium' | 'heavy' | 'bulky';

export type DeltaLocationGroup = {
  label: Exclude<LocationZone, 'Other Delta Town'>;
  locations: string[];
};

export const deltaLocationGroups: DeltaLocationGroup[] = [
  {
    label: 'Asaba Central',
    locations: ['Summit', 'Cable Point', 'GRA Asaba', 'Okwe', 'Anwai', 'Jesus Saves', 'Nnebisi Road', 'Midwifery', 'Umuagu', 'Oduke', 'Umunede Road'],
  },
  {
    label: 'Asaba Nearby',
    locations: ['Okpanam', 'Ibusa', 'Oko', 'Akwukwu-Igbo', 'Ugbolu', 'Illah', 'Ogwashi-Uku', 'Ubulu-Uku', 'Issele-Uku', 'Issele-Azagba'],
  },
  {
    label: 'Warri / Effurun / Uvwie',
    locations: ['Warri', 'Effurun', 'Udu', 'Osubi', 'Okuokoko', 'Ekpan', 'Refinery Road', 'PTI', 'Jakpa'],
  },
  {
    label: 'Ughelli / Sapele / Abraka',
    locations: ['Ughelli', 'Sapele', 'Abraka', 'Orogun', 'Oghara', 'Mosogar', 'Koko', 'Jesse', 'Otu-Jeremi'],
  },
  {
    label: 'Agbor / Oleh / Ozoro / Kwale',
    locations: ['Agbor', 'Oleh', 'Ozoro', 'Kwale', 'Ashaka', 'Obiaruku', 'Umunede', 'Ika', 'Ndokwa', 'Isoko', 'Patani', 'Bomadi', 'Burutu', 'Warri South', 'Warri North'],
  },
];

export const deliveryFeeByZone: Record<LocationZone, number> = {
  'Asaba Central': 1000,
  'Asaba Nearby': 2000,
  'Warri / Effurun / Uvwie': 2000,
  'Ughelli / Sapele / Abraka': 2000,
  'Agbor / Oleh / Ozoro / Kwale': 3000,
  'Other Delta Town': 3000,
};

export const serviceChargeByWeight: Record<WeightOption, number> = {
  light: 1500,
  medium: 2000,
  heavy: 2500,
  bulky: 3500,
};

export const weightOptions: { value: WeightOption; label: string; hint: string }[] = [
  { value: 'light', label: 'Light', hint: 'Under 5kg · small bag' },
  { value: 'medium', label: 'Medium', hint: '5–15kg' },
  { value: 'heavy', label: 'Heavy', hint: '15–30kg' },
  { value: 'bulky', label: 'Bulky', hint: 'Rice, cartons, gallons' },
];

export const formatNgn = (amount: number): string => `NGN ${amount.toLocaleString('en-NG')}`;
