import { MessageCircle, ArrowUpRight, ExternalLink } from 'lucide-react';
import {
  KITCHEN_CONFIG,
  IMAGES,
  MENU_ITEMS,
  CATEGORY_LABELS,
  OFFERS,
  UI_COPY,
  formatRupee,
  type Language,
  type MenuItem,
} from '../config/kitchen';
import { FoodMark } from '../components/FoodMark';
import { SafeImage } from '../components/SafeImage';
import { QuantityControl } from '../components/QuantityControl';

export type PageRoute =
  | 'home'
  | 'menu'
  | 'offers'
  | 'orders'
  | 'about'
  | 'reviews'
  | 'contact';

interface HomePageProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  cart: Record<string, number>;
  onAdd: (item: MenuItem) => void;
  onIncrement: (itemId: string) => void;
  onDecrement: (itemId: string) => void;
  onNavigate: (page: PageRoute) => void;
  onOrderWhatsApp: () => void;
  onSendWhatsAppMessage: (message: string) => void;
  onOpenExternal: (url: string, label: string) => void;
}

export function HomePage({
  lang,
  onChangeLang,
  cart,
  onAdd,
  onIncrement,
  onDecrement,
  onNavigate,
  onOrderWhatsApp,
  onSendWhatsAppMessage,
  onOpenExternal,
}: HomePageProps) {
  const bestsellers = MENU_ITEMS.filter((item) => item.isBestseller).slice(0, 6);
  const featuredOffer = OFFERS[0];

  return (
    <div className="animate-fade-up">
      {/* Hero Split */}
      <section className="border-b border-[#E5DACB] bg-[#FBF7F2]">
        <div className="mx-auto grid max-w-6xl items-stretch gap-8 px-4 py-8 sm:px-6 md:py-12 lg:grid-cols-12 lg:gap-10 lg:py-16">
          <div className="flex flex-col justify-center lg:col-span-5">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-medium text-[#5C4F45]">
                {KITCHEN_CONFIG.city} · Cloud Kitchen
              </span>
              <div
                role="group"
                aria-label="Language switch"
                className="inline-flex items-center rounded-lg bg-[#F3ECE3] p-0.5"
              >
                <button
                  type="button"
                  onClick={() => onChangeLang('en')}
                  className={`min-h-[30px] rounded-md px-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    lang === 'en'
                      ? 'bg-white text-[#1C1612] shadow-sm'
                      : 'text-[#5C4F45] hover:text-[#1C1612]'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => onChangeLang('hi')}
                  className={`min-h-[30px] rounded-md px-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    lang === 'hi'
                      ? 'bg-white text-[#1C1612] shadow-sm'
                      : 'text-[#5C4F45] hover:text-[#1C1612]'
                  }`}
                >
                  हिंदी
                </button>
              </div>
            </div>

            <h1 className="font-display text-[clamp(2.15rem,4.4vw,3.6rem)] font-bold leading-[1.08] tracking-tight text-[#1C1612] [text-wrap:balance]">
              {KITCHEN_CONFIG.tagline[lang]}
            </h1>

            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-[#5C4F45]">
              {UI_COPY.hero.supporting[lang]}{' '}
              <span className="font-medium text-[#1C1612]">{KITCHEN_CONFIG.deliveryArea}</span>.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onOrderWhatsApp}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#15803D] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534] active:scale-[0.99] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{UI_COPY.hero.orderWhatsapp[lang]}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#D8CAB8] bg-white px-6 py-3 text-sm font-semibold text-[#1C1612] transition-colors hover:bg-[#F3ECE3] whitespace-nowrap"
              >
                {UI_COPY.hero.viewMenu[lang]}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#E5DACB] bg-[#F3ECE3] lg:h-full lg:aspect-auto lg:min-h-[420px]">
              <SafeImage
                src={IMAGES.hero}
                alt="Freshly cooked meal spread from Divya Kitchen with dal makhani, paneer masala, garlic naan, saffron rice, and mint chutney"
                loading="eager"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Grounded metadata strip */}
        <div className="border-t border-[#E5DACB] bg-[#F3ECE3]/60">
          <div className="mx-auto grid max-w-6xl gap-4 px-4 py-4 text-sm sm:grid-cols-3 sm:gap-8 sm:px-6">
            <div>
              <p className="text-xs font-medium text-[#5C4F45]">
                {UI_COPY.hero.metaCuisine[lang]}
              </p>
              <p className="mt-0.5 font-medium text-[#1C1612]">{KITCHEN_CONFIG.cuisine}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#5C4F45]">
                {UI_COPY.hero.metaHours[lang]}
              </p>
              <p className="mt-0.5 font-medium text-[#1C1612]">{KITCHEN_CONFIG.timing}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#5C4F45]">
                {UI_COPY.hero.metaArea[lang]}
              </p>
              <p className="mt-0.5 font-medium text-[#1C1612]">{KITCHEN_CONFIG.deliveryArea}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E5DACB] pb-6 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#1C1612] md:text-4xl [text-wrap:balance]">
                {UI_COPY.bestsellers.title[lang]}
              </h2>
              <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-[#5C4F45] md:text-base">
                {UI_COPY.bestsellers.subtitle[lang]}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="inline-flex min-h-[40px] items-center gap-1 text-sm font-semibold text-[#C2410C] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              {UI_COPY.bestsellers.seeAll[lang]}
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {bestsellers.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5DACB] bg-white transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3ECE3]">
                  <SafeImage
                    src={item.image}
                    alt={item.name[lang]}
                    category={item.category}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#5C4F45]">
                    <div className="flex min-w-0 items-center gap-2">
                      <FoodMark isVeg={item.isVeg} />
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{CATEGORY_LABELS[item.category][lang]}</span>
                    </div>
                    {item.servingNote && (
                      <span className="shrink-0">{item.servingNote[lang]}</span>
                    )}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#1C1612]">
                    {item.name[lang]}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-[#5C4F45]">
                    {item.description[lang]}
                  </p>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#E5DACB]/70 pt-4">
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
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How to Order */}
      <section className="border-y border-[#E5DACB] bg-white py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#1C1612] md:text-4xl">
              {UI_COPY.howToOrder.title[lang]}
            </h2>
            <p className="mt-2 text-sm text-[#5C4F45] md:text-base">
              {UI_COPY.howToOrder.subtitle[lang]}
            </p>
          </div>
          <div className="mt-10 grid gap-8 border-t border-[#E5DACB] pt-8 md:grid-cols-3 md:gap-10">
            {UI_COPY.howToOrder.steps.map((step) => (
              <div key={step.num}>
                <p className="font-display text-3xl font-semibold text-[#C2410C] tabular-nums">
                  {step.num}
                </p>
                <h3 className="mt-3 font-display text-xl font-semibold text-[#1C1612]">
                  {step.title[lang]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C4F45]">
                  {step.desc[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Offer & Delivery Apps Strip */}
      <section className="py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col justify-between rounded-2xl border border-[#E5DACB] bg-[#F3ECE3]/75 p-6 sm:p-8 lg:col-span-7">
            <div>
              <p className="text-xs font-semibold text-[#C2410C]">
                {featuredOffer.highlight[lang]} · {featuredOffer.codePlaceholder}
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#1C1612] sm:text-3xl">
                {featuredOffer.title[lang]}
              </h2>
              <p className="mt-2.5 max-w-[50ch] text-sm leading-relaxed text-[#5C4F45]">
                {featuredOffer.description[lang]}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onSendWhatsAppMessage(featuredOffer.whatsappText)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1C1612] px-5 py-2.5 text-sm font-semibold text-[#FBF7F2] transition-colors hover:bg-[#3A2F27]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{UI_COPY.offers.askWhatsapp[lang]}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('offers')}
                className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-[#D8CAB8] bg-white px-5 py-2.5 text-sm font-semibold text-[#1C1612] transition-colors hover:bg-[#FBF7F2]"
              >
                <span>{lang === 'en' ? 'View all offers' : 'सभी ऑफ़र्स देखें'}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#E5DACB] bg-white p-6 sm:p-8 lg:col-span-5">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#1C1612]">
                {UI_COPY.menu.alsoOrderOn[lang]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C4F45]">
                {lang === 'en'
                  ? 'Prefer ordering through your favorite delivery app? Links ready for Swiggy and Zomato.'
                  : 'अगर आप ऐप से ऑर्डर करना पसंद करते हैं, तो Swiggy और Zomato लिंक यहाँ जुड़ेंगे।'}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenExternal(KITCHEN_CONFIG.swiggyUrl, 'Swiggy')}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#E5DACB] bg-[#FBF7F2] px-4 py-2 text-sm font-semibold text-[#1C1612] transition-colors hover:border-[#C2410C] hover:text-[#C2410C]"
              >
                <span>Swiggy</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onOpenExternal(KITCHEN_CONFIG.zomatoUrl, 'Zomato')}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#E5DACB] bg-[#FBF7F2] px-4 py-2 text-sm font-semibold text-[#1C1612] transition-colors hover:border-[#B91C1C] hover:text-[#B91C1C]"
              >
                <span>Zomato</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex min-h-[44px] items-center gap-1 px-2 text-sm font-semibold text-[#C2410C] hover:underline hover:underline-offset-4"
              >
                <span>{lang === 'en' ? 'Read our story' : 'हमारी कहानी पढ़ें'}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
