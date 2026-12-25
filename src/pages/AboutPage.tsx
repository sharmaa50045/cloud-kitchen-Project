import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { KITCHEN_CONFIG, IMAGES, UI_COPY, type Language } from '../config/kitchen';
import { SafeImage } from '../components/SafeImage';
import type { PageRoute } from './HomePage';

interface AboutPageProps {
  lang: Language;
  onNavigate: (page: PageRoute) => void;
  onSendWhatsAppMessage: (message: string) => void;
}

export function AboutPage({ lang, onNavigate, onSendWhatsAppMessage }: AboutPageProps) {
  return (
    <div className="animate-fade-up">
      <section className="border-b border-[#E5DACB] bg-[#F3ECE3]/60 py-10 md:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#1C1612] md:text-5xl">
            {UI_COPY.about.title[lang]}
          </h1>
          <p className="mt-2.5 max-w-[54ch] text-sm leading-relaxed text-[#5C4F45] md:text-base">
            {KITCHEN_CONFIG.name} · {KITCHEN_CONFIG.tagline[lang]}
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto grid max-w-6xl items-stretch gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E5DACB] bg-[#F3ECE3] lg:h-full lg:aspect-auto">
              <SafeImage
                src={IMAGES.freshSpices}
                alt="Fresh whole Indian spices and clean stainless steel prep utensils inside Divya Kitchen"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <h2 className="font-display text-2xl font-semibold text-[#1C1612] md:text-3xl">
              {lang === 'en' ? `Welcome to ${KITCHEN_CONFIG.name}` : `${KITCHEN_CONFIG.name} में आपका स्वागत है`}
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#5C4F45]">
              {UI_COPY.about.story[lang]}
            </p>

            <dl className="mt-8 divide-y divide-[#E5DACB] border-y border-[#E5DACB]">
              {UI_COPY.about.pillars.map((pillar) => (
                <div key={pillar.title.en} className="py-4 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="text-sm font-semibold text-[#1C1612]">
                    {pillar.title[lang]}
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[#5C4F45] sm:col-span-2 sm:mt-0">
                    {pillar.desc[lang]}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-5 text-xs font-medium text-[#5C4F45]">
              {UI_COPY.footer.fssaiLabel[lang]}:{' '}
              <span className="font-semibold text-[#1C1612] tabular-nums">
                {KITCHEN_CONFIG.fssaiNumber}
              </span>
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[#C2410C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9A3412]"
              >
                <span>{UI_COPY.hero.viewMenu[lang]}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onSendWhatsAppMessage(
                    `Hello ${KITCHEN_CONFIG.name}, I would like to know more about your kitchen and daily tiffin options.`
                  )
                }
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D8CAB8] bg-white px-5 py-2.5 text-sm font-semibold text-[#1C1612] transition-colors hover:bg-[#F3ECE3]"
              >
                <MessageCircle className="h-4 w-4 text-[#15803D]" />
                <span>{lang === 'en' ? 'Chat with us' : 'हमसे बात करें'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Kitchen Standards */}
      <section className="border-t border-[#E5DACB] bg-white py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-2xl font-semibold text-[#1C1612] md:text-3xl">
            {lang === 'en' ? 'What you can expect every time' : 'हर ऑर्डर में हमारा वादा'}
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            <div>
              <p className="font-display text-xl font-semibold text-[#1C1612]">
                {lang === 'en' ? 'Cooked fresh on order' : 'ऑर्डर आने पर ताज़ा खाना'}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#5C4F45]">
                {lang === 'en'
                  ? 'Meals are prepared in small batches so spices stay aromatic and food tastes homemade.'
                  : 'खाना छोटे बैच में ताज़ा तैयार होता है ताकि घर जैसा स्वाद और खुशबू बनी रहे।'}
              </p>
            </div>
            <div>
              <p className="font-display text-xl font-semibold text-[#1C1612]">
                {lang === 'en' ? 'Custom spice comfort' : 'पसंद के अनुसार तीखापन'}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#5C4F45]">
                {lang === 'en'
                  ? 'Let us know mild, medium, or less oil right inside your WhatsApp order note.'
                  : 'ऑर्डर नोट में कम तेल, कम मिर्च या बच्चों के लिए हल्का खाना ज़रूर लिखें।'}
              </p>
            </div>
            <div>
              <p className="font-display text-xl font-semibold text-[#1C1612]">
                {lang === 'en' ? 'Transparent kitchen details' : 'पूरी तरह पारदर्शी जानकारी'}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#5C4F45]">
                {lang === 'en'
                  ? `Serving ${KITCHEN_CONFIG.deliveryArea}. Operating hours: ${KITCHEN_CONFIG.timing}.`
                  : `डिलीवरी क्षेत्र: ${KITCHEN_CONFIG.deliveryArea}। समय: ${KITCHEN_CONFIG.timing}।`}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
