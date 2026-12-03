interface PriceTagProps {
  price: number | null;
  className?: string;
  /** 金額の横に添える注記。未指定時は税込。空文字なら注記なし。 */
  note?: string;
}

/** 価格表示。価格が未公開の商品は金額を出さない。 */
export default function PriceTag({ price, className = "", note = "税込" }: PriceTagProps) {
  if (price == null) {
    return <p className={`font-medium text-text ${className}`}>価格はお問い合わせ</p>;
  }

  return (
    <p className={`font-medium text-text ${className}`}>
      &yen;{price.toLocaleString()}
      {note ? <span className="ml-1 text-xs font-normal text-text/70">({note})</span> : null}
    </p>
  );
}
