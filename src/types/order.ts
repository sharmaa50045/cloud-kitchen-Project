import type { LocalizedText } from '../config/kitchen';

export type OrderStatus =
  | 'confirmed'
  | 'preparing'
  | 'out_for_delivery'
  | 'delivered';

export interface OrderLineItem {
  id: string;
  name: LocalizedText;
  price: number;
  qty: number;
  isVeg: boolean;
}

export interface KitchenOrder {
  id: string;
  createdAt: string;
  status: OrderStatus;
  items: OrderLineItem[];
  subtotal: number;
  customerName: string;
  deliveryAddress: string;
  notes: string;
  paymentMethod: 'COD' | 'UPI';
  isSample?: boolean;
}

export const ORDER_STATUS_STEPS: {
  id: OrderStatus;
  label: LocalizedText;
  shortLabel: LocalizedText;
  description: LocalizedText;
}[] = [
  {
    id: 'confirmed',
    label: { en: 'Order Confirmed', hi: 'ऑर्डर कन्फ़र्म' },
    shortLabel: { en: 'Confirmed', hi: 'कन्फ़र्म' },
    description: {
      en: 'Kitchen has received and confirmed your order.',
      hi: 'किचन को आपका ऑर्डर मिल गया है और कन्फ़र्म हो गया है।',
    },
  },
  {
    id: 'preparing',
    label: { en: 'Preparing Food', hi: 'खाना बन रहा है' },
    shortLabel: { en: 'Preparing', hi: 'बन रहा है' },
    description: {
      en: 'Your dishes are being cooked fresh and packed cleanly.',
      hi: 'आपका खाना ताज़ा बनाया और साफ़ पैक किया जा रहा है।',
    },
  },
  {
    id: 'out_for_delivery',
    label: { en: 'Out for Delivery', hi: 'डिलीवरी के लिए निकला' },
    shortLabel: { en: 'Out for Delivery', hi: 'रास्ते में' },
    description: {
      en: 'Your order is on the way to your doorstep.',
      hi: 'आपका ऑर्डर आपके पते की ओर निकल चुका है।',
    },
  },
  {
    id: 'delivered',
    label: { en: 'Delivered', hi: 'डिलीवर हो गया' },
    shortLabel: { en: 'Delivered', hi: 'डिलीवर' },
    description: {
      en: 'Order delivered safely. Enjoy your meal!',
      hi: 'ऑर्डर सुरक्षित पहुँच गया। गरमा-गरम खाने का आनंद लें!',
    },
  },
];

export function getStatusIndex(status: OrderStatus): number {
  return ORDER_STATUS_STEPS.findIndex((step) => step.id === status);
}

export function getNextStatus(status: OrderStatus): OrderStatus | null {
  const idx = getStatusIndex(status);
  if (idx < 0 || idx >= ORDER_STATUS_STEPS.length - 1) return null;
  return ORDER_STATUS_STEPS[idx + 1].id;
}

export function generateOrderId(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `DK-${num}`;
}
