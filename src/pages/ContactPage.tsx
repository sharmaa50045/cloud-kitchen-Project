import { useState, type FormEvent } from 'react';
import { Phone, Mail, MapPin, Clock, Copy, ExternalLink, MessageCircle } from 'lucide-react';
import { KITCHEN_CONFIG, UI_COPY, type Language } from '../config/kitchen';

interface ContactPageProps {
  lang: Language;
  onSendWhatsAppMessage: (message: string) => void;
  onOpenExternal: (url: string, label: string) => void;
  onCopy: (value: string, label: string) => void;
}

export function ContactPage({
  lang,
  onSendWhatsAppMessage,
  onOpenExternal,
  onCopy,
}: ContactPageProps) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleInquiry = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hello ${KITCHEN_CONFIG.name}!`,
      name.trim() ? `My name is ${name.trim()}.` : '',
      message.trim(),
    ].filter(Boolean);
    onSendWhatsAppMessage(lines.join(' '));
  };

  return (
    <div className="animate-fade-up">
      <section className="border-b border-[#E5DACB] bg-[#F3ECE3]/60 py-10 md:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#1C1612] md:text-5xl">
            {UI_COPY.contact.title[lang]}
          </h1>
          <p className="mt-2.5 max-w-[54ch] text-sm leading-relaxed text-[#5C4F45] md:text-base">
            {UI_COPY.contact.subtitle[lang]}
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
          {/* Details */}
          <div className="lg:col-span-6">
            <dl className="divide-y divide-[#E5DACB] border-y border-[#E5DACB]">
              <div className="flex items-start justify-between gap-4 py-4">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C2410C]" />
                  <div>
                    <dt className="text-xs font-medium text-[#5C4F45]">
                      {UI_COPY.contact.phone[lang]}
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-[#1C1612]">
                      {KITCHEN_CONFIG.phoneDisplay}
                    </dd>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onCopy(KITCHEN_CONFIG.phoneDisplay, UI_COPY.contact.phone[lang])
                  }
                  aria-label="Copy phone number"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#5C4F45] transition-colors hover:bg-[#F3ECE3] hover:text-[#1C1612]"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-start justify-between gap-4 py-4">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C2410C]" />
                  <div>
                    <dt className="text-xs font-medium text-[#5C4F45]">
                      {UI_COPY.contact.email[lang]}
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-[#1C1612]">
                      {KITCHEN_CONFIG.email}
                    </dd>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onCopy(KITCHEN_CONFIG.email, UI_COPY.contact.email[lang])}
                  aria-label="Copy email address"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#5C4F45] transition-colors hover:bg-[#F3ECE3] hover:text-[#1C1612]"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-start gap-3 py-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C2410C]" />
                <div>
                  <dt className="text-xs font-medium text-[#5C4F45]">
                    {UI_COPY.contact.area[lang]}
                  </dt>
                  <dd className="mt-0.5 text-sm font-semibold text-[#1C1612]">
                    {KITCHEN_CONFIG.deliveryArea}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3 py-4">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C2410C]" />
                <div>
                  <dt className="text-xs font-medium text-[#5C4F45]">
                    {UI_COPY.contact.timing[lang]}
                  </dt>
                  <dd className="mt-0.5 text-sm font-semibold text-[#1C1612]">
                    {KITCHEN_CONFIG.timing}
                  </dd>
                </div>
              </div>
            </dl>

            {/* Quick WhatsApp inquiry */}
            <form
              onSubmit={handleInquiry}
              className="mt-8 space-y-4 rounded-2xl border border-[#E5DACB] bg-white p-6"
            >
              <h2 className="font-display text-xl font-semibold text-[#1C1612]">
                {lang === 'en' ? 'Send a quick message' : 'सीधा मैसेज भेजें'}
              </h2>
              <label className="block">
                <span className="mb-1 block text-xs font-medium text-[#5C4F45]">
                  {lang === 'en' ? 'Your Name' : 'आपका नाम'}
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === 'en' ? 'Optional' : 'वैकल्पिक'}
                  className="min-h-[44px] w-full rounded-lg border border-[#E5DACB] bg-[#FBF7F2] px-3.5 py-2 text-sm text-[#1C1612] placeholder:text-[#9A8C7F] focus:border-[#C2410C] focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-medium text-[#5C4F45]">
                  {lang === 'en' ? 'Message' : 'संदेश'}
                </span>
                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    lang === 'en'
                      ? 'Ask about tiffin plans, bulk orders, or today’s menu...'
                      : 'टिफ़िन प्लान, बल्क ऑर्डर या आज के मेन्यू के बारे में पूछें...'
                  }
                  className="w-full rounded-lg border border-[#E5DACB] bg-[#FBF7F2] px-3.5 py-2.5 text-sm text-[#1C1612] placeholder:text-[#9A8C7F] focus:border-[#C2410C] focus:outline-none"
                />
              </label>
              <button
                type="submit"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{lang === 'en' ? 'Send on WhatsApp' : 'WhatsApp पर भेजें'}</span>
              </button>
            </form>
          </div>

          {/* Map & Location card */}
          <div className="lg:col-span-6">
            <div className="flex h-full min-h-[340px] flex-col justify-between rounded-2xl border border-[#E5DACB] bg-[#F3ECE3] p-6 sm:p-8">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5DACB] bg-[#FBF7F2]">
                  <MapPin className="h-5 w-5 text-[#C2410C]" />
                </div>
                <p className="mt-5 text-xs font-medium text-[#5C4F45]">
                  {UI_COPY.contact.mapPlaceholderLabel[lang]}
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-[#1C1612]">
                  {KITCHEN_CONFIG.name}
                </h2>
                <p className="mt-2 max-w-[40ch] text-sm leading-relaxed text-[#5C4F45]">
                  {KITCHEN_CONFIG.address}
                </p>
                {!KITCHEN_CONFIG.mapsUrl && (
                  <p className="mt-4 max-w-[42ch] text-xs leading-relaxed text-[#5C4F45]">
                    {UI_COPY.contact.mapHelp[lang]}
                  </p>
                )}

                <div className="mt-8 border-t border-[#E5DACB] pt-6">
                  <p className="text-xs font-semibold text-[#5C4F45]">
                    {UI_COPY.menu.alsoOrderOn[lang]}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenExternal(KITCHEN_CONFIG.swiggyUrl, 'Swiggy')}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#D8CAB8] bg-[#FBF7F2] px-4 py-2 text-sm font-semibold text-[#1C1612] transition-colors hover:border-[#C2410C] hover:text-[#C2410C]"
                    >
                      <span>Swiggy</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenExternal(KITCHEN_CONFIG.zomatoUrl, 'Zomato')}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#D8CAB8] bg-[#FBF7F2] px-4 py-2 text-sm font-semibold text-[#1C1612] transition-colors hover:border-[#B91C1C] hover:text-[#B91C1C]"
                    >
                      <span>Zomato</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenExternal(KITCHEN_CONFIG.mapsUrl, 'Google Maps')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#C2410C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9A3412]"
                >
                  <span>{UI_COPY.contact.openMaps[lang]}</span>
                  <ExternalLink className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onSendWhatsAppMessage(
                      `Hello ${KITCHEN_CONFIG.name}, please share your kitchen location pin.`
                    )
                  }
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D8CAB8] bg-[#FBF7F2] px-5 py-2.5 text-sm font-semibold text-[#1C1612] transition-colors hover:bg-white"
                >
                  <MessageCircle className="h-4 w-4 text-[#15803D]" />
                  <span>WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
