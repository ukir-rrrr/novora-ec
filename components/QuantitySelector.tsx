"use client";

interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

/** 数量選択（-/+）共通コンポーネント。products/cart/checkoutで再利用予定。 */
export default function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 99,
}: QuantitySelectorProps) {
  const decrease = () => onChange(Math.max(min, value - 1));
  const increase = () => onChange(Math.min(max, value + 1));

  return (
    <div className="inline-flex items-center rounded-base border border-accent-1">
      <button
        type="button"
        onClick={decrease}
        disabled={value <= min}
        aria-label="数量を減らす"
        className="flex h-10 w-10 items-center justify-center text-text transition-colors hover:bg-accent-2 disabled:opacity-40"
      >
        −
      </button>
      <span className="w-10 text-center text-sm font-medium text-text" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={increase}
        disabled={value >= max}
        aria-label="数量を増やす"
        className="flex h-10 w-10 items-center justify-center text-text transition-colors hover:bg-accent-2 disabled:opacity-40"
      >
        +
      </button>
    </div>
  );
}
