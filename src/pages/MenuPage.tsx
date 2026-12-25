import { useMemo, useState } from 'react';
import { Search, ExternalLink, X } from 'lucide-react';
import {
  KITCHEN_CONFIG,
  MENU_CATEGORIES,
  MENU_ITEMS,
  CATEGORY_LABELS,
  UI_COPY,
  formatRupee,
  type Language,
  type MenuCategory,
  type MenuItem,
} from '../config/kitchen';
import { FoodMark } from '../components/FoodMark';
import { SafeImage } from '../components/SafeImage';
import { QuantityControl } from '../components/QuantityControl';

type DietaryFilter = 'all' | 'veg' | 'nonveg';

interface MenuPageProps {
  lang: Language;
  cart: Record<string, number>;
  onAdd: (item: MenuItem) => void;
  onIncrement: (itemId: string) => void;
  onDecrement: (itemId: string) => void;
  onOpenExternal: (url: string, label: string) => void;
}

export function MenuPage({
  lang,
  cart,
  onAdd,
  onIncrement,
  onDecrement,
  onOpenExternal,
}: MenuPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory | 'All'>('All');
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>('all');
  const [query, setQuery] = useState('');

  const filteredMenu = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (dietaryFilter === 'veg' && !item.isVeg) return false;
      if (dietaryFilter === 'nonveg' && item.isVeg) return false;
      if (q) {
        const haystack =
          `${item.name.en} ${item.name.hi} ${item.description.en} ${item.category}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [selectedCategory, dietaryFilter, query]);

  return (
    <div className="animate-fade-up">
      {/* Page Header */}
      <section className="border-b border-[#E5DACB] bg-[#F3ECE3]/60 py-10 md:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="font-display text-3xl font-bold tracking-tight text-[#1C1612] md:text-5xl">
                {UI_COPY.menu.title[lang]}
              </h1>
              <p className="mt-2.5 max-w-[52ch] text-sm leading-relaxed text-[#5C4F45] md:text-base">
                {UI_COPY.menu.subtitle[lang]}
              </p>
            </div>
            {KITCHEN_CONFIG.pricesArePlaceholders && (
              <p className="max-w-md rounded-lg bg-[#FFF1E8] px-3.5 py-2.5 text-xs leading-relaxed text-[#9A3412]">
                * {UI_COPY.menu.placeholderNotice[lang]}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Filters & Items */}
      <section className="py-10 md:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 border-b border-[#E5DACB] pb-5">
            {/* Search & Veg/Non-Veg row */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full sm:max-w-xs">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C4F45]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    lang === 'en' ? 'Search dishes...' : 'डिश का नाम खोजें...'
                  }
                  aria-label={lang === 'en' ? 'Search menu dishes' : 'मेन्यू में खोजें'}
                  className="min-h-[44px] w-full rounded-lg border border-[#E5DACB] bg-white pl-9 pr-9 text-sm text-[#1C1612] placeholder:text-[#9A8C7F] focus:border-[#C2410C] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#5C4F45] hover:bg-[#F3ECE3]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div
                role="group"
                aria-label="Dietary preference"
                className="inline-flex w-fit items-center rounded-lg bg-[#F3ECE3] p-1"
              >
                {(
                  [
                    { id: 'all', label: UI_COPY.menu.filterAll[lang] },
                    { id: 'veg', label: UI_COPY.menu.filterVeg[lang] },
                    { id: 'nonveg', label: UI_COPY.menu.filterNonVeg[lang] },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDietaryFilter(opt.id)}
                    className={`min-h-[36px] rounded-md px-3.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      dietaryFilter === opt.id
                        ? 'bg-white text-[#1C1612] shadow-sm'
                        : 'text-[#5C4F45] hover:text-[#1C1612]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Category tabs */}
            <div
              role="tablist"
              aria-label="Menu categories"
              className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1"
            >
              {(['All', ...MENU_CATEGORIES] as const).map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`min-h-[40px] shrink-0 rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#1C1612] text-[#FBF7F2]'
                        : 'bg-[#F3ECE3]/75 text-[#5C4F45] hover:bg-[#F3ECE3] hover:text-[#1C1612]'
                    }`}
                  >
                    {CATEGORY_LABELS[cat][lang]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Menu list */}
          {filteredMenu.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-sm text-[#5C4F45]">{UI_COPY.menu.empty[lang]}</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setDietaryFilter('all');
                  setQuery('');
                }}
                className="mt-4 inline-flex min-h-[40px] items-center rounded-lg border border-[#D8CAB8] bg-white px-4 text-xs font-semibold text-[#1C1612] hover:bg-[#F3ECE3]"
              >
                {lang === 'en' ? 'Reset filters' : 'फ़िल्टर हटाएँ'}
              </button>
            </div>
          ) : (
            <div className="mt-4 grid gap-x-10 md:grid-cols-2">
              {filteredMenu.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-4 border-b border-[#E5DACB] py-5"
                >
                  <div className="flex min-w-0 flex-1 items-start gap-3.5">
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#E5DACB] bg-[#F3ECE3] sm:h-24 sm:w-24">
                      <SafeImage
                        src={item.image}
                        alt={item.name[lang]}
                        category={item.category}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <FoodMark isVeg={item.isVeg} />
                        <span aria-hidden="true" className="text-xs text-[#5C4F45]">
                          ·
                        </span>
                        <span className="text-xs text-[#5C4F45]">
                          {CATEGORY_LABELS[item.category][lang]}
                        </span>
                        {item.servingNote && (
                          <>
                            <span aria-hidden="true" className="text-xs text-[#5C4F45]">
                              ·
                            </span>
                            <span className="text-xs text-[#5C4F45]">
                              {item.servingNote[lang]}
                            </span>
                          </>
                        )}
                      </div>
                      <h2 className="mt-1 font-display text-lg font-semibold leading-snug text-[#1C1612]">
                        {item.name[lang]}
                      </h2>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#5C4F45] sm:text-sm">
                        {item.description[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-col items-end gap-3 pt-1">
                    <span className="text-sm font-semibold text-[#1C1612] tabular-nums sm:text-base">
                      {formatRupee(item.price)}
                      {KITCHEN_CONFIG.pricesArePlaceholders && (
                        <span className="ml-0.5 text-xs font-normal text-[#5C4F45]">*</span>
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
              ))}
            </div>
          )}

          {/* Swiggy & Zomato bar */}
          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E5DACB] bg-white px-5 py-5 sm:flex-row sm:items-center sm:px-6">
            <div>
              <p className="text-sm font-semibold text-[#1C1612]">
                {UI_COPY.menu.alsoOrderOn[lang]}
              </p>
              <p className="mt-0.5 text-xs text-[#5C4F45]">
                {KITCHEN_CONFIG.swiggyUrl || KITCHEN_CONFIG.zomatoUrl
                  ? `${KITCHEN_CONFIG.name} · ${KITCHEN_CONFIG.city}`
                  : '[Add your Swiggy & Zomato store links in src/config/kitchen.ts]'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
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
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
