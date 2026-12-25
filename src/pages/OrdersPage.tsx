import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChefHat,
  Bike,
  PackageCheck,
  Search,
  MessageCircle,
  RotateCcw,
  Trash2,
  ArrowRight,
  ShoppingBag,
  X,
} from 'lucide-react';
import { KITCHEN_CONFIG, formatRupee, type Language } from '../config/kitchen';
import {
  ORDER_STATUS_STEPS,
  getNextStatus,
  getStatusIndex,
  type KitchenOrder,
  type OrderStatus,
} from '../types/order';
import { FoodMark } from '../components/FoodMark';

type OrderFilter = 'all' | 'active' | 'delivered';

interface OrdersPageProps {
  lang: Language;
  orders: KitchenOrder[];
  onUpdateStatus: (orderId: string, nextStatus: OrderStatus) => void;
  onDeleteOrder: (orderId: string) => void;
  onReorder: (order: KitchenOrder) => void;
  onCreateSampleOrder: () => void;
  onBrowseMenu: () => void;
  onSendWhatsAppMessage: (message: string) => void;
}

function StatusIcon({ status, className = 'h-4 w-4' }: { status: OrderStatus; className?: string }) {
  switch (status) {
    case 'confirmed':
      return <CheckCircle2 className={className} />;
    case 'preparing':
      return <ChefHat className={className} />;
    case 'out_for_delivery':
      return <Bike className={className} />;
    case 'delivered':
      return <PackageCheck className={className} />;
  }
}

function getStatusAccentClass(status: OrderStatus): string {
  switch (status) {
    case 'confirmed':
      return 'text-[#9A3412] bg-[#FFF1E8]';
    case 'preparing':
      return 'text-[#B45309] bg-[#FEF3C7]';
    case 'out_for_delivery':
      return 'text-[#1D4ED8] bg-[#DBEAFE]';
    case 'delivered':
      return 'text-[#15803D] bg-[#DCFCE7]';
  }
}

function formatOrderTime(iso: string, lang: Language): string {
  try {
    return new Date(iso).toLocaleString(lang === 'hi' ? 'hi-IN' : 'en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

export function OrdersPage({
  lang,
  orders,
  onUpdateStatus,
  onDeleteOrder,
  onReorder,
  onCreateSampleOrder,
  onBrowseMenu,
  onSendWhatsAppMessage,
}: OrdersPageProps) {
  const [filter, setFilter] = useState<OrderFilter>('all');
  const [searchId, setSearchId] = useState('');

  const activeCount = useMemo(
    () => orders.filter((o) => o.status !== 'delivered').length,
    [orders]
  );
  const deliveredCount = useMemo(
    () => orders.filter((o) => o.status === 'delivered').length,
    [orders]
  );

  const filteredOrders = useMemo(() => {
    const q = searchId.trim().toLowerCase();
    return orders.filter((order) => {
      if (filter === 'active' && order.status === 'delivered') return false;
      if (filter === 'delivered' && order.status !== 'delivered') return false;
      if (q && !order.id.toLowerCase().includes(q) && !order.customerName.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [orders, filter, searchId]);

  return (
    <div className="animate-fade-up">
      {/* Page Header */}
      <section className="border-b border-[#E5DACB] bg-[#F3ECE3]/60 py-10 md:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="font-display text-3xl font-bold tracking-tight text-[#1C1612] md:text-5xl">
                {lang === 'en' ? 'Orders & Tracking' : 'ऑर्डर्स और ट्रैकिंग'}
              </h1>
              <p className="mt-2.5 max-w-[56ch] text-sm leading-relaxed text-[#5C4F45] md:text-base">
                {lang === 'en'
                  ? 'Track your Divya Kitchen order status from Confirmed to Preparing, Out for Delivery, and Delivered.'
                  : 'अपने Divya Kitchen ऑर्डर का स्टेटस देखें: कन्फ़र्म, बन रहा है, आउट फ़ॉर डिलीवरी और डिलीवर।'}
              </p>
            </div>
            <p className="max-w-sm rounded-lg bg-[#FFF1E8] px-3.5 py-2.5 text-xs leading-relaxed text-[#9A3412]">
              {lang === 'en'
                ? 'Orders placed on this device are saved locally in your browser. Status controls let you preview live kitchen updates.'
                : 'इस डिवाइस से किए गए ऑर्डर ब्राउज़र में सेव होते हैं। आप लाइव स्टेटस अपडेट टेस्ट कर सकते हैं।'}
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {orders.length === 0 ? (
            <div className="mx-auto flex max-w-lg flex-col items-center rounded-2xl border border-[#E5DACB] bg-white px-6 py-14 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#E5DACB] bg-[#F3ECE3]">
                <ShoppingBag className="h-6 w-6 text-[#C2410C]" strokeWidth={1.6} />
              </div>
              <h2 className="font-display text-2xl font-semibold text-[#1C1612]">
                {lang === 'en' ? 'No orders yet' : 'अभी कोई ऑर्डर नहीं है'}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5C4F45]">
                {lang === 'en'
                  ? 'Add dishes from the menu and place an order through WhatsApp, or load a sample demo order to preview the delivery tracker.'
                  : 'मेन्यू से डिश चुनकर WhatsApp पर ऑर्डर करें, या ट्रैकर देखने के लिए एक डेमो ऑर्डर आज़माएँ।'}
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={onBrowseMenu}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#C2410C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9A3412] whitespace-nowrap"
                >
                  {lang === 'en' ? 'Browse Menu' : 'मेन्यू देखें'}
                </button>
                <button
                  type="button"
                  onClick={onCreateSampleOrder}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#D8CAB8] bg-[#FBF7F2] px-5 py-2.5 text-sm font-semibold text-[#1C1612] transition-colors hover:bg-[#F3ECE3] whitespace-nowrap"
                >
                  {lang === 'en' ? 'Try Demo Order Tracker' : 'डेमो ऑर्डर ट्रैकर देखें'}
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Filter + Order ID Search Toolbar */}
              <div className="flex flex-col gap-4 border-b border-[#E5DACB] pb-5 sm:flex-row sm:items-center sm:justify-between">
                <div
                  role="tablist"
                  aria-label="Filter orders"
                  className="inline-flex w-fit items-center rounded-lg bg-[#F3ECE3] p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={filter === 'all'}
                    onClick={() => setFilter('all')}
                    className={`min-h-[38px] rounded-md px-3.5 text-xs font-semibold transition-colors whitespace-nowrap tabular-nums ${
                      filter === 'all'
                        ? 'bg-white text-[#1C1612] shadow-sm'
                        : 'text-[#5C4F45] hover:text-[#1C1612]'
                    }`}
                  >
                    {lang === 'en' ? `All (${orders.length})` : `सभी (${orders.length})`}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={filter === 'active'}
                    onClick={() => setFilter('active')}
                    className={`min-h-[38px] rounded-md px-3.5 text-xs font-semibold transition-colors whitespace-nowrap tabular-nums ${
                      filter === 'active'
                        ? 'bg-white text-[#1C1612] shadow-sm'
                        : 'text-[#5C4F45] hover:text-[#1C1612]'
                    }`}
                  >
                    {lang === 'en' ? `Active (${activeCount})` : `चालू (${activeCount})`}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={filter === 'delivered'}
                    onClick={() => setFilter('delivered')}
                    className={`min-h-[38px] rounded-md px-3.5 text-xs font-semibold transition-colors whitespace-nowrap tabular-nums ${
                      filter === 'delivered'
                        ? 'bg-white text-[#1C1612] shadow-sm'
                        : 'text-[#5C4F45] hover:text-[#1C1612]'
                    }`}
                  >
                    {lang === 'en'
                      ? `Delivered (${deliveredCount})`
                      : `डिलीवर (${deliveredCount})`}
                  </button>
                </div>

                <div className="relative w-full sm:max-w-xs">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C4F45]" />
                  <input
                    type="search"
                    value={searchId}
                    onChange={(e) => setSearchId(e.target.value)}
                    placeholder={
                      lang === 'en' ? 'Search Order ID (e.g. DK-...)' : 'ऑर्डर ID खोजें (DK-...)'
                    }
                    aria-label="Search order ID"
                    className="min-h-[42px] w-full rounded-lg border border-[#E5DACB] bg-white pl-9 pr-9 text-sm text-[#1C1612] placeholder:text-[#9A8C7F] focus:border-[#C2410C] focus:outline-none"
                  />
                  {searchId && (
                    <button
                      type="button"
                      onClick={() => setSearchId('')}
                      aria-label="Clear order search"
                      className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#5C4F45] hover:bg-[#F3ECE3]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Orders List */}
              {filteredOrders.length === 0 ? (
                <div className="py-12 text-center text-sm text-[#5C4F45]">
                  {lang === 'en'
                    ? 'No orders match your filter.'
                    : 'इस फ़िल्टर में कोई ऑर्डर नहीं मिला।'}
                </div>
              ) : (
                <div className="mt-8 space-y-6">
                  {filteredOrders.map((order) => {
                    const currentIdx = getStatusIndex(order.status);
                    const currentStep = ORDER_STATUS_STEPS[currentIdx];
                    const nextStatus = getNextStatus(order.status);
                    const nextStep = nextStatus
                      ? ORDER_STATUS_STEPS.find((s) => s.id === nextStatus)
                      : null;

                    return (
                      <article
                        key={order.id}
                        className="rounded-2xl border border-[#E5DACB] bg-white p-5 sm:p-7"
                      >
                        {/* Card Header */}
                        <div className="flex flex-col justify-between gap-4 border-b border-[#E5DACB] pb-5 sm:flex-row sm:items-start">
                          <div>
                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#5C4F45]">
                              <span className="font-semibold text-[#1C1612] tabular-nums">
                                Order #{order.id}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">
                                {formatOrderTime(order.createdAt, lang)}
                              </span>
                              {order.isSample && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="font-medium text-[#C2410C]">
                                    {lang === 'en' ? 'Demo preview' : 'डेमो प्रीव्यू'}
                                  </span>
                                </>
                              )}
                            </div>

                            <div
                              className={`mt-2.5 inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${getStatusAccentClass(
                                order.status
                              )}`}
                            >
                              <StatusIcon status={order.status} className="h-3.5 w-3.5" />
                              <span>{currentStep.label[lang]}</span>
                            </div>
                            <p className="mt-1.5 text-xs text-[#5C4F45]">
                              {currentStep.description[lang]}
                            </p>
                          </div>

                          <div className="flex items-baseline justify-between gap-4 sm:flex-col sm:items-end">
                            <span className="font-display text-2xl font-semibold text-[#1C1612] tabular-nums">
                              {formatRupee(order.subtotal)}
                            </span>
                            <span className="text-xs text-[#5C4F45]">
                              {order.paymentMethod === 'COD'
                                ? lang === 'en'
                                  ? 'Cash on Delivery'
                                  : 'कैश ऑन डिलीवरी'
                                : lang === 'en'
                                  ? 'UPI on Delivery'
                                  : 'UPI पेमेंट'}
                            </span>
                          </div>
                        </div>

                        {/* 4-Step Visual Order Progress Tracker */}
                        <div className="border-b border-[#E5DACB] py-6">
                          <ol
                            aria-label={`Order ${order.id} status timeline`}
                            className="grid gap-4 sm:grid-cols-4 sm:gap-3"
                          >
                            {ORDER_STATUS_STEPS.map((step, idx) => {
                              const isCompleted = idx <= currentIdx;
                              const isCurrent = idx === currentIdx;
                              return (
                                <li
                                  key={step.id}
                                  className="relative flex items-start gap-3 sm:flex-col sm:items-start sm:gap-2"
                                >
                                  <div className="flex items-center gap-2 sm:w-full">
                                    <span
                                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                                        isCurrent
                                          ? 'border-[#C2410C] bg-[#C2410C] text-white'
                                          : isCompleted
                                            ? 'border-[#15803D] bg-[#15803D] text-white'
                                            : 'border-[#E5DACB] bg-[#FBF7F2] text-[#9A8C7F]'
                                      }`}
                                    >
                                      <StatusIcon status={step.id} className="h-4 w-4" />
                                    </span>
                                    {idx < ORDER_STATUS_STEPS.length - 1 && (
                                      <span
                                        aria-hidden="true"
                                        className={`hidden h-[2px] flex-1 sm:block ${
                                          idx < currentIdx ? 'bg-[#15803D]' : 'bg-[#E5DACB]'
                                        }`}
                                      />
                                    )}
                                  </div>
                                  <div className="pt-1 sm:pt-0">
                                    <p
                                      className={`text-xs font-semibold ${
                                        isCompleted ? 'text-[#1C1612]' : 'text-[#9A8C7F]'
                                      }`}
                                    >
                                      {step.shortLabel[lang]}
                                    </p>
                                    {isCurrent && (
                                      <p className="mt-0.5 text-[11px] font-medium text-[#C2410C]">
                                        {lang === 'en' ? 'Current stage' : 'अभी की स्थिति'}
                                      </p>
                                    )}
                                  </div>
                                </li>
                              );
                            })}
                          </ol>

                          {/* Kitchen Status Switcher (interactive preview / local owner update) */}
                          <div className="mt-6 flex flex-wrap items-center gap-2">
                            <span className="mr-1 text-[11px] font-medium text-[#5C4F45]">
                              {lang === 'en' ? 'Set status:' : 'स्टेटस बदलें:'}
                            </span>
                            {ORDER_STATUS_STEPS.map((step) => {
                              const active = order.status === step.id;
                              return (
                                <button
                                  key={step.id}
                                  type="button"
                                  onClick={() => onUpdateStatus(order.id, step.id)}
                                  className={`min-h-[34px] rounded-md border px-2.5 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                                    active
                                      ? 'border-[#1C1612] bg-[#1C1612] text-[#FBF7F2]'
                                      : 'border-[#E5DACB] bg-[#FBF7F2] text-[#5C4F45] hover:border-[#C2410C] hover:text-[#1C1612]'
                                  }`}
                                >
                                  {step.shortLabel[lang]}
                                </button>
                              );
                            })}
                            {nextStep && (
                              <button
                                type="button"
                                onClick={() => onUpdateStatus(order.id, nextStep.id)}
                                className="ml-auto inline-flex min-h-[34px] items-center gap-1 rounded-md bg-[#FFF1E8] px-3 text-[11px] font-semibold text-[#9A3412] transition-colors hover:bg-[#C2410C] hover:text-white whitespace-nowrap"
                              >
                                <span>
                                  {lang === 'en'
                                    ? `Mark ${nextStep.shortLabel.en}`
                                    : `${nextStep.shortLabel.hi} करें`}
                                </span>
                                <ArrowRight className="h-3 w-3" />
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Items & Delivery Details */}
                        <div className="grid gap-6 pt-5 md:grid-cols-12">
                          <ul className="space-y-2 md:col-span-7">
                            {order.items.map((item) => (
                              <li
                                key={item.id}
                                className="flex items-center justify-between gap-3 text-sm"
                              >
                                <div className="flex min-w-0 items-center gap-2">
                                  <FoodMark isVeg={item.isVeg} showLabel={false} />
                                  <span className="truncate font-medium text-[#1C1612]">
                                    {item.name[lang]}
                                  </span>
                                  <span className="shrink-0 text-xs text-[#5C4F45] tabular-nums">
                                    × {item.qty}
                                  </span>
                                </div>
                                <span className="shrink-0 text-xs font-semibold text-[#1C1612] tabular-nums">
                                  {formatRupee(item.price * item.qty)}
                                </span>
                              </li>
                            ))}
                          </ul>

                          <div className="space-y-1 text-xs text-[#5C4F45] md:col-span-5 md:border-l md:border-[#E5DACB] md:pl-6">
                            {order.customerName && (
                              <p>
                                <span className="font-semibold text-[#1C1612]">
                                  {lang === 'en' ? 'Customer:' : 'नाम:'}
                                </span>{' '}
                                {order.customerName}
                              </p>
                            )}
                            {order.deliveryAddress && (
                              <p>
                                <span className="font-semibold text-[#1C1612]">
                                  {lang === 'en' ? 'Address:' : 'पता:'}
                                </span>{' '}
                                {order.deliveryAddress}
                              </p>
                            )}
                            {order.notes && (
                              <p>
                                <span className="font-semibold text-[#1C1612]">
                                  {lang === 'en' ? 'Note:' : 'नोट:'}
                                </span>{' '}
                                {order.notes}
                              </p>
                            )}
                            {!order.customerName && !order.deliveryAddress && !order.notes && (
                              <p>
                                {lang === 'en'
                                  ? 'No extra delivery notes added.'
                                  : 'कोई अतिरिक्त नोट नहीं जोड़ा गया।'}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Actions Footer */}
                        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5DACB] pt-4">
                          <div className="flex flex-wrap gap-2.5">
                            <button
                              type="button"
                              onClick={() =>
                                onSendWhatsAppMessage(
                                  `Hello ${KITCHEN_CONFIG.name}, please share a live update for my Order #${order.id} (currently shown as: ${currentStep.label.en}).`
                                )
                              }
                              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#15803D] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#166534] whitespace-nowrap"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                              <span>
                                {lang === 'en' ? 'Ask Update on WhatsApp' : 'WhatsApp पर अपडेट पूछें'}
                              </span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onReorder(order)}
                              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#D8CAB8] bg-[#FBF7F2] px-4 py-2 text-xs font-semibold text-[#1C1612] transition-colors hover:bg-[#F3ECE3] whitespace-nowrap"
                            >
                              <RotateCcw className="h-3.5 w-3.5" />
                              <span>{lang === 'en' ? 'Reorder' : 'दोबारा ऑर्डर करें'}</span>
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onDeleteOrder(order.id)}
                            aria-label={`Remove order ${order.id}`}
                            className="inline-flex min-h-[40px] items-center gap-1 rounded-lg px-3 py-2 text-xs font-medium text-[#5C4F45] transition-colors hover:bg-[#FEE2E2]/60 hover:text-[#B91C1C]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>{lang === 'en' ? 'Remove' : 'हटाएँ'}</span>
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

              {/* Subtle helper to add another demo order anytime */}
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E5DACB] bg-[#F3ECE3]/60 px-5 py-4">
                <p className="text-xs text-[#5C4F45]">
                  {lang === 'en'
                    ? 'Want to preview another active order moving through Confirmed → Preparing → Out for Delivery → Delivered?'
                    : 'एक और डेमो ऑर्डर का ट्रैकिंग फ्लो टेस्ट करना चाहते हैं?'}
                </p>
                <button
                  type="button"
                  onClick={onCreateSampleOrder}
                  className="inline-flex min-h-[38px] items-center rounded-lg border border-[#D8CAB8] bg-white px-3.5 text-xs font-semibold text-[#1C1612] hover:bg-[#FBF7F2] whitespace-nowrap"
                >
                  {lang === 'en' ? 'Add Demo Order' : 'डेमो ऑर्डर जोड़ें'}
                </button>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
