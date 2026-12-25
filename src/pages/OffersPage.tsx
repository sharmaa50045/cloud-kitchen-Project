import { MessageCircle, ArrowUpRight } from 'lucide-react';
import {
  KITCHEN_CONFIG,
  MENU_ITEMS,
  OFFERS,
  UI_COPY,
  formatRupee,
  type Language,
  type MenuItem,
} from '../config/kitchen';
import { FoodMark } from '../components/FoodMark';
import { QuantityControl } from '../components/QuantityControl';
import type { PageRoute } from './HomePage';

interface OffersPageProps {
  lang: Language;
  cart: Record<string, number>;
  onAdd: (item: MenuItem) => void;
  onIncrement: (itemId: string) => void;
  onDecrement: (itemId: string) => void;
  onSendWhatsAppMessage: (message: string) => void;
  onNavigate: (page: PageRoute) => void;
}

export function OffersPage({
  lang,
  cart,
  onAdd,
  onIncrement,
  onDecrement,
  onSendWhatsAppMessage,
  onNavigate,
}: OffersPageProps) {
  const comboItems = MENU_ITEMS.filter((item) => item.category === 'Combos');

  return (
    <div className="animate-fade-up">
      <section className="border-b border-[#E5DACB] bg-[#F3ECE3]/60 py-10 md:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#1C1612] md:text-5xl">
            {UI_COPY.offers.title[lang]}
          </h1>
          <p className="mt-2.5 max-w-[54ch] text-sm leading-relaxed text-[#5C4F45] md:text-base">
            {UI_COPY.offers.subtitle[lang]}
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2 md:gap-8">
            {OFFERS.map((offer) => (
              <article
                key={offer.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E5DACB] bg-white p-6 sm:p-8"
              >
                <div>
                  <p className="text-xs font-semibold text-[#C2410C]">
                    {offer.highlight[lang]} · {offer.codePlaceholder}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-[#1C1612]">
                    {offer.title[lang]}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5C4F45]">
                    {offer.description[lang]}
                  </p>
                </div>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onSendWhatsAppMessage(offer.whatsappText)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{UI_COPY.offers.askWhatsapp[lang]}</span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Combo Meals Section */}
          <div className="mt-14 border-t border-[#E5DACB] pt-12">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#1C1612] md:text-3xl">
                  {lang === 'en' ? 'Ready-to-Order Combo Meals' : 'कॉम्बो मील्स और टिफ़िन'}
                </h2>
                <p className="mt-1.5 text-sm text-[#5C4F45]">
                  {lang === 'en'
                    ? 'Add combos directly to your cart and send the order on WhatsApp.'
                    : 'सीधे कार्ट में जोड़ें और WhatsApp पर ऑर्डर करें।'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="inline-flex min-h-[40px] items-center gap-1 text-sm font-semibold text-[#C2410C] hover:underline hover:underline-offset-4 whitespace-nowrap"
              >
                {UI_COPY.bestsellers.seeAll[lang]}
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {comboItems.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#E5DACB] bg-[#F3ECE3]/55 p-6"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#5C4F45]">
                      <FoodMark isVeg={item.isVeg} />
                      {item.servingNote && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{item.servingNote[lang]}</span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-xl font-semibold text-[#1C1612]">
                      {item.name[lang]}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#5C4F45]">
                      {item.description[lang]}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-[#E5DACB] pt-4">
                    <span className="text-base font-semibold text-[#1C1612] tabular-nums">
                      {formatRupee(item.price)}
                      {KITCHEN_CONFIG.pricesArePlaceholders && (
                        <span className="ml-1 text-xs font-normal text-[#5C4F45]">*</span>
                      )}
                    </span>
                    <QuantityControl
                      item={item}
                      qty={cart[item.id] ?? 0}
                      lang={lang}
                      onAdd={onAdd}
                      onIncrement={onIncrement}
                      onDecrement={onDecrement}
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Bulk / Party Order Note */}
          <div className="mt-12 rounded-2xl border border-[#E5DACB] bg-[#1C1612] p-6 text-[#FBF7F2] sm:p-8">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
              <div>
                <h2 className="font-display text-2xl font-semibold text-white">
                  {lang === 'en'
                    ? 'Bulk, Family & Office Lunch Orders'
                    : 'बल्क, पार्टी और ऑफिस लंच ऑर्डर'}
                </h2>
                <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-[#D8CAB8]">
                  {lang === 'en'
                    ? `Planning a small gathering or regular office meals in ${KITCHEN_CONFIG.deliveryArea}? Message ${KITCHEN_CONFIG.name} for custom menus.`
                    : `${KITCHEN_CONFIG.deliveryArea} में फ़ैमिली पार्टी या ऑफिस लंच के लिए कस्टम मेन्यू हेतु मैसेज करें।`}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onSendWhatsAppMessage(
                    `Hello ${KITCHEN_CONFIG.name}, I would like to inquire about a bulk/party order.`
                  )
                }
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#C2410C] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9A3412] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{lang === 'en' ? 'Request custom quote' : 'कस्टम कोट पूछें'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
