import { Plus, Minus } from 'lucide-react';
import { UI_COPY, type Language, type MenuItem } from '../config/kitchen';

interface QuantityControlProps {
  item: MenuItem;
  qty: number;
  lang: Language;
  onAdd: (item: MenuItem) => void;
  onIncrement: (itemId: string) => void;
  onDecrement: (itemId: string) => void;
}

export function QuantityControl({
  item,
  qty,
  lang,
  onAdd,
  onIncrement,
  onDecrement,
}: QuantityControlProps) {
  if (qty === 0) {
    return (
      <button
        type="button"
        onClick={() => onAdd(item)}
        className="inline-flex min-h-[40px] shrink-0 items-center gap-1 rounded-lg border border-[#C2410C]/30 bg-[#FFF1E8] px-3.5 py-2 text-xs font-semibold text-[#9A3412] transition-colors hover:bg-[#C2410C] hover:text-white active:scale-[0.98] whitespace-nowrap"
      >
        <Plus className="h-3.5 w-3.5" />
        <span>{UI_COPY.menu.add[lang]}</span>
      </button>
    );
  }

  return (
    <div className="inline-flex min-h-[40px] shrink-0 items-center rounded-lg bg-[#C2410C] text-white">
      <button
        type="button"
        onClick={() => onDecrement(item.id)}
        aria-label={`Remove one ${item.name[lang]}`}
        className="flex h-10 w-9 items-center justify-center rounded-l-lg transition-colors hover:bg-[#9A3412]"
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="w-6 text-center text-xs font-semibold tabular-nums">{qty}</span>
      <button
        type="button"
        onClick={() => onIncrement(item.id)}
        aria-label={`Add one more ${item.name[lang]}`}
        className="flex h-10 w-9 items-center justify-center rounded-r-lg transition-colors hover:bg-[#9A3412]"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
