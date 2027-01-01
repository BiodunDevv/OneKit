export interface CheckoutItem {
  id: string;
  name: string;
  about?: string;
  price: number;
  quantity: number;
  image?: string;
  most?: number;
}

export interface CheckoutDelivery {
  id: string;
  name: string;
  about: string;
  price: number;
}

export const checkoutItems: CheckoutItem[] = [
  { id: 'mug', name: 'Stoneware mug', about: 'Sand, 350 ml', price: 18, quantity: 2, most: 6 },
  { id: 'towel', name: 'Linen towel', about: 'Oat, 50 × 70 cm', price: 24, quantity: 1, most: 4 },
  { id: 'board', name: 'Oak board', about: 'Small', price: 42, quantity: 1, most: 3 },
];

export const checkoutDelivery: CheckoutDelivery[] = [
  { id: 'standard', name: 'Standard', about: '3 to 5 working days', price: 0 },
  { id: 'express', name: 'Express', about: 'Next working day', price: 9 },
];

export const checkoutCountries = [
  'Canada',
  'Ghana',
  'Kenya',
  'Nigeria',
  'United Kingdom',
  'United States',
];
