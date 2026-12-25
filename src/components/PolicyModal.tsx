import { useEffect } from 'react';
import { X } from 'lucide-react';
import { KITCHEN_CONFIG, type Language } from '../config/kitchen';

export type PolicyType = 'privacy' | 'refund' | null;

interface PolicyModalProps {
  policy: PolicyType;
  lang: Language;
  onClose: () => void;
}

export function PolicyModal({ policy, lang, onClose }: PolicyModalProps) {
  useEffect(() => {
    if (!policy) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [policy, onClose]);

  if (!policy) return null;

  const isPrivacy = policy === 'privacy';
  const title = isPrivacy
    ? lang === 'en'
      ? 'Privacy Policy'
      : 'गोपनीयता नीति'
    : lang === 'en'
      ? 'Refund & Cancellation Policy'
      : 'रिफंड और कैंसलेशन नीति';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#1C1612]/55 p-0 backdrop-blur-[2px] md:items-center md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-t-2xl bg-[#FBF7F2] p-6 text-[#1C1612] shadow-2xl animate-sheet-up md:rounded-2xl md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-4 border-b border-[#E5DACB] pb-4">
          <h3 id="policy-modal-title" className="font-display text-2xl font-semibold">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#5C4F45] transition-colors hover:bg-[#F3ECE3] hover:text-[#1C1612]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {isPrivacy ? (
          <div className="space-y-4 text-sm leading-relaxed text-[#5C4F45]">
            <p>
              This is a starter privacy policy template for{' '}
              <span className="font-semibold text-[#1C1612]">{KITCHEN_CONFIG.name}</span>.
              Review and customize it with your business details before publishing.
            </p>
            <p>
              When you build a cart on this website, your selected items are saved only in
              your browser’s local storage. No online payment data is collected on this page.
            </p>
            <p>
              When you choose to send an order on WhatsApp, your name, delivery address, and
              order message are shared directly with our kitchen team at{' '}
              <span className="font-medium text-[#1C1612]">{KITCHEN_CONFIG.phoneDisplay}</span>{' '}
              strictly to prepare and deliver your order.
            </p>
          </div>
        ) : (
          <div className="space-y-4 text-sm leading-relaxed text-[#5C4F45]">
            <p>
              This is a starter refund and cancellation template for{' '}
              <span className="font-semibold text-[#1C1612]">{KITCHEN_CONFIG.name}</span>.
              Update timelines to match your kitchen’s real policy.
            </p>
            <p>
              <strong className="font-semibold text-[#1C1612]">Cancellations:</strong> Orders
              may be cancelled before cooking begins by messaging us on WhatsApp at{' '}
              {KITCHEN_CONFIG.phoneDisplay}.
            </p>
            <p>
              <strong className="font-semibold text-[#1C1612]">Missing or quality issues:</strong>{' '}
              Please share a photo and order summary on WhatsApp within [X hours] of delivery
              so our team can arrange a replacement or refund where applicable.
            </p>
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-lg bg-[#1C1612] px-5 py-2.5 text-sm font-medium text-[#FBF7F2] transition-colors hover:bg-[#3A2F27]"
          >
            {lang === 'en' ? 'Close' : 'बंद करें'}
          </button>
        </div>
      </div>
    </div>
  );
}
