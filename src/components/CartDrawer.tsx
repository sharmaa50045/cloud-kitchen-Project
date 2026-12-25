import { useEffect, useMemo, useState } from 'react';
import { X, Plus, Minus, Trash2, Copy, MessageCircle, ShoppingBag } from 'lucide-react';
import {
  KITCHEN_CONFIG,
  UI_COPY,
  buildWhatsAppUrl,
  formatRupee,
  type Language,
  type MenuItem,
} from '../config/kitchen';
import { FoodMark } from './FoodMark';
import { generateOrderId, type KitchenOrder } from '../types/order';

interface CartEntry {
  item: MenuItem;
  qty: number;
}

interface CartDrawerProps {
  open: boolean;
  lang: Language;
  entries: CartEntry[];
  onClose: () => void;
  onIncrement: (itemId: string) => void;
  onDecrement: (itemId: string) => void;
  onRemove: (itemId: string) => void;
  onClear: () => void;
  onNotify: (msg: string) => void;
  onBrowseMenu: () => void;
  onOrderPlaced: (order: KitchenOrder) => void;
}

export function CartDrawer({
  open,
  lang,
  entries,
  onClose,
  onIncrement,
  onDecrement,
  onRemove,
  onClear,
  onNotify,
  onBrowseMenu,
  onOrderPlaced,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'UPI'>('COD');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const subtotal = useMemo(
    () => entries.reduce((sum, e) => sum + e.item.price * e.qty, 0),
    [entries]
  );

  const whatsappMessage = useMemo(() => {
    if (entries.length === 0) return '';
    const lines: string[] = [
      `Hello ${KITCHEN_CONFIG.name}! I would like to place an order:`,
      '',
    ];
    entries.forEach(({ item, qty }) => {
      const vegTag = item.isVeg ? 'Veg' : 'Non-Veg';
      lines.push(
        `• ${item.name.en} (${vegTag}) × ${qty} = ${formatRupee(item.price * qty)}`
      );
    });
    lines.push('');
    lines.push(
      `Estimated Subtotal: ${formatRupee(subtotal)}${
        KITCHEN_CONFIG.pricesArePlaceholders ? ' (sample rates)' : ''
      }`
    );
    lines.push(
      `Payment Preference: ${
        paymentMethod === 'COD' ? 'Cash on Delivery' : 'UPI on Delivery'
      }`
    );
    if (customerName.trim()) lines.push(`Name: ${customerName.trim()}`);
    if (deliveryAddress.trim()) lines.push(`Delivery Address: ${deliveryAddress.trim()}`);
    if (notes.trim()) lines.push(`Special Note: ${notes.trim()}`);
    lines.push('');
    lines.push('Please confirm availability and final bill. Thank you!');
    return lines.join('\n');
  }, [entries, subtotal, paymentMethod, customerName, deliveryAddress, notes]);

  if (!open) return null;

  const t = UI_COPY.cart;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      onNotify(
        lang === 'en' ? 'Order message copied' : 'ऑर्डर मैसेज कॉपी हो गया'
      );
    } catch {
      onNotify(
        lang === 'en'
          ? 'Could not copy automatically — please select and copy preview'
          : 'कॉपी नहीं हो सका — कृपया प्रीव्यू से कॉपी करें'
      );
    }
  };

  const createOrderRecord = (orderId: string): KitchenOrder => ({
    id: orderId,
    createdAt: new Date().toISOString(),
    status: 'confirmed',
    items: entries.map(({ item, qty }) => ({
      id: item.id,
      name: item.name,
      price: item.price,
      qty,
      isVeg: item.isVeg,
    })),
    subtotal,
    customerName: customerName.trim(),
    deliveryAddress: deliveryAddress.trim(),
    notes: notes.trim(),
    paymentMethod,
  });

  const handleSendWhatsApp = async () => {
    const orderId = generateOrderId();
    const messageWithId = `Order #${orderId}\n${whatsappMessage}`;
    const url = buildWhatsAppUrl(KITCHEN_CONFIG.whatsappNumber, messageWithId);
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      try {
        await navigator.clipboard.writeText(messageWithId);
      } catch {
        // Ignore clipboard failure silently and still record order
      }
      onNotify(
        lang === 'en'
          ? `Order #${orderId} saved to tracker & message copied!`
          : `ऑर्डर #${orderId} ट्रैकर में सेव हो गया और मैसेज कॉपी हो गया!`
      );
    }
    onOrderPlaced(createOrderRecord(orderId));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-end bg-[#1C1612]/55 backdrop-blur-[2px] md:items-stretch"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={onClose}
    >
      <aside
        className="flex max-h-[92vh] w-full flex-col rounded-t-2xl bg-[#FBF7F2] text-[#1C1612] shadow-2xl animate-sheet-up md:max-h-none md:h-full md:max-w-md md:rounded-none md:animate-drawer-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag handle on mobile */}
        <div className="mx-auto mt-2.5 h-1 w-10 rounded-full bg-[#D8CAB8] md:hidden" />

        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#E5DACB] px-5 py-4">
          <div className="flex items-baseline gap-2.5">
            <h2 id="cart-drawer-title" className="font-display text-xl font-semibold">
              {t.title[lang]}
            </h2>
            {entries.length > 0 && (
              <span className="text-xs font-medium text-[#5C4F45] tabular-nums">
                {entries.reduce((s, e) => s + e.qty, 0)} items
              </span>
            )}
          </div>
          <div className="flex items-center gap-1">
            {entries.length > 0 && (
              <button
                type="button"
                onClick={onClear}
                className="min-h-[40px] rounded-lg px-2.5 text-xs font-medium text-[#5C4F45] transition-colors hover:bg-[#F3ECE3] hover:text-[#B91C1C]"
              >
                {t.clearBtn[lang]}
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close cart"
              className="flex h-10 w-10 items-center justify-center rounded-lg text-[#5C4F45] transition-colors hover:bg-[#F3ECE3] hover:text-[#1C1612]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        {entries.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-14 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#E5DACB] bg-[#F3ECE3]">
              <ShoppingBag className="h-6 w-6 text-[#9A3412]" strokeWidth={1.6} />
            </div>
            <h3 className="font-display text-xl font-semibold text-[#1C1612]">
              {t.emptyTitle[lang]}
            </h3>
            <p className="mt-2 max-w-[28ch] text-sm leading-relaxed text-[#5C4F45]">
              {t.emptyDesc[lang]}
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBrowseMenu();
              }}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#C2410C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9A3412]"
            >
              {t.browseMenu[lang]}
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
              {/* Item list */}
              <ul className="divide-y divide-[#E5DACB]">
                {entries.map(({ item, qty }) => (
                  <li key={item.id} className="flex items-start justify-between gap-3 py-3.5 first:pt-0">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <FoodMark isVeg={item.isVeg} showLabel={false} />
                        <p className="truncate text-sm font-semibold text-[#1C1612]">
                          {item.name[lang]}
                        </p>
                      </div>
                      <p className="mt-1 text-xs text-[#5C4F45] tabular-nums">
                        {formatRupee(item.price)} × {qty} ={' '}
                        <span className="font-semibold text-[#1C1612]">
                          {formatRupee(item.price * qty)}
                        </span>
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <div className="flex items-center rounded-lg border border-[#E5DACB] bg-white">
                        <button
                          type="button"
                          onClick={() => onDecrement(item.id)}
                          aria-label={`Decrease quantity of ${item.name[lang]}`}
                          className="flex h-9 w-9 items-center justify-center text-[#5C4F45] transition-colors hover:text-[#1C1612]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-sm font-semibold tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onIncrement(item.id)}
                          aria-label={`Increase quantity of ${item.name[lang]}`}
                          className="flex h-9 w-9 items-center justify-center text-[#5C4F45] transition-colors hover:text-[#1C1612]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.name[lang]}`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-[#5C4F45] transition-colors hover:bg-[#FEE2E2]/60 hover:text-[#B91C1C]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Customer Details */}
              <div className="space-y-3 border-t border-[#E5DACB] pt-5">
                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-[#5C4F45]">
                    {t.customerName[lang]}
                  </span>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={lang === 'en' ? 'e.g. Rahul Sharma' : 'जैसे: राहुल शर्मा'}
                    className="w-full min-h-[44px] rounded-lg border border-[#E5DACB] bg-white px-3.5 py-2 text-sm text-[#1C1612] placeholder:text-[#9A8C7F] focus:border-[#C2410C] focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-[#5C4F45]">
                    {t.deliveryAddress[lang]}
                  </span>
                  <textarea
                    rows={2}
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder={
                      lang === 'en'
                        ? 'Flat / House no., street, landmark'
                        : 'मकान नं., गली, लैंडमार्क'
                    }
                    className="w-full rounded-lg border border-[#E5DACB] bg-white px-3.5 py-2.5 text-sm text-[#1C1612] placeholder:text-[#9A8C7F] focus:border-[#C2410C] focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-[#5C4F45]">
                    {t.notes[lang]}
                  </span>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={
                      lang === 'en'
                        ? 'Less spicy, extra chutney, no onion...'
                        : 'कम तीखा, एक्स्ट्रा चटनी...'
                    }
                    className="w-full min-h-[44px] rounded-lg border border-[#E5DACB] bg-white px-3.5 py-2 text-sm text-[#1C1612] placeholder:text-[#9A8C7F] focus:border-[#C2410C] focus:outline-none"
                  />
                </label>

                <div>
                  <span className="mb-1.5 block text-xs font-medium text-[#5C4F45]">
                    {t.paymentLabel[lang]}
                  </span>
                  <div className="grid grid-cols-2 gap-1 rounded-lg bg-[#F3ECE3] p-1">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('COD')}
                      className={`min-h-[40px] rounded-md px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                        paymentMethod === 'COD'
                          ? 'bg-white text-[#1C1612] shadow-sm'
                          : 'text-[#5C4F45] hover:text-[#1C1612]'
                      }`}
                    >
                      {t.paymentCod[lang]}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('UPI')}
                      className={`min-h-[40px] rounded-md px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                        paymentMethod === 'UPI'
                          ? 'bg-white text-[#1C1612] shadow-sm'
                          : 'text-[#5C4F45] hover:text-[#1C1612]'
                      }`}
                    >
                      {t.paymentUpi[lang]}
                    </button>
                  </div>
                </div>
              </div>

              {/* Live WhatsApp Message Preview */}
              <div className="border-t border-[#E5DACB] pt-5">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-medium text-[#5C4F45]">
                    {t.previewLabel[lang]}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[32px] items-center gap-1 rounded-md px-2 text-xs font-medium text-[#C2410C] transition-colors hover:bg-[#FFF1E8]"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    {t.copyBtn[lang]}
                  </button>
                </div>
                <pre className="max-h-36 overflow-y-auto whitespace-pre-wrap rounded-lg border border-[#E5DACB] bg-white p-3 font-sans text-xs leading-relaxed text-[#5C4F45]">
                  {whatsappMessage}
                </pre>
              </div>
            </div>

            {/* Sticky Footer Actions */}
            <div className="border-t border-[#E5DACB] bg-[#FBF7F2] px-5 py-4">
              <div className="mb-1 flex items-baseline justify-between">
                <span className="text-sm font-medium text-[#5C4F45]">
                  {t.subtotal[lang]}
                </span>
                <span className="font-display text-2xl font-semibold text-[#1C1612] tabular-nums">
                  {formatRupee(subtotal)}
                </span>
              </div>
              {KITCHEN_CONFIG.pricesArePlaceholders && (
                <p className="mb-3 text-[11px] text-[#5C4F45]">
                  {t.placeholderRateNote[lang]}
                </p>
              )}
              <button
                type="button"
                onClick={handleSendWhatsApp}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#15803D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534] active:scale-[0.99]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.sendBtn[lang]}</span>
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
