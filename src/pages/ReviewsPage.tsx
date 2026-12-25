import { useState, type FormEvent } from 'react';
import { MessageCircle } from 'lucide-react';
import { KITCHEN_CONFIG, REVIEW_SLOTS, UI_COPY, type Language } from '../config/kitchen';

interface ReviewsPageProps {
  lang: Language;
  onSendWhatsAppMessage: (message: string) => void;
}

export function ReviewsPage({ lang, onSendWhatsAppMessage }: ReviewsPageProps) {
  const [name, setName] = useState('');
  const [dish, setDish] = useState('');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hello ${KITCHEN_CONFIG.name}! Here is my honest review:`,
      name.trim() ? `Name: ${name.trim()}` : '',
      dish.trim() ? `Dish Ordered: ${dish.trim()}` : '',
      feedback.trim() ? `Feedback: ${feedback.trim()}` : '',
    ].filter(Boolean);
    onSendWhatsAppMessage(lines.join('\n'));
  };

  return (
    <div className="animate-fade-up">
      <section className="border-b border-[#E5DACB] bg-[#F3ECE3]/60 py-10 md:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#1C1612] md:text-5xl">
            {UI_COPY.reviews.title[lang]}
          </h1>
          <p className="mt-2.5 max-w-[54ch] text-sm leading-relaxed text-[#5C4F45] md:text-base">
            {UI_COPY.reviews.subtitle[lang]}
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Ready-to-fill verified review slots */}
          <div className="grid gap-6 md:grid-cols-3 md:gap-8">
            {REVIEW_SLOTS.map((slot) => (
              <figure
                key={slot.id}
                className="flex flex-col justify-between rounded-2xl border border-dashed border-[#D8CAB8] bg-white p-6"
              >
                <blockquote className="text-sm leading-relaxed text-[#5C4F45]">
                  {slot.quotePlaceholder[lang]}
                </blockquote>
                <figcaption className="mt-5 border-t border-[#E5DACB] pt-4 text-xs text-[#5C4F45]">
                  <p className="font-semibold text-[#1C1612]">{slot.authorPlaceholder}</p>
                  <p className="mt-0.5">
                    {slot.areaPlaceholder} · {slot.platformPlaceholder}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Share Feedback Form */}
          <div className="mt-14 grid gap-10 rounded-2xl border border-[#E5DACB] bg-white p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl font-semibold text-[#1C1612] md:text-3xl">
                {lang === 'en'
                  ? `Ordered from ${KITCHEN_CONFIG.name}?`
                  : `${KITCHEN_CONFIG.name} से ऑर्डर किया था?`}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5C4F45]">
                {lang === 'en'
                  ? 'Write a quick note about the taste, freshness, or packaging. Clicking send prepares your message directly on WhatsApp.'
                  : 'स्वाद, ताज़गी या पैकिंग के बारे में अपनी असली राय साझा करें। बटन दबाते ही WhatsApp मैसेज तैयार हो जाएगा।'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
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
                    {lang === 'en' ? 'Dish You Tried' : 'कौन-सी डिश खाई'}
                  </span>
                  <input
                    type="text"
                    value={dish}
                    onChange={(e) => setDish(e.target.value)}
                    placeholder={lang === 'en' ? 'e.g. Paneer Tikka' : 'जैसे: पनीर टिक्का'}
                    className="min-h-[44px] w-full rounded-lg border border-[#E5DACB] bg-[#FBF7F2] px-3.5 py-2 text-sm text-[#1C1612] placeholder:text-[#9A8C7F] focus:border-[#C2410C] focus:outline-none"
                  />
                </label>
              </div>
              <label className="block">
                <span className="mb-1 block text-xs font-medium text-[#5C4F45]">
                  {lang === 'en' ? 'Your Feedback' : 'आपकी राय'}
                </span>
                <textarea
                  rows={3}
                  required
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder={
                    lang === 'en'
                      ? 'Tell us what you liked or how we can improve...'
                      : 'आपको खाना कैसा लगा या हम क्या बेहतर कर सकते हैं...'
                  }
                  className="w-full rounded-lg border border-[#E5DACB] bg-[#FBF7F2] px-3.5 py-2.5 text-sm text-[#1C1612] placeholder:text-[#9A8C7F] focus:border-[#C2410C] focus:outline-none"
                />
              </label>
              <button
                type="submit"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{UI_COPY.reviews.shareCta[lang]}</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
