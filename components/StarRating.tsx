interface StarRatingProps {
  rating: number;
  reviewCount?: number;
  className?: string;
}

const STAR_PATH =
  "M10 1.5l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.2-5.4 3.2 1.3-6L1.3 7.7l6.1-.6z";

/** 星評価とレビュー件数を表示する共通コンポーネント */
export default function StarRating({
  rating,
  reviewCount,
  className = "",
}: StarRatingProps) {
  const rounded = Math.min(5, Math.max(0, Math.round(rating * 2) / 2));

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="flex items-center" aria-label={`評価 5点中${rating}点`}>
        {[1, 2, 3, 4, 5].map((star) => {
          const fillRatio = Math.min(Math.max(rounded - (star - 1), 0), 1);
          return (
            <span key={star} className="relative inline-block h-4 w-4 text-accent-1">
              <svg viewBox="0 0 20 20" className="h-4 w-4 fill-current">
                <path d={STAR_PATH} />
              </svg>
              <span
                className="absolute inset-0 overflow-hidden text-gold"
                style={{ width: `${fillRatio * 100}%` }}
              >
                <svg viewBox="0 0 20 20" className="h-4 w-4 fill-current">
                  <path d={STAR_PATH} />
                </svg>
              </span>
            </span>
          );
        })}
      </div>
      <span className="text-sm text-text/70">
        {rating.toFixed(1)}
        {typeof reviewCount === "number" ? `（レビュー${reviewCount}件）` : null}
      </span>
    </div>
  );
}
