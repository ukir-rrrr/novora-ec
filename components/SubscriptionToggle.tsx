"use client";

export type PurchasePlan = "once" | "subscription";

interface SubscriptionToggleProps {
  value: PurchasePlan;
  onChange: (value: PurchasePlan) => void;
  className?: string;
}

const OPTIONS: { key: PurchasePlan; label: string; note: string }[] = [
  { key: "once", label: "都度購入", note: "その都度、必要な分だけ購入" },
  { key: "subscription", label: "定期便", note: "お届け周期を選んで自動でお届け" },
];

/**
 * 都度購入 / 定期便を選択するトグル。
 * 定期便の価格・お届け周期の仕様は未確定のため、現状は都度購入と同額で表示する。
 */
export default function SubscriptionToggle({
  value,
  onChange,
  className = "",
}: SubscriptionToggleProps) {
  return (
    <div className={className}>
      <div className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2">
        {OPTIONS.map((option) => (
          <button
            key={option.key}
            type="button"
            onClick={() => onChange(option.key)}
            aria-pressed={value === option.key}
            className={`rounded-base border px-3 py-3 text-left tracking-wide transition-colors sm:px-4 sm:py-4 ${
              value === option.key
                ? "border-main bg-main text-accent-2"
                : "border-accent-1 bg-accent-2 text-text hover:border-main"
            }`}
          >
            <span className="block text-sm font-medium">{option.label}</span>
            <span
              className={`mt-1 block text-xs leading-relaxed ${
                value === option.key ? "text-accent-2/80" : "text-text/70"
              }`}
            >
              {option.note}
            </span>
          </button>
        ))}
      </div>
      {value === "subscription" && (
        <p className="mt-2 text-xs text-text/70">
          ※定期便の価格・お届け周期の詳細は近日公開予定です。現在は都度購入と同額でご案内しています。
        </p>
      )}
    </div>
  );
}
