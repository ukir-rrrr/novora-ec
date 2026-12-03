interface FaqListItem {
  question: string;
  answer: string;
}

interface FaqListProps {
  items: FaqListItem[];
  /** 質問の先頭に "Q. " を付けるか（デフォルト true） */
  showPrefix?: boolean;
}

/** details/summary による簡易アコーディオンFAQ。subscription / guide/faq で共用。 */
export default function FaqList({ items, showPrefix = true }: FaqListProps) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((faq) => (
        <details
          key={faq.question}
          className="group rounded-base border border-accent-1 bg-accent-2 px-5 py-4"
        >
          <summary className="cursor-pointer list-none text-sm font-medium text-text marker:content-none">
            <span className="flex items-start justify-between gap-4">
              <span>
                {showPrefix ? `Q. ${faq.question}` : faq.question}
              </span>
              <span className="shrink-0 text-gold transition-transform group-open:rotate-45">
                +
              </span>
            </span>
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-text/70">
            {showPrefix ? `A. ${faq.answer}` : faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
