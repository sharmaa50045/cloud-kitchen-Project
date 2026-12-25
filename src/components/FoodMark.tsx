interface FoodMarkProps {
  isVeg: boolean;
  showLabel?: boolean;
}

/** Standard Indian FSSAI vegetarian / non-vegetarian symbol paired with explicit text for accessibility. */
export function FoodMark({ isVeg, showLabel = true }: FoodMarkProps) {
  const color = isVeg ? '#15803D' : '#B91C1C';
  const label = isVeg ? 'Veg' : 'Non-Veg';

  return (
    <span className="inline-flex items-center gap-1.5 shrink-0" aria-label={label}>
      <span
        className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-[2px] border-[1.5px]"
        style={{ borderColor: color }}
        aria-hidden="true"
      >
        {isVeg ? (
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: color }}
          />
        ) : (
          <span
            className="h-0 w-0 border-x-[3.5px] border-x-transparent border-b-[6px]"
            style={{ borderBottomColor: color }}
          />
        )}
      </span>
      {showLabel && (
        <span className="text-[11px] font-medium text-[#5C4F45]">{label}</span>
      )}
    </span>
  );
}
